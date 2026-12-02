// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Chương 3", title: "Công và năng lượng", sub: "lực tác dụng trên một quãng đường",
    body: `
      <p class="lede">ΣF = <i>ma</i> cho gia tốc tại một thời điểm. Thường câu hỏi chỉ là một vật sẽ chuyển động nhanh bao nhiêu khi đến một nơi nào đó: ở chân đồi, ở cuối lực đẩy của lò xo. Tích phân định luật Newton dọc theo quỹ đạo trả lời thẳng điều đó, mà không có thời gian trong đó.</p>
      <p>Viết thành phần tiếp tuyến của định luật là ${tex.inline(String.raw`F_t = m v\,dv/ds`)} và tích phân từ vị trí 1 đến vị trí 2:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>Vế trái là <b>công</b> do các lực thực hiện; vế phải là độ biến thiên <b>động năng</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)}. Cả hai đều là đại lượng vô hướng, đo bằng jun (1 J = 1 N·m), nên không phải phân tích theo phương nào.</p>
      <p>Con lắc ${M.PEN.m} kg, dài ${M.PEN.L} m, được thả từ ${M.PEN.deg}°. Trọng lực sinh công ${g(M.PEN_E, 2)} J trên đường đi xuống, nên ở đáy ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}, bất kể hình dạng của cung. Sau đó nó trả lại công đó trên đường đi lên. Các cột cho thấy năng lượng chuyển giữa động năng và thế năng trong khi tổng của chúng giữ nguyên.</p>
    `,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T và V đổi chỗ cho nhau",
  },
  {
    kicker: '3.1', title: "Công của một lực", sub: "lực nhân quãng đường, dọc theo chuyển động",
    body: `
      <p class="lede">Một lực <b>F</b> sinh công ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} khi điểm đặt của nó dịch chuyển. Chỉ thành phần của lực dọc theo chuyển động mới được tính: một lực vuông góc với chuyển động, như phản lực pháp tuyến lên một vật trượt trên bề mặt, không sinh công.</p>
      <ul>
        <li><b>Một lực không đổi</b> hợp góc θ với chuyển động thẳng Δ<i>s</i>: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}. Lực kéo ${M.CF.F} N hợp góc ${M.CF.deg}° trên ${M.CF.d} m sinh công ${g(M.U_CF, 1)} J.</li>
        <li><b>Trọng lượng</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}, âm khi đi lên, dương khi đi xuống, bất kể quỹ đạo.</li>
        <li><b>Lò xo</b> có độ cứng <i>k</i>, với độ giãn <i>s</i> từ chiều dài tự do: ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)} lên vật gắn với nó.</li>
        <li><b>Ma sát trượt</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, luôn âm, và nó phụ thuộc vào chiều dài quỹ đạo.</li>
      </ul>
      <p>Trên đồ thị lực theo vị trí, công là diện tích dưới đường cong. Lực của lò xo <i>ks</i> là một đường thẳng, nên công giữa hai độ giãn là một hình thang. Kéo một khối từ ${M.SPR.s1} m đến ${M.SPR.s2} m chống lại lò xo ${M.SPR.k} N/m, lò xo sinh công</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>lên khối. Nó âm vì lò xo kéo lại trong khi khối đi ra; để nó trở về, lò xo sinh công +${g(-M.U_SPR)} J. Công không phải ½<i>k</i>(Δ<i>s</i>)², vốn chỉ cho ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J: lò xo đã bị giãn sẵn.</p>
    `,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "Công là diện tích dưới F",
  },
  {
    kicker: '3.2', title: "Nguyên lí công và năng lượng", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">Cộng công của mọi lực tác dụng lên một chất điểm cho độ biến thiên động năng của nó:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>Vẽ sơ đồ vật tự do, xác định lực nào sinh công, cộng công của chúng dọc theo quỹ đạo, và vận tốc tự suy ra. Các lực không sinh công (ở đây là phản lực pháp tuyến, phản lực của chốt) không bao giờ xuất hiện.</p>
      <p>Lại mặt phẳng nghiêng của Chương 2: một thùng hàng ${M.RAMP.m} kg được thả trên mặt dốc ${M.RAMP.deg}° với μ<sub>k</sub> = ${M.RAMP.mu}, sau ${M.RAMP.d} m.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>vậy ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}, cùng đáp số mà ΣF = <i>ma</i> đã cho, mà không cần tìm gia tốc hay thời gian. Các cột thống kê khi thùng hàng trượt: công của trọng lượng (dương), công của ma sát (âm, hiển thị theo độ lớn) và động năng mà chúng để lại.</p>
      <p>Nguyên lí này cũng áp dụng cho một hệ chất điểm, nếu tính công của các nội lực. Với các vật nối bằng một sợi dây căng không giãn, các công nội lực đó triệt tiêu từng cặp.</p>
    `,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "Bảng tổng kết công",
  },
  {
    kicker: '3.3', title: "Công suất và hiệu suất", sub: "công được thực hiện nhanh đến mức nào",
    body: `
      <p class="lede"><b>Công suất</b> là tốc độ sinh công. Với một lực tác dụng lên chất điểm đang chuyển động,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>đo bằng oát (1 W = 1 J/s). Một máy được đánh giá bằng công suất nó có thể cung cấp, không phải bằng công: cùng một việc nâng nhưng làm chậm hơn thì cần động cơ nhỏ hơn.</p>
      <p>Một palăng nâng ${M.HOIST.m} kg với ${M.HOIST.v} m/s đều. Ở vận tốc không đổi, lực căng cáp bằng trọng lượng, nên công suất truyền cho tải là</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>Không máy nào truyền hết những gì nó nhận vào; ma sát và tổn hao điện biến một phần thành nhiệt. <b>Hiệu suất</b> là ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}. Với động cơ có hiệu suất ${g(M.HOIST.eff * 100)}%, ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}, và ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW bị mất đi.</p>
      <p>Cũng công thức đó xác định cỡ động cơ ô tô: ở ${M.CAR.v} m/s chống lại ${M.CAR.F} N lực cản và lực cản lăn, chạy đều cần ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} tại bánh xe, khoảng 20 mã lực. Vì lực cản tăng theo <i>v</i>², công suất để chạy đều tăng theo <i>v</i>³.</p>
    `,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "Công suất vào, công suất ra",
  },
  {
    kicker: '3.4', title: "Lực thế", sub: "công chỉ phụ thuộc vào hai đầu",
    body: `
      <p class="lede">Công của trọng lực giữa hai điểm là −<i>W</i>Δ<i>y</i> bất kể quỹ đạo nào; công của lò xo cũng vậy, −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²). Những lực như thế gọi là lực <b>thế</b> (bảo toàn), và mỗi lực có một <b>thế năng</b> <i>V</i>, sao cho công của nó là ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>Lực là hệ số góc của thế năng, hướng xuống dốc: ${tex.inline(String.raw`\mathbf F = -\nabla V`)}. Ma sát và lực cản không phải lực thế: công của chúng phụ thuộc vào vật đi xa bao nhiêu, và chúng luôn lấy năng lượng đi.</p>
      <p>Hai đường ray không ma sát nối A, cao ${M.DROP.h} m, với B, cách ${M.DROP.w} m ở đáy. Trọng lực sinh cùng một công trên cả hai, nên quả bóng đến B với cùng vận tốc theo cả hai:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Nhưng không cùng lúc. Đường thẳng mất ${g(M.LINE.T, 2)} s; đường cong, vốn dốc xuống trước và lấy đà sớm, mất ${g(M.CYC.T, 2)} s. Hình dạng của nó là một xycloit, đường nhanh nhất giữa hai điểm (đường đoản thời, brachistochrone). Năng lượng cho vận tốc; chỉ các phương trình chuyển động mới cho thời gian.</p>
    `,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "Cùng độ cao giảm, cùng vận tốc, thời gian khác nhau",
  },
  {
    kicker: '3.5', title: "Bảo toàn năng lượng", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">Khi mọi lực sinh công đều là lực thế, công của nó có thể chuyển sang vế bên kia thành thế năng, và phần còn lại là một định luật bảo toàn:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>Một lò xo phóng, <i>k</i> = ${M.LAU.k} N/m, bị nén ${M.LAU.x} m vào một khối ${M.LAU.m} kg và thả lên một đường ray nhẵn cong lên trên. Mọi thứ bắt đầu dưới dạng năng lượng lò xo:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>Nó rời lò xo với ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}. Ở độ cao ${M.LAU_Y} m trên đường ray, ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J là thế năng trọng trường, nên</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Nó leo lên cho đến khi toàn bộ ${g(M.LAU_E)} J là thế năng trọng trường, tại ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}, rồi trượt lại và nén lò xo đúng như lúc đầu. Hình dạng đường ray làm đổi thời gian chuyến đi, nhưng không làm đổi độ cao khối đạt được.</p>
      <p>Khi có ma sát, viết nó là ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}, trong đó công không thế <i>U</i><sub>nc</sub> là âm: năng lượng trở thành nhiệt.</p>
    `,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "Lò xo, trọng lực, chuyển động: một tổng duy nhất",
  },
  {
    kicker: '3.6', title: "Năng lượng và lực cùng nhau: vòng tròn", sub: "phải bắt đầu từ độ cao bao nhiêu",
    body: `
      <p class="lede">Năng lượng cho vận tốc tại mỗi điểm; phương trình theo phương pháp tuyến khi đó cho lực mà đường ray phải cung cấp. Cùng nhau, chúng trả lời một câu hỏi kinh điển: quả bóng phải bắt đầu từ độ cao nào để đi hết một vòng tròn?</p>
      <p>Ở đỉnh vòng tròn bán kính <i>R</i>, đường ray đẩy xuống với <i>N</i> và trọng lực kéo xuống với <i>mg</i>; cùng nhau chúng phải cung cấp <i>mv</i>²/<i>R</i>. Đường ray chỉ có thể đẩy, nên <i>N</i> ≥ 0, và vận tốc chậm nhất mà quả bóng có thể có là</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>với <i>R</i> = ${M.LOOP.R} m. Năng lượng từ lúc thả (nghỉ, độ cao <i>h</i>) đến đỉnh (độ cao 2<i>R</i>):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>Thấp hơn nữa thì quả bóng rời đường ray trước khi đến đỉnh. Ở đáy nó đạt ${g(M.V_BOT, 2)} m/s, và đường ray phải đẩy lên với</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>gấp sáu lần trọng lượng quả bóng, với mọi vòng tròn và mọi quả bóng. (Một quả bóng thật còn lăn, và một phần năng lượng của nó đi vào chuyển động quay; Chương 6 đưa phần đó trở lại.)</p>
    `,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "Vừa đủ đi hết vòng",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `Một quả nặng ${M.PEN.m} kg trên sợi dây ${M.PEN.L} m, đu từ ${M.PEN.deg}°.`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "Vận tốc của quả nặng, dọc theo cung của nó.", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "Động năng T, thế năng V (bằng không ở đáy), và tổng của chúng.", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `Một lò xo có độ cứng ${M.SPR.k} N/m. Lực của nó là ks, hướng về chiều dài tự do.`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "Khối, bị kéo ra rồi thả về trên sàn nhẵn.", facts: () => [] },
  wLine: { text: "Lực theo độ giãn: F = ks.", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "Diện tích dưới đường từ s₁ đến độ giãn hiện tại: công đã thực hiện chống lại lò xo cho đến lúc này.", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "Thùng hàng, trọng lượng của nó, phản lực pháp tuyến (không sinh công) và ma sát.", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "Công của trọng lượng (+), công của ma sát (−, vẽ theo độ lớn), và động năng mà chúng để lại.", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "Động cơ quay một tang trống cuộn cáp vào.", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg đi lên với vận tốc không đổi: lực căng bằng trọng lượng.`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "Công suất vào, công suất truyền cho tải, và phần chênh lệch mất đi dưới dạng nhiệt.", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "Một đường ray thẳng không ma sát từ A đến B.", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "Một xycloit từ A đến B: dốc trước, nên lấy đà sớm hơn.", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `Độ cao giảm ${M.DROP.h} m cho √(2gh) ở đáy trên mọi đường ray không ma sát.`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "Một đường ray nhẵn: phẳng, rồi cong lên theo y = (x − 2.5)²/2.5.", facts: () => [["đạt tới đỉnh", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `Một lò xo ${M.LAU.k} N/m, bị nén ${M.LAU.x} m.`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `Khối ${M.LAU.m} kg.`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "Năng lượng lò xo, thế năng trọng trường và động năng. Chúng luôn cộng lại thành cùng 40 J.", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `Một mặt dốc dẫn vào một vòng tròn bán kính ${M.LOOP.R} m.`, facts: () => [["độ cao xuất phát nhỏ nhất", `${M.H_MIN} m`]] },
  pBall: { text: "Một quả bóng thả từ trạng thái nghỉ ở đúng 2.5R.", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "Trên vòng tròn: lực đẩy của đường ray và trọng lượng. Ở đỉnh lực đẩy bằng không; ở đáy nó là 6mg.", facts: () => [["v tại đỉnh", `${g(M.V_TOP, 2)} m/s`], ["N tại đáy", `${g(M.N_BOT, 1)} N (cho 1 kg)`]] },
  pBars: { text: "Thế năng trọng trường và động năng dọc theo đường đi.", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
