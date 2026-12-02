// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const [SP, DI, HO] = M.SHAPES;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Động lực học vật rắn chuyển động phẳng", sub: "lực, mômen và chuyển động do chúng gây ra",
    body: `
      <p class="lede">Cho một hình cầu đặc, một đĩa đặc và một vành cùng lăn từ đỉnh một mặt dốc. Dù khối lượng và kích thước thế nào, chúng luôn xuống đến chân dốc theo cùng một thứ tự: hình cầu, rồi đĩa, rồi vành.</p>
      <p>Chương 2 sẽ nói cả ba có gia tốc <i>g</i> sin θ. Điều đó đúng với một khối trượt không ma sát, nhưng một vật lăn còn phải được làm cho quay, và việc đó khó đến đâu phụ thuộc vào vị trí khối lượng của nó. <b>Mômen quán tính khối lượng</b> <i>I</i> đo điều đó: vành có toàn bộ khối lượng ở mép, nên với cùng khối lượng và bán kính, nó khó quay nhanh lên nhất.</p>
      <p>Chương này thêm một phương trình mômen vào ΣF = <i>ma</i>. Với mặt dốc ${M.RACE.deg}° và ${M.RACE.L} m, một vật với ${tex.inline(String.raw`I = k\,mr^2`)} lăn xuống với ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} (trang 6.4 cho biết lí do). Các gia tốc và thời gian xuống chân dốc:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>Khối lượng và bán kính triệt tiêu; chỉ hình dạng quan trọng. Một khối trượt không ma sát sẽ thắng cả ba, trong ${n(M.T_SLIDE, 2)} s.</p>
    `,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "Vành luôn thua",
  },
  {
    kicker: '6.1', title: "Mômen quán tính khối lượng", sub: "khối lượng cản trở chuyển động quay như thế nào",
    body: `
      <p class="lede">Đối với chuyển động quay, mômen quán tính đóng vai trò như khối lượng đối với chuyển động trên một đường thẳng. Mỗi phần khối lượng được tính theo bình phương khoảng cách của nó đến trục:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>đo bằng kg·m². Một vài trường hợp xuất hiện lặp đi lặp lại, mỗi trường hợp đối với trục đi qua khối tâm G: thanh mảnh, ${tex.inline(String.raw`\tfrac1{12}mL^2`)}; đĩa đặc hoặc trụ đặc, ${tex.inline(String.raw`\tfrac12 mr^2`)}; vành hoặc vòng mỏng, ${tex.inline(String.raw`mr^2`)}; hình cầu đặc, ${tex.inline(String.raw`\tfrac25 mr^2`)}.</p>
      <p>Đối với một trục song song bất kì cách G một khoảng <i>d</i>, <b>định lí trục song song</b> cho</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>Một thanh ${M.ROD.m} kg, dài ${M.ROD.L} m, có ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}. Đối với đầu mút của nó, ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}, gấp bốn lần. Cùng một mômen ${M.TORQUE} N·m làm cái thứ nhất quay nhanh lên với ${g(M.AL_G)} rad/s² và cái thứ hai chỉ với ${g(M.AL_END)} rad/s²: trong hình, thanh quay quanh điểm giữa quay được bốn vòng trong khi thanh kia quay một vòng.</p>
    `,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "Cùng mômen, tốc độ quay chỉ bằng một phần tư",
  },
  {
    kicker: '6.2', title: "Chuyển động tịnh tiến", sub: "chuyển động mà không quay",
    body: `
      <p class="lede">Một vật rắn chuyển động phẳng tuân theo ba phương trình: hai cho khối tâm của nó và một cho chuyển động quay,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>Khi nó chỉ tịnh tiến, α = 0, nên các mômen đối với G phải cân bằng. Chỉ một điều kiện đó đã xác định tải được chia thế nào giữa các điểm tựa.</p>
      <p>Một chiếc tủ ${M.CAB.m} kg, rộng ${M.CAB.w} m và cao ${M.CAB.h} m với G ở giữa, đặt trên một xe tải đang tăng tốc ${M.CAB.a} m/s². Ma sát ở các chân phải cho nó ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} về phía trước, ở mức sàn, ${M.CAB.h / 2} m dưới G. Với ${tex.inline(String.raw`N_r + N_f = mg`)} và các mômen đối với G,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>Chân sau chịu khoảng gấp bốn lần chân trước. Tại ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} lực đẩy của chân trước về không và chiếc tủ lật ngược về phía sau, miễn là ma sát (μ trên ${n(M.MU_MIN, 3)} ở 2 m/s²) ngăn nó trượt trước.</p>
    `,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "Chân sau chịu tải",
  },
  {
    kicker: '6.3', title: "Quay quanh trục cố định", sub: "quay quanh một chốt",
    body: `
      <p class="lede">Một vật quay quanh chốt cố định O có khối tâm chuyển động trên một đường tròn, nên ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} và ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}. Lấy mômen đối với chốt giúp loại lực đẩy chưa biết của nó ra khỏi phương trình:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>Thanh ở trang 6.1 được gắn chốt ở một đầu và thả từ vị trí nằm ngang. Lúc thả ω = 0, và trọng lượng của nó tác dụng cách chốt ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>Vậy G bắt đầu đi xuống với ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)}, nhỏ hơn <i>g</i>: chốt vẫn đang giữ thanh lên, với ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}, một phần tư trọng lượng của nó. (Đầu tự do bắt đầu đi xuống với 1.5<i>g</i>, nhanh hơn một quả bóng rơi.)</p>
      <p>Khi nó đu đưa, cũng hai phương trình đó cho lực đẩy của chốt tại mọi góc θ dưới phương ngang: ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} vuông góc với thanh và ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)} dọc theo thanh, hướng về chốt.</p>
    `,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "Chốt giữ lại một phần tư",
  },
  {
    kicker: '6.4', title: "Chuyển động song phẳng tổng quát", sub: "lăn, và khi nào thì trượt",
    body: `
      <p class="lede">Một vật vừa chuyển động vừa quay cần cả ba phương trình, cộng thêm một liên hệ động học giữa a<sub>G</sub> và α. Với lăn không trượt, liên hệ đó là ${tex.inline(String.raw`a_G = \alpha r`)}.</p>
      <p>Một đĩa ${M.DK.m} kg bán kính ${M.DK.r} m lăn từ trạng thái nghỉ xuống một mặt dốc ${M.DK.deg}°. Dọc theo mặt dốc, và các mômen đối với G (chỉ ma sát <i>F</i> có mômen):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>với α = ${n(M.AL_DK, 1)} rad/s², ma sát ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} hướng lên dốc và ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}. Ma sát không sinh công ở đây (điểm tiếp xúc không trượt), nhưng không có nó thì đĩa không thể quay chút nào.</p>
      <p>Đáp số chỉ đúng nếu sàn có thể cung cấp ma sát đó: ${tex.inline(String.raw`F \le \mu_s N`)}, nên μ<sub>s</sub> phải ít nhất là ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}. Trên mặt dốc trơn hơn, nó trượt khi quay. Khi đó <i>F</i> = μ<sub>k</sub><i>N</i> và liên hệ lăn không còn đúng: với μ<sub>k</sub> = ${M.MU_SL}, ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)} nhưng α chỉ là ${n(M.AL_SL, 2)} rad/s².</p>
    `,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "Ma sát làm nó quay",
  },
  {
    kicker: '6.5', title: "Công và năng lượng", sub: "năng lượng trong chuyển động tịnh tiến và chuyển động quay",
    body: `
      <p class="lede">Động năng của một vật rắn có một phần cho chuyển động của tâm và một phần cho chuyển động quay:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>Với chuyển động quay quanh chốt cố định O, hai phần gộp lại thành ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}. Nhờ đó, ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} của Chương 3 dùng được cho vật rắn như đã dùng cho chất điểm, và thường là cách nhanh nhất để tìm vận tốc.</p>
      <p>Lại thanh gắn chốt, đu từ vị trí nằm ngang xuống thẳng đứng. G hạ xuống ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>${n(M.T_BOT, 2)} J động năng ở đáy chính là toàn bộ thế năng đã mất. Bây giờ lực đẩy của chốt có thể suy ra từ ΣF = <i>ma</i><sub>G</sub>: G chuyển động trên một đường tròn với ${tex.inline(String.raw`\omega^2 L/2`)} hướng về chốt, nên chốt kéo lên với ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}, gấp hai lần rưỡi trọng lượng. Khi chốt không ma sát, thanh đu hết sang vị trí nằm ngang bên kia rồi quay lại, mãi mãi.</p>
    `,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T và V chuyển hóa cho nhau, tổng giữ nguyên",
  },
  {
    kicker: '6.6', title: "Xung lượng và động lượng", sub: "mômen động lượng đối với một chốt",
    body: `
      <p class="lede">Với một vật rắn, động lượng thẳng là ${tex.inline(String.raw`m\mathbf v_G`)} và mômen động lượng đối với G là ${tex.inline(String.raw`I_G\,\omega`)}. Đối với chốt cố định O nó là ${tex.inline(String.raw`I_O\,\omega`)}. Các xung làm chúng thay đổi như trong Chương 4:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>Trong một cú va đập đột ngột, xung của chốt là chưa biết, nhưng nó không có mômen đối với chốt. Vì vậy mômen động lượng đối với chốt được bảo toàn qua va chạm, dù động lượng thẳng thì không.</p>
      <p>Một quả bóng ${M.HIT.m} kg với ${M.HIT.v} m/s đập vào đầu mút của thanh treo và dính vào đó. Đối với chốt:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Năng lượng sau đó đưa nó lên đến ${n(M.PHI_HIT * 180 / Math.PI, 1)}°. Chốt đã tác dụng một xung ${n(M.J_PIN, 2)} N·s dọc theo hướng đập trong lúc va đập. Thay vào đó, đập tại ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} dưới chốt, <b>tâm va đập</b>, thì chốt không chịu gì: điểm đập tốt nhất của một cây gậy hay cán búa.</p>
    `,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "Được bảo toàn đối với chốt",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "Một hình cầu đặc: khối lượng nằm ít xa tâm nhất.", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "Một đĩa đặc.", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "Một vành: toàn bộ khối lượng ở mép, nên phần lớn năng lượng của nó đi vào chuyển động quay.", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.L} m xuống một mặt dốc ${M.RACE.deg}°.`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "Thanh quay quanh điểm giữa.", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "Cũng thanh đó quay quanh đầu mút: I = I_G + m(L/2)².", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "Cùng một mômen lên mỗi thanh, rồi đảo chiều để đưa cả hai về trạng thái nghỉ.", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "Thùng xe tải, đang tăng tốc. Mặt đường cuộn lùi nhanh dần.", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "Chiếc tủ, được chở đi mà không trượt hay lật.", facts: () => [["lật ở", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "Lực đẩy của sàn và ma sát tại mỗi chân. Chỉ tổng ma sát là cố định (ma), không phải cách nó chia.", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N chân sau", `${g(nr, 1)} N`], ["N chân trước", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "Trọng lượng tại G, và ma: tổng hợp các lực.", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `Thanh ${M.ROD.m} kg, ${M.ROD.L} m, đu đưa trên một chốt không ma sát.`, facts: s => { const th = pin(s); return [["θ dưới phương ngang", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "Lực đẩy của chốt lên thanh: ¼mg cos θ vuông góc với thanh, 2.5mg sin θ dọc theo thanh.", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "Động năng ½I_Oω², thế năng tính từ điểm thấp nhất của G, và tổng của chúng.", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `Một đĩa ${M.DK.m} kg, bán kính ${M.DK.r} m, lăn không trượt.`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "Trọng lượng, tại G, và phản lực pháp tuyến, vuông góc với mặt dốc qua G.", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "Ma sát tại chỗ tiếp xúc, hướng lên dốc (vẽ dài gấp ba lần). Chỉ nó làm đĩa quay.", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["cần μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "Gia tốc của tâm, xuống dốc.", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `Thanh ${M.ROD.m} kg, treo trên một chốt.`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `Một quả bóng ${M.HIT.m} kg với ${M.HIT.v} m/s. Mômen động lượng của nó đối với chốt là mvd.`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "Thanh và quả bóng sau cú đập, và chúng đu lên cao bao nhiêu.", facts: () => [["ω ngay sau đó", `${g(M.W_HIT, 3)} rad/s`], ["đu đến", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "Tâm va đập, ở hai phần ba chiều dài kể từ chốt. Một cú đập ở đây không làm chốt chịu lực.", facts: () => [["dưới chốt", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
