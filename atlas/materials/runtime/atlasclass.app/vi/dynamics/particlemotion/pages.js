// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Chương 1", title: "Động học chất điểm", sub: "ở đâu, nhanh bao nhiêu, theo hướng nào",
    body: `
      <p class="lede">Động lực học là phần của cơ học về các vật có gia tốc. Nó có hai nửa: <b>động học</b> (kinematics), hình học của chuyển động (vị trí, vận tốc, gia tốc, không bàn đến nguyên nhân gây ra chúng), và <b>động lực học</b> (kinetics), liên hệ chuyển động đó với các lực gây ra nó. Chương này là động học, cho một <b>chất điểm</b>: một vật mà kích thước và chuyển động quay của nó không quan trọng đối với câu hỏi đang xét.</p>
      <p>Vị trí của chất điểm là vectơ vị trí <b>r</b>(<i>t</i>). Vận tốc là tốc độ thay đổi của nó, và gia tốc là tốc độ thay đổi của vận tốc:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>Chất điểm trong hình chạy vòng quanh một hình bầu dục. Vận tốc của nó (màu xanh) luôn nằm dọc theo quỹ đạo. Gia tốc của nó (màu đỏ) thì không: ở đây nó luôn hướng vào giữa hình bầu dục suốt vòng đi, nên nó làm chất điểm nhanh lên ở hai phần tư vòng và chậm đi ở hai phần tư còn lại, đồng thời làm nó đổi hướng.</p>
      <p>Chương này mô tả chuyển động đó trong hệ tọa độ nào phù hợp với bài toán: dọc theo một đường thẳng, theo <i>x</i> và <i>y</i>, dọc theo và vuông góc với quỹ đạo, hoặc hướng ra từ một tâm quay. Sau đó nó liên kết các chất điểm bằng một sợi dây và so sánh hai người quan sát chuyển động.</p>
    `,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "Vận tốc dọc theo quỹ đạo, gia tốc thì không",
  },
  {
    kicker: '1.1', title: "Chuyển động thẳng", sub: "vị trí, vận tốc và gia tốc trên một đường thẳng",
    body: `
      <p class="lede">Trên một đường thẳng, vị trí là một số <i>s</i>, đo từ một gốc cố định O, vận tốc và gia tốc cũng vậy. Dấu của chúng cho biết hướng.</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>Hệ thức thứ ba có được bằng cách khử <i>dt</i> giữa hai hệ thức đầu; đó là hệ thức nên dùng khi <i>a</i> được biết như hàm của vị trí.</p>
      <p>Chất điểm ở đây chuyển động với ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m, với <i>t</i> tính bằng s) trong ${tex.inline(String.raw`0 \le t \le ${M.T1}`)}. Lấy đạo hàm,</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>Vận tốc bằng không tại <i>t</i> = ${M.STOPS1[0]} s và ${M.STOPS1[1]} s: chất điểm dừng lại và quay ngược. Vì vậy <b>độ dời</b> trong 6 s, ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}, không phải là <b>quãng đường đi được</b>, vốn cộng từng đoạn mà không kể dấu:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>Vận tốc và gia tốc không cần cùng dấu. Với 1 &lt; <i>t</i> &lt; 3 s, <i>v</i> &lt; 0 và <i>a</i> &lt; 0: chất điểm chuyển động theo chiều −<i>s</i> và nhanh dần. Với 3 &lt; <i>t</i> &lt; 5 s, <i>a</i> &gt; 0 trong khi <i>v</i> &lt; 0, nên nó chậm dần.</p>
    `,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "s, v và a của một chất điểm",
  },
  {
    kicker: '1.2', title: "Gia tốc không đổi", sub: "ba phương trình, một quãng đường dừng",
    body: `
      <p class="lede">Khi <i>a</i> là hằng số <i>a</i><sub>c</sub>, ba hệ thức tích phân được ở dạng đóng, từ <i>s</i> = <i>s</i>₀ và <i>v</i> = <i>v</i>₀ tại <i>t</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>Hệ thức thứ ba có từ ${tex.inline(String.raw`v\,dv = a_c\,ds`)} và hoàn toàn không cần thời gian. Chúng chỉ đúng khi <i>a</i> không đổi: trọng lực gần mặt đất, một cú phanh đều. Chúng sai với lò xo, lực cản hay tên lửa.</p>
      <p>Một chiếc xe chạy ${M.BRAKE.v0} m/s phanh đều với ${-M.BRAKE.a} m/s². Đặt <i>v</i> = 0,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p>Đồ thị của <i>v</i> theo <i>s</i> là một parabol nằm ngang. Xe chỉ mất một nửa vận tốc sau ${g(M.S_HALF, 1)} m, tức ba phần tư quãng đường: động năng tỉ lệ với <i>v</i>², nên nửa đầu của vận tốc tốn ba phần tư quãng đường dừng. Tăng gấp đôi vận tốc thì quãng đường dừng dài gấp bốn lần.</p>
    `,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "Phanh: v theo s",
  },
  {
    kicker: '1.3', title: "Chuyển động từ đồ thị", sub: "hệ số góc và diện tích",
    body: `
      <p class="lede">Khi chuyển động thay đổi theo từng giai đoạn (tăng tốc, chạy đều, phanh), không có một công thức duy nhất mô tả nó. Đồ thị thì mô tả được. Hai sự thật giúp đọc chúng:</p>
      <ul>
        <li><b>hệ số góc</b> của đồ thị <i>s</i>–<i>t</i> là <i>v</i>, và hệ số góc của đồ thị <i>v</i>–<i>t</i> là <i>a</i>;</li>
        <li><b>diện tích</b> dưới đồ thị <i>a</i>–<i>t</i> là độ biến thiên của <i>v</i>, và diện tích dưới đồ thị <i>v</i>–<i>t</i> là độ biến thiên của <i>s</i>.</li>
      </ul>
      <p>Đoàn tàu ở đây đạt 20 m/s trong 10 s, giữ nguyên trong 20 s, rồi dừng trong 5 s. Các gia tốc của nó là ba hệ số góc, 2, 0 và −4 m/s². Quãng đường của nó là diện tích dưới <i>v</i>, một tam giác, một hình chữ nhật và một tam giác:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>Bên dưới, diện tích được vẽ khi nó tích lũy thành <i>s</i>(<i>t</i>). Nơi <i>v</i> tăng, <i>s</i> cong lên (một parabol); nơi <i>v</i> không đổi, <i>s</i> là đường thẳng; khi phanh nó cong xuống và phẳng dần tại ${g(M.S_ER)} m, nơi hệ số góc, tức vận tốc, về không.</p>
      <p>Cách đọc này cũng dùng theo chiều ngược lại. Đồ thị <i>a</i>–<i>s</i> cho <i>v</i> qua ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)}: diện tích dưới nó bằng một nửa độ biến thiên của <i>v</i>².</p>
    `,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "Diện tích dưới đường v là s",
  },
  {
    kicker: '1.4', title: "Chuyển động cong: x và y", sub: "hai bài toán chuyển động thẳng cùng lúc",
    body: `
      <p class="lede">Trong mặt phẳng, ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}, và vì <b>i</b> và <b>j</b> không bao giờ đổi, mỗi thành phần được lấy đạo hàm riêng: ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} và tương tự cho <i>y</i>. Một chuyển động cong trở thành hai chuyển động thẳng dùng chung một đồng hồ.</p>
      <p>Vật ném xiên là trường hợp kinh điển. Bỏ qua không khí, ${tex.inline(String.raw`a_x = 0`)} và ${tex.inline(String.raw`a_y = -g`)}. Một quả bóng rời mặt đất bằng với vận tốc ${M.PROJ.v0} m/s, ${M.PROJ.deg}° so với phương ngang:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>Theo phương thẳng đứng, đó là bài toán có gia tốc không đổi. Nó ở trên không cho đến khi <i>y</i> = 0 lần nữa, ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}, và lên đến ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}. Theo phương ngang, vận tốc không đổi, nên nó chạm đất ở</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>cách đó. Khử <i>t</i> cho quỹ đạo, ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}: một parabol. Ở đỉnh <i>v<sub>y</sub></i> = 0 nhưng vận tốc thì không: nó là <i>v<sub>x</sub></i>, ${g(M.VX0, 2)} m/s, và gia tốc vẫn là <i>g</i> thẳng đứng hướng xuống.</p>
    `,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "Vật ném xiên theo x và y",
  },
  {
    kicker: '1.5', title: "Thành phần pháp tuyến và tiếp tuyến", sub: "dọc theo quỹ đạo và hướng về tâm của nó",
    body: `
      <p class="lede">Khi biết quỹ đạo (một con đường, một đường ray), thường đơn giản nhất là đo dọc theo nó. Cho <b>u</b><sub>t</sub> chỉ hướng chất điểm đi và <b>u</b><sub>n</sub> hướng về tâm cong. Khi đó</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>trong đó ρ là <b>bán kính cong</b> của quỹ đạo tại điểm đó. Hai thành phần làm hai việc khác nhau: <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> làm đổi độ lớn vận tốc, <i>a<sub>n</sub></i> = <i>v</i>²/ρ làm đổi hướng. Trên đường thẳng ρ vô cùng và <i>a<sub>n</sub></i> = 0; ở vận tốc không đổi <i>a<sub>t</sub></i> = 0, nhưng một chất điểm chuyển động cong vẫn có gia tốc.</p>
      <p>Một chiếc xe trên đường cong bán kính ${M.NT.rho} m đang chạy ${M.NT.v} m/s và tăng tốc với ${M.NT.at} m/s²:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>Với quỹ đạo cho dưới dạng <i>y</i>(<i>x</i>), bán kính cong là</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>Trong hình, xe nhanh lên ở nửa mỗi vòng và chậm đi ở nửa còn lại. Hãy xem <i>a<sub>t</sub></i> đổi hướng trong khi <i>a<sub>n</sub></i> luôn hướng vào trong, lớn nhất ở nơi xe nhanh nhất.</p>
    `,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ đổi độ lớn vận tốc; aₙ đổi hướng",
  },
  {
    kicker: '1.6', title: "Tọa độ cực", sub: "hướng ra xa tâm và quanh tâm",
    body: `
      <p class="lede">Khi một chất điểm được xác định bằng khoảng cách <i>r</i> từ một điểm và một góc θ (một radar, một thanh quay, một hành tinh), dùng <b>u</b><sub>r</sub> hướng ra ngoài và <b>u</b><sub>θ</sub> vuông góc với nó, theo chiều θ tăng. Cả hai quay theo θ, và sự quay đó thêm vào các số hạng:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} là thành phần hướng tâm, hướng vào trong. ${tex.inline(String.raw`2\dot r\dot\theta`)} là thành phần <b>Coriolis</b>: một vòng trượt chạy ra dọc theo thanh quay phải được đẩy theo phương ngang, vì càng ra xa thanh chuyển động càng nhanh.</p>
      <p>Tại một thời điểm, vòng trượt ở <i>r</i> = ${M.PO.r} m, đang trượt ra với ${M.PO.rd} m/s và tăng tốc với ${M.PO.rdd} m/s², trong khi thanh quay đều với ${M.PO.thd} rad/s:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Vậy vòng trượt chuyển động với ${g(M.V_PO, 2)} m/s và có gia tốc ${g(M.A_PO, 2)} m/s², chủ yếu hướng vào trong, dù nó đang tăng tốc ra ngoài dọc theo thanh.</p>
    `,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "Vòng trượt trên thanh quay",
  },
  {
    kicker: '1.7', title: "Chuyển động phụ thuộc", sub: "một sợi dây, hai khối",
    body: `
      <p class="lede">Các chất điểm nối với nhau bằng một sợi dây không giãn không thể chuyển động tự do: chiều dài sợi dây ấn định mối liên hệ giữa các vị trí của chúng. Đo mỗi vị trí từ một mốc cố định, cộng các đoạn dây, và cho tổng bằng một hằng số.</p>
      <p>Ở đây sợi dây buộc vào trần, chạy xuống và vòng qua ròng rọc mang khối B, lên qua một ròng rọc cố định, rồi xuống khối A. Đo <i>s<sub>A</sub></i> và <i>s<sub>B</sub></i> hướng xuống từ trần, có hai nhánh dây treo vào B và một nhánh vào A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>Các đoạn dây quấn quanh ròng rọc có chiều dài không đổi, nên chúng mất đi khi lấy đạo hàm. Nếu A bị kéo xuống với ${M.PU.vA} m/s, ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}: B đi lên với ${g(-M.VB)} m/s. Nó dịch chuyển bằng một nửa vì mỗi mét nó đi lên lấy dây từ cả hai nhánh.</p>
      <p>Phương pháp này dùng được cho mọi cơ cấu: một phương trình cho mỗi sợi dây, bao nhiêu dây cũng được. Một khối treo vào ròng rọc có <i>n</i> nhánh dây chuyển động bằng 1/<i>n</i> vận tốc của đầu tự do, đó là lí do palăng đổi quãng đường lấy lực.</p>
    `,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "Chuyển động tương đối", sub: "người quan sát chuyển động nhìn thấy gì",
    body: `
      <p class="lede">Vị trí của B nhìn từ A là ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}. Lấy đạo hàm, với các người quan sát chuyển động mà không quay,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>Xe A chạy về hướng đông với ${M.REL.vA[0]} m/s và xe B về hướng bắc với ${M.REL.vB[1]} m/s. Đối với hành khách trong A, vận tốc của B là</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>hướng ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} từ tây lệch về bắc. Hành khách thấy B trượt lùi và sang bên với ${g(M.VBA_MAG)} m/s, dù không xe nào chạy nhanh như vậy.</p>
      <p>Tam giác vectơ bên phải chính là phương trình được vẽ ra: <b>v</b><sub>A</sub> nối đuôi với <b>v</b><sub>B/A</sub> cho <b>v</b><sub>B</sub>. Mưa trên cửa kính xe đang chạy, máy bay bay trong gió và con thuyền qua dòng nước đều là cùng một tam giác. Khi người quan sát cũng <i>quay</i> (một bệ quay), sẽ xuất hiện thêm các số hạng; Chương 5 xử lí chúng cho vật rắn.</p>
    `,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "Một hình bầu dục, x = 4 cos θ, y = 2.2 sin θ, với θ tăng đều.", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "Chất điểm. Vectơ vị trí của nó chạy từ tâm đến nó.", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "Vận tốc tiếp tuyến với quỹ đạo tại mọi điểm: chất điểm đi theo hướng nó đang hướng tới.", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["vận tốc (trên mỗi đơn vị θ̇)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "Gia tốc hướng vào tâm. Thành phần dọc theo vận tốc làm đổi độ lớn vận tốc; thành phần vuông góc làm chất điểm quay hướng.", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["dọc theo quỹ đạo", g(along, 2)], [along > 1e-3 ? "nhanh dần" : along < -1e-3 ? "chậm dần" : 'steady', '']]; } },
  rParticle: { text: "Chất điểm trên đường thẳng của nó. Mũi tên xanh là vận tốc; nó đổi chiều tại t = 1 s và 5 s.", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t. Điểm cao nhất ở t = 1 s, thấp nhất ở t = 5 s.", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15, hệ số góc của s. Các không điểm của nó là nơi chất điểm quay đầu.", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["quãng đường, từ 0 đến 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18, hệ số góc của v. Âm trước t = 3 s, dương sau đó.", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `Chiếc xe, phanh đều với ${-M.BRAKE.a} m/s² từ ${M.BRAKE.v0} m/s.`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "Vận tốc theo quãng đường: v = √(v₀² + 2as). Dốc ở cuối: những mét cuối mất nhiều vận tốc nhất.", facts: () => [["v tại s = 31.25 m", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v giảm một nửa tại", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "Nơi xe dừng: v₀²/(2|a|).", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "Vận tốc gồm ba đoạn thẳng. Mỗi hệ số góc là một gia tốc.", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "Diện tích dưới v từ 0 đến t là quãng đường đoàn tàu đã đi.", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "s(t), được dựng từ diện tích. Hệ số góc của nó tại mỗi thời điểm là v.", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "Parabol mà quả bóng đi theo, không có lực cản không khí.", facts: () => [["thời gian bay", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `Quả bóng, từ mặt đất bằng với ${M.PROJ.v0} m/s và ${M.PROJ.deg}°.`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "Vận tốc và các thành phần của nó. vₓ không đổi; v_y giảm về không ở đỉnh rồi tăng theo chiều xuống.", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "Trọng lực: gia tốc duy nhất, như nhau tại mọi điểm của chuyến bay.", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "Một con đường tròn: bán kính cong của nó như nhau ở mọi nơi.", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `Chiếc xe, đi hết một vòng trung bình sau mỗi ${M.NT_LAP} s, nhanh hơn ở một bên vòng so với bên kia.`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "Vận tốc dọc theo uₜ, hướng chuyển động.", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt, dọc theo quỹ đạo: hướng tới khi xe nhanh dần, hướng lui khi chậm dần.", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ, hướng về tâm. Nó không bao giờ mất trên đường cong, kể cả ở vận tốc không đổi.", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "Gia tốc toàn phần: tổng hai thành phần. Nó hướng vào phía trong đường cong, lệch trước hoặc sau bán kính.", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `Thanh quay quanh O với tốc độ đều, một vòng sau mỗi ${M.PO_RUN} s.`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "Vòng trượt trượt vào và ra dọc theo thanh trong khi nó quay.", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "Thành phần hướng kính ṙ (dọc theo thanh) và thành phần ngang rθ̇ (vuông góc với thanh).", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇² và a_θ = rθ̈ + 2ṙθ̇. Số hạng 2ṙθ̇ là gia tốc Coriolis.", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "Ròng rọc cố định chỉ đổi hướng sợi dây ở góc.", facts: () => [] },
  dCord: { text: "Sợi dây. Chiều dài của nó cố định, nên vị trí của A và B gắn với nhau: 2s_B + s_A = L.", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "Khối B treo trên hai nhánh dây. Nó chuyển động chậm bằng một nửa A, theo chiều ngược lại.", facts: () => [["khi v_A = 2 m/s hướng xuống", `B đi lên ${g(-M.VB)} m/s`]] },
  dA: { text: "Khối A ở đầu tự do của sợi dây.", facts: s => [["A đã dịch chuyển", `${g(M.puA(P('pulley', s)), 2)} m xuống`], ["B đã dịch chuyển", `${g(-M.puB(P('pulley', s)), 2)} m xuống`]] },
  lRoads: { text: "Hai con đường vuông góc nhau. Cả hai xe đi qua giao lộ cùng một lúc.", facts: () => [] },
  lA: { text: "Xe A, chạy về hướng đông.", facts: () => [['v_A', `${M.REL.vA[0]} m/s hướng đông`]] },
  lB: { text: "Xe B, chạy về hướng bắc.", facts: () => [['v_B', `${M.REL.vB[1]} m/s hướng bắc`]] },
  lTri: { text: "Phương trình v_B = v_A + v_B/A, vẽ nối đuôi nhau.", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "Vận tốc của B như hành khách trong A thấy: lùi (về phía tây) và về phía bắc.", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `${g(M.VBA_DEG, 1)}° từ tây lệch về bắc`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
