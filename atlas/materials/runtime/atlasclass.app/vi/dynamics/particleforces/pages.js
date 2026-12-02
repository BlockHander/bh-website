// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Lực và gia tốc", sub: "ΣF = ma, trong mọi hệ tọa độ",
    body: `
      <p class="lede">Động lực học (kinetics) hỏi điều gì làm một chất điểm có gia tốc. Định luật hai Newton trả lời trong một dòng: tổng vectơ các lực tác dụng lên một chất điểm bằng khối lượng của nó nhân với gia tốc.</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>Định luật đúng trong một <b>hệ quy chiếu quán tính</b>: hệ không có gia tốc và không quay. Với máy móc và xe cộ trên mặt đất, hệ gắn với Trái Đất là đủ gần đúng.</p>
      <p>Mọi bài toán trong chương này bắt đầu bằng hai hình vẽ. <b>Sơ đồ vật tự do</b> tách riêng chất điểm và vẽ mọi lực tác dụng lên nó: trọng lượng của nó, và một lực ở mọi chỗ có vật chạm vào nó. <b>Sơ đồ động học</b> bên cạnh chỉ vẽ <i>m</i><b>a</b>. Định luật nói hai vế này bằng nhau dưới dạng vectơ, nên các thành phần của chúng bằng nhau theo mọi phương bạn chọn.</p>
      <p>Thùng hàng trên mặt phẳng nghiêng chịu ba lực, không lực nào nằm dọc theo gia tốc của nó, vậy mà chúng cộng lại đúng bằng <i>m</i><b>a</b> hướng thẳng xuống dốc. Chọn hệ tọa độ làm tổng đó dễ tính (dọc và vuông góc với mặt dốc, dọc theo và hướng về tâm của một đường cong, hướng ra từ một điểm quay) là phần lớn kĩ năng.</p>
    `,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "Sơ đồ vật tự do = sơ đồ động học",
  },
  {
    kicker: '2.1', title: "Phương trình chuyển động", sub: "hai thành phần, hai phương trình",
    body: `
      <p class="lede">Trong tọa độ vuông góc, định luật vectơ trở thành ba định luật vô hướng, ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}, mỗi phương một phương trình. Ở phương mà chất điểm không thể chuyển động, gia tốc theo phương đó bằng không, và phương trình ấy dùng để tìm một lực chưa biết.</p>
      <p>Một thùng hàng ${M.PULL.m} kg được kéo bằng dây với lực ${M.PULL.P} N hợp góc ${M.PULL.deg}° so với phương ngang trên sàn có μ<sub>k</sub> = ${M.PULL.mu}. Nó không thể rời khỏi sàn, nên <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>Thành phần hướng lên của lực kéo gánh bớt ${g(M.PY)} N trọng lượng, nên sàn đẩy lại ít hơn, và ma sát trượt, ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}, nhỏ hơn so với khi kéo theo phương ngang. Dọc theo sàn,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>Thứ tự rất quan trọng: ma sát phụ thuộc vào <i>N</i>, mà nó lấy từ phương trình kia. Trọng lượng là <i>mg</i> (<i>g</i> = ${M.G} m/s²), và là một lực tính bằng niutơn; khối lượng, tính bằng kilôgam, thuộc về vế <i>m</i><b>a</b>.</p>
    `,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "Thùng hàng bị kéo dưới góc 30°",
  },
  {
    kicker: '2.2', title: "Trục nghiêng: mặt phẳng nghiêng", sub: "dọc theo mặt dốc và vuông góc với nó",
    body: `
      <p class="lede">Trên mặt dốc, thùng hàng chỉ có thể chuyển động dọc theo nó, nên lấy <i>x</i> xuống dốc và <i>y</i> hướng ra khỏi mặt dốc. Khi đó <i>a<sub>y</sub></i> = 0 và toàn bộ gia tốc nằm theo <i>x</i>. Chỉ có trọng lượng cần phân tích: <i>mg</i> sin θ dọc theo mặt dốc và <i>mg</i> cos θ vào trong nó.</p>
      <p>Một thùng hàng ${M.INC.m} kg được thả trên mặt phẳng nghiêng ${M.INC.deg}° với μ<sub>k</sub> = ${M.INC.mu}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Khối lượng được triệt tiêu: mọi thùng cùng vật liệu đều trượt như nhau. Với <i>a</i> không đổi, sau ${M.INC.d} m trên mặt dốc nó đạt ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}, ${g(M.T2, 2)} s sau khi thả.</p>
      <p>Nó có bắt đầu trượt hay không là câu hỏi về ma sát nghỉ: ma sát nghỉ giữ được thùng hàng đến μ<sub>s</sub><i>N</i>, nên thùng đứng yên khi μ<sub>s</sub> ≥ tan θ. Trên mặt nghiêng ${M.INC.deg}°, điều đó nghĩa là mọi μ<sub>s</sub> từ ${g(M.MU_TIP, 3)} trở lên. Khi đã trượt, ma sát trượt thế chỗ, và thường nhỏ hơn.</p>
    `,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "Các trục dọc và vuông góc với mặt dốc",
  },
  {
    kicker: '2.3', title: "Các chất điểm nối với nhau", sub: "một sơ đồ vật tự do cho mỗi vật",
    body: `
      <p class="lede">Các vật nối với nhau bằng một sợi dây hoặc một thanh nối mỗi vật có sơ đồ vật tự do riêng. Sợi dây kéo mỗi vật với cùng lực căng <i>T</i> (nếu nó nhẹ và ròng rọc không ma sát), và động học của sợi dây (Chương 1.7) gắn các gia tốc của chúng với nhau.</p>
      <p>Khối A (${M.PAIR.mA} kg) nằm trên mặt bàn với μ<sub>k</sub> = ${M.PAIR.mu}; một sợi dây vắt qua ròng rọc ở mép bàn giữ khối B (${M.PAIR.mB} kg). B rơi với cùng <i>a</i> mà A trượt:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>Cộng hai phương trình thì khử được <i>T</i>:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>và một trong hai phương trình cho ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}. Lực căng nhỏ hơn trọng lượng của B (${g(M.PAIR.mB * M.G, 2)} N), nếu không B sẽ không có gia tốc đi xuống; và lớn hơn ma sát tác dụng lên A (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N), nếu không A sẽ không có gia tốc tiến lên.</p>
      <p>Coi cả hai khối là một hệ cho cùng <i>a</i> chỉ trong một dòng, vì lực căng là nội lực của hệ; nhưng bản thân lực căng thì cần một trong các sơ đồ riêng.</p>
    `,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "Một sợi dây, hai sơ đồ vật tự do",
  },
  {
    kicker: '2.4', title: "Lực thay đổi", sub: "lực cản và vận tốc giới hạn",
    body: `
      <p class="lede">Khi lực phụ thuộc vào chuyển động, ΣF = <i>ma</i> trở thành một phương trình vi phân. Lực cản không khí ở vận tốc thông thường tăng theo bình phương vận tốc, ${tex.inline(String.raw`F_D = cv^2`)}. Với một vật rơi, với <i>v</i> hướng xuống,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>Gia tốc giảm khi vận tốc tăng, và nó đạt không tại <b>vận tốc giới hạn</b>, khi lực cản cân bằng với trọng lượng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>với một người nhảy dù ${M.DRAG.m} kg rơi trong tư thế nằm sấp (<i>c</i> = ${M.DRAG.c} kg/m, khoảng 194 km/h). Tách biến và tích phân từ trạng thái nghỉ cho</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>Vận tốc không bao giờ đạt hẳn <i>v<sub>t</sub></i>, nhưng đến trong phạm vi 5% sau ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)}. Nếu không có lực cản, cú rơi đó lúc ấy sẽ đạt ${g(M.G * M.T95, 0)} m/s.</p>
      <p>Cùng phương pháp này dùng cho lực lò xo −<i>kx</i> (dùng <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>) hoặc lực đẩy biến thiên theo thời gian: viết lực như một hàm của đại lượng mà nó phụ thuộc, rồi tích phân.</p>
    `,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "Lực cản tăng cho đến khi bằng trọng lượng",
  },
  {
    kicker: '2.5', title: "Thành phần pháp tuyến và tiếp tuyến: đường cong nghiêng", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">Dọc theo và vuông góc với quỹ đạo, định luật được viết ${tex.inline(String.raw`\sum F_t = m\dot v`)} và ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}. Một chất điểm trên đường cong cần một hợp lực hướng về tâm cong; phải có thứ gì đó cung cấp nó.</p>
      <p>Trên một con đường nghiêng góc θ = ${M.BANK.deg}° qua một khúc cua bán kính ${M.BANK.R} m, phản lực pháp tuyến nghiêng vào trong và có thể tự cung cấp lực đó. Khi không có ma sát, các phương trình theo phương thẳng đứng và hướng vào trong cho</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Đó là <b>vận tốc thiết kế</b>, khoảng ${g(M.V_DESIGN * 3.6, 0)} km/h. Nhanh hơn, ma sát phải hướng xuống dốc để giúp kéo xe vào cua; chậm hơn, nó hướng lên dốc để giữ xe khỏi trượt vào trong. Với μ<sub>s</sub> = ${M.BANK.mu}, ma sát ở giới hạn cho khoảng vận tốc an toàn:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Trong hình, vận tốc tăng từ 8 đến 30 m/s rồi giảm lại. Hãy xem mũi tên ma sát nhỏ dần về không tại ${g(M.V_DESIGN, 1)} m/s rồi đổi hướng. Trên ${g(M.V_MAX, 1)} m/s, không ma sát nào là đủ, và xe trượt lên cao và văng ra ngoài.</p>
    `,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "Đường cong nghiêng, nhìn từ phía sau",
  },
  {
    kicker: '2.6', title: "Tọa độ cực", sub: "thanh chỉ có thể đẩy theo phương ngang",
    body: `
      <p class="lede">Với các thành phần cực của Chương 1.6, định luật trở thành</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>Một vòng trượt ${M.COL.m} kg có thể trượt không ma sát trên một thanh quay đều với ${M.COL.w} rad/s trong mặt phẳng ngang. Thanh có thể đẩy vòng theo phương ngang nhưng không đẩy dọc theo chính nó, nên ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>Thả tại <i>r</i>₀ = ${M.COL.r0} m, vòng trượt bị văng ra ngoài mà không có gì đẩy nó ra: theo quan sát từ thanh đang quay thì có vẻ như vậy, nhưng từ mặt đất thì nó chỉ đang cố đi thẳng. Sau ${M.COL.t} s nó ở ${g(M.R6, 4)} m và đang đi ra với ${g(M.RD6, 3)} m/s, và thanh phải đẩy nó theo phương ngang với</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>toàn bộ là số hạng Coriolis, vì θ̈ = 0. Lực đẩy tăng khi vòng trượt chạy ra ngoài nhanh dần, và nó rời đầu một thanh dài 1 m sau ${g(M.T_OFF, 3)} s.</p>
    `,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "Vòng trượt trên thanh quay, nhìn từ trên xuống",
  },
  {
    kicker: '2.7', title: "Chuyển động dưới lực xuyên tâm", sub: "quỹ đạo",
    body: `
      <p class="lede">Khi lực duy nhất hướng về một tâm cố định, như trọng lực tác dụng lên vệ tinh, ${tex.inline(String.raw`F_\theta = 0`)}, và phương trình theo θ tích phân thành ${tex.inline(String.raw`r^2\dot\theta = h`)}, một hằng số: đường nối đến vệ tinh quét những diện tích bằng nhau trong những khoảng thời gian bằng nhau. Vệ tinh nhanh nhất ở điểm gần Trái Đất nhất.</p>
      <p>Với quỹ đạo tròn bán kính <i>r</i>, trọng lực chính là toàn bộ lực pháp tuyến:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} đối với Trái Đất. Ở độ cao ${M.ORB.h / 1000} km, <i>r</i> = ${M.R7 / 1000} km và</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>xấp xỉ quỹ đạo của Trạm Vũ trụ Quốc tế. Gia tốc trọng trường ở đó vẫn là ${g(M.G7, 2)} m/s², gần 90% giá trị trên mặt đất; phi hành đoàn lơ lửng vì họ và trạm cùng rơi với nhau.</p>
      <p>Phóng nhanh hơn từ cùng độ cao cho một elip với Trái Đất ở một tiêu điểm, như trong hình; tại ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} quỹ đạo mở ra thành parabol và vệ tinh thoát đi.</p>
    `,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "Trọng lực luôn hướng về tâm",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `Một mặt phẳng nghiêng ${M.INC.deg}° với hệ số ma sát trượt ${M.INC.mu}.`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `Một thùng hàng ${M.INC.m} kg trượt xuống mặt phẳng nghiêng.`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "Sơ đồ vật tự do của nó: trọng lượng, phản lực pháp tuyến của mặt nghiêng và ma sát. Vẽ tại thùng hàng, cùng một tỉ lệ.", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "Sơ đồ động học: một mũi tên, ma, xuống dốc. Ba lực cộng lại đúng bằng nó.", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `Một thùng hàng ${M.PULL.m} kg trên sàn nhám.`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "Lực kéo của sợi dây và hai thành phần của nó.", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "Trọng lượng hướng xuống, phản lực pháp tuyến hướng lên. Thành phần hướng lên của lực kéo nghĩa là sàn chịu ít hơn toàn bộ trọng lượng.", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "Ma sát trượt, μk N, ngược chiều chuyển động.", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "Gia tốc: hợp lực hướng về phía trước chia cho khối lượng.", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `Một mặt phẳng nghiêng ${M.INC.deg}°, μk = ${M.INC.mu}.`, facts: () => [] },
  iCrate: { text: `Một thùng hàng ${M.INC.m} kg, thả từ trạng thái nghỉ.`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "Trọng lượng được phân tích theo các trục nghiêng: xuống dốc và vào trong mặt dốc.", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "Phản lực pháp tuyến cân bằng với mg cos θ; ma sát bằng μk nhân với nó, hướng lên dốc.", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "Gia tốc, xuống dốc. Vận tốc tăng dọc theo đó với tốc độ ấy.", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`v sau ${M.INC.d} m`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "Một ròng rọc nhẹ, không ma sát: nó đổi hướng của sợi dây chứ không đổi lực căng.", facts: () => [] },
  cA: { text: `Khối A, ${M.PAIR.mA} kg: lực căng hướng về phía trước, ma sát hướng ngược lại.`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `Khối B, ${M.PAIR.mB} kg: trọng lượng hướng xuống, lực căng hướng lên.`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "Một sợi dây, một lực căng, kéo mỗi khối về phía ròng rọc.", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "Các lực không phải lực căng: trọng lượng của B và ma sát của mặt bàn tác dụng lên A.", facts: () => [] },
  cAcc: { text: "A và B có chung một độ lớn gia tốc, do sợi dây quyết định.", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `Một người nhảy dù ${M.DRAG.m} kg, nằm sấp.`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "Trọng lượng không đổi; lực cản tăng theo v².", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "Hợp lực chia cho khối lượng: lúc đầu là g, rồi nhỏ dần.", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "Vận tốc tăng dần về v_t rồi ổn định.", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["95% sau", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `Một con đường nghiêng ${M.BANK.deg}°, cong với bán kính ${M.BANK.R} m.`, facts: () => [["vận tốc thiết kế", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "Một chiếc xe nhìn từ phía sau, chạy vào trong trang.", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "Trọng lượng, phản lực pháp tuyến và ma sát (trên mỗi kilôgam). Ma sát bằng không ở vận tốc thiết kế và đổi phía ở đó.", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "xuống dốc" : F < -1e-3 ? "lên dốc" : ''}`]]; } },
  kAcc: { text: "v²/R, nằm ngang, hướng về tâm của đường cong. Không dọc theo mặt dốc.", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `Một thanh quay với ${M.COL.w} rad/s trong mặt phẳng ngang.`, facts: () => [] },
  rCollar: { text: `Một vòng trượt ${M.COL.m} kg, thả cách trục quay ${M.COL.r0} m.`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "Lực đẩy của thanh lên vòng trượt, F_θ = 2mṙθ̇: nó tăng khi vòng trượt chạy ra ngoài nhanh dần.", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "Vận tốc của vòng trượt: hướng ra ngoài dọc theo thanh, và quay vòng cùng nó.", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "Trái Đất. GM = 3.986 × 10¹⁴ m³/s².", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "Một quỹ đạo elip, và một quỹ đạo tròn để so sánh (mờ).", facts: () => [["độ lệch tâm (đã vẽ)", g(M.E7, 3)]] },
  oSat: { text: "Vệ tinh. Gần Trái Đất nó chuyển động nhanh nhất, ở xa thì chậm nhất.", facts: () => [["tròn, 400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "Trọng lực, lực duy nhất: hướng về tâm Trái Đất, yếu đi theo 1/r².", facts: () => [["g ở độ cao 400 km", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
