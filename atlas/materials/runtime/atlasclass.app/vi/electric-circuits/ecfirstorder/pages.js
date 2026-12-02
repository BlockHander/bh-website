// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Mạch bậc một", sub: "tụ điện, cuộn cảm và hàm mũ",
    body: `
      <p class="lede">Điện trở đáp ứng tức thời: đổi điện áp thì dòng điện đổi ngay lập tức. Tụ điện và cuộn cảm thì không. Tụ điện tích trữ năng lượng trong điện trường còn cuộn cảm trong từ trường, và năng lượng đã tích trữ không thể thay đổi trong thời gian bằng không. Vì vậy khi một công tắc được đóng, một mạch chứa một trong hai linh kiện này cần thời gian để ổn định, và cách nó ổn định luôn là cùng một đường cong: hàm mũ.</p>
      <p>Hình đóng một công tắc nối nguồn ${ST.Vs} V, qua ${ST.R / 1e3} kΩ, với một tụ điện ${ST.C * 1e6} µF đang giữ ${ST.V0} V. Điện áp của tụ điện tăng dần về ${ST.Vs} V, lúc đầu nhanh rồi chậm dần, và nằm trong phạm vi 5% so với giá trị cuối sau ${g(3 * M.TAU_ST)} ms.</p>
      <p>Một mạch có một tụ điện hoặc một cuộn cảm (sau khi gộp những linh kiện gộp được) được mô tả bởi một phương trình vi phân bậc một: một <b>mạch bậc một</b>. Chương này bao gồm:</p>
      <ul class="rules">
        <li><b>tụ điện</b> và <b>cuộn cảm</b>, cùng cách ghép nối tiếp và song song;</li>
        <li><b>đáp ứng tự nhiên</b> của mạch RC và RL, và <b>hằng số thời gian</b>;</li>
        <li><b>đáp ứng bước</b>, và một cách tắt giải được mọi mạch bậc một;</li>
        <li>một tụ điện được cấp <b>sóng vuông</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Một tụ điện đang được nạp qua một điện trở",
  },
  {
    kicker: '6.1', title: "Tụ điện", sub: "i = C dv/dt",
    body: `
      <p class="lede">Tụ điện là hai vật dẫn được ngăn cách bởi một chất cách điện. Một điện áp <i>v</i> đặt lên nó làm một bản tích điện +<i>q</i> và bản kia −<i>q</i>, theo tỉ lệ: <i>q</i> = <i>Cv</i>. Hằng số <i>C</i> là <b>điện dung</b>, tính bằng fara (F); các giá trị thực tế từ picofara đến milifara.</p>
      <p>Dòng điện là tốc độ điện tích đến, nên lấy đạo hàm <i>q</i> = <i>Cv</i>:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>Trong hình, một nguồn cấp cho tụ ${CAP.C * 1e6} µF một điện áp tăng tuyến tính từ 0 đến ${CAP.Vp} V trong ${CAP.T / 2} ms rồi giảm trở lại. Khi đi lên, <i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s, nên <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA; khi đi xuống là −${g(M.CAP_I)} mA. Dòng điện phụ thuộc vào điện áp <i>thay đổi</i> nhanh thế nào, chứ không phụ thuộc vào chính điện áp.</p>
      <p>Ba hệ quả:</p>
      <ul class="rules">
        <li>Điện áp không đổi nghĩa là không có dòng điện: <b>ở trạng thái một chiều ổn định, tụ điện là mạch hở</b>.</li>
        <li>Điện áp nhảy vọt đột ngột cần dòng điện vô hạn, nên <b>điện áp của tụ điện không thể thay đổi tức thời</b>.</li>
        <li>Năng lượng tích trữ là ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}: ${g(M.CAP_W)} µJ ở ${CAP.Vp} V. Một tụ điện lí tưởng tích trữ năng lượng và trả lại; nó không bao giờ tiêu tán năng lượng.</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "Một tụ điện được cấp điện áp tăng tuyến tính",
  },
  {
    kicker: '6.2', title: "Cuộn cảm", sub: "v = L di/dt",
    body: `
      <p class="lede">Cuộn cảm là một cuộn dây dẫn. Dòng điện chạy qua nó tạo ra từ trường, và từ trường biến thiên cảm ứng một điện áp trên cuộn dây (định luật Faraday) chống lại sự biến thiên đó:</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>Hằng số <i>L</i> là <b>độ tự cảm</b>, tính bằng henry (H); các giá trị thực tế từ nanohenry đến henry. Mọi thứ về cuộn cảm đều là hình ảnh phản chiếu của tụ điện, với điện áp và dòng điện đổi chỗ cho nhau.</p>
      <p>Trong hình, một nguồn cấp qua ${IND.L * 1e3} mH một dòng điện tăng tuyến tính từ 0 đến ${IND.Ip} A trong ${IND.T / 2} ms rồi giảm trở lại. Khi đi lên, <i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V; khi đi xuống, −${g(M.IND_V)} V.</p>
      <ul class="rules">
        <li>Dòng điện không đổi nghĩa là không có điện áp: <b>ở trạng thái một chiều ổn định, cuộn cảm là mạch nối tắt</b>.</li>
        <li><b>Dòng điện qua cuộn cảm không thể thay đổi tức thời</b>; điều đó cần điện áp vô hạn. Ngắt mạch của cuộn cảm đột ngột thì điện áp vọt lên cho đến khi có chỗ phóng tia lửa điện: tia lửa trong bobin đánh lửa của ô tô, và là lí do rơ-le có một diode mắc qua cuộn dây của chúng.</li>
        <li>Năng lượng tích trữ là ${tex.inline(String.raw`w = \tfrac12 Li^2`)}: ${g(M.IND_W)} mJ ở ${IND.Ip} A.</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["ở trạng thái một chiều ổn định", "mạch hở", "mạch nối tắt"], ["không thể nhảy vọt", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "Một cuộn cảm được cấp dòng điện tăng tuyến tính",
  },
  {
    kicker: '6.3', title: "Nối tiếp và song song", sub: "quy tắc đảo ngược đối với tụ điện",
    body: `
      <p class="lede">Các tụ điện <b>song song</b> có chung một điện áp, nên điện tích của chúng cộng lại: <i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>. Điện dung song song cộng lại như điện trở nối tiếp:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p>Các tụ điện <b>nối tiếp</b> có cùng dòng điện, nên chứa cùng điện tích, và điện áp của chúng cộng lại: <i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>. Nghịch đảo cộng lại, như điện trở song song:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>Hai tụ điện nối tiếp luôn cho điện dung nhỏ hơn tụ nhỏ hơn trong hai tụ. Cuộn cảm ghép giống như điện trở, vì <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> tỉ lệ với <i>L</i> cũng như <i>v</i> = <i>Ri</i> tỉ lệ với <i>R</i>:</p>
      ${rows(['', 'series', 'parallel'], [["điện trở, cuộn cảm", 'add', "nghịch đảo cộng lại"], ['capacitors', "nghịch đảo cộng lại", 'add'], [`${PA} và ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} và ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>Khi mọi tụ điện (hoặc cuộn cảm) đã được gộp thành một, một mạch gồm điện trở, nguồn và phần tử duy nhất đó là mạch bậc một.</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "Các tụ điện song song và nối tiếp",
  },
  {
    kicker: '6.4', title: "Đáp ứng tự nhiên của mạch RC", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">Một tụ điện được nạp đến ${RC.V0} V được chuyển sang nối với một điện trở tại <i>t</i> = 0. Không có nguồn, mạch hoạt động nhờ năng lượng đã tích trữ; cách nó làm điều đó là <b>đáp ứng tự nhiên</b> của nó.</p>
      <p>KCL tại nút phía trên: dòng điện qua tụ điện cộng dòng điện qua điện trở bằng không.</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p><b>Hằng số thời gian</b> ở đây là τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms. Nó có một ý nghĩa rõ ràng: sau mỗi τ, điện áp được nhân với 1/<i>e</i> ≈ 0.368. Độ dốc ban đầu, nếu tiếp tục, sẽ về không sau đúng một τ (màu xanh).</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>Hàm mũ không bao giờ đạt đến không, nhưng sau 5τ (${g(M.T4)} ms) nó nhỏ hơn 1% so với lúc đầu, và các kĩ sư coi quá trình quá độ đã kết thúc.</p>
      <p>Dòng điện là <i>v</i>/<i>R</i>: ${g(M.iRC(0))} mA lúc đầu, giảm dần với cùng hằng số τ. Toàn bộ ${g(M.W_RC)} mJ mà tụ điện chứa (½<i>CV</i><sub>0</sub>²) cuối cùng biến thành nhiệt trong điện trở. <i>R</i> hoặc <i>C</i> càng lớn thì suy giảm càng chậm.</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "Một tụ điện đang phóng điện qua một điện trở",
  },
  {
    kicker: '6.5', title: "Đáp ứng tự nhiên của mạch RL", sub: "i = I₀e^(−t/τ), τ = L/R",
    body: `
      <p class="lede">Một cuộn cảm có dòng ${RL.I0} A được để tại <i>t</i> = 0 đẩy dòng điện của nó qua một điện trở ${RL.R} Ω. Dòng điện của nó không thể nhảy vọt, nên bắt đầu ở ${RL.I0} A rồi tắt dần.</p>
      <p>KVL quanh vòng: điện áp trên cuộn cảm cộng điện áp trên điện trở bằng không.</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>Ở đây τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms. Hãy chú ý điểm khác với mạch RC: điện trở <b>càng lớn</b> thì sự suy giảm của mạch RL càng <b>nhanh</b>, vì với cùng một dòng điện, nó rút năng lượng của cuộn cảm nhanh hơn.</p>
      <p>Điện áp trên điện trở, <i>Ri</i>, bắt đầu ở ${g(RL.R * RL.I0)} V. Điện áp trên cuộn cảm là số đối của nó: cuộn cảm đóng vai trò một nguồn, đẩy dòng điện của nó đi tiếp trong khi từ trường của nó sụp xuống. ${g(M.W_RL)} mJ tích trữ (½<i>LI</i><sub>0</sub>²) đều bị tiêu tán trong điện trở.</p>
      <p>Mọi đáp ứng tự nhiên của một mạch bậc một đều có cùng dạng, ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)}, với τ = <i>RC</i> hoặc <i>L</i>/<i>R</i>, trong đó <i>R</i> là điện trở Thévenin mà tụ điện hoặc cuộn cảm nhìn thấy.</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "Dòng điện qua cuộn cảm giảm dần qua một điện trở",
  },
  {
    kicker: '6.6', title: "Đáp ứng bước", sub: "điểm đầu, điểm cuối và τ",
    body: `
      <p class="lede">Tại <i>t</i> = 0, một công tắc nối nguồn ${ST.Vs} V, qua ${ST.R / 1e3} kΩ, với một tụ điện ${ST.C * 1e6} µF đang giữ sẵn ${ST.V0} V. Việc đột ngột đặt một nguồn một chiều vào mạch là một <b>bước</b>, và kết quả là <b>đáp ứng bước</b>.</p>
      <p>Mọi mạch bậc một có nguồn một chiều đều có cùng một nghiệm. Hãy tìm ba số:</p>
      <ol class="rules">
        <li><b>Điểm đầu</b>, <i>v</i>(0). Điện áp của tụ điện không thể nhảy vọt: <i>v</i>(0) = ${ST.V0} V.</li>
        <li><b>Điểm cuối</b>, <i>v</i>(∞). Rất lâu sau đó, tụ điện là mạch hở, không có dòng điện chạy và <i>v</i>(∞) = ${ST.Vs} V.</li>
        <li><b>Hằng số thời gian</b>, khi tắt các nguồn: τ = <i>RC</i> = ${g(M.TAU_ST)} ms.</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>Đáp ứng chuyển từ điểm đầu đến điểm cuối, đi được 63.2% khoảng cách còn lại trong mỗi τ. Dòng điện là (${ST.Vs} − <i>v</i>)/<i>R</i>: ${g(M.iST(0))} mA lúc đầu, giảm dần về không.</p>
      <p>Khi nào <i>v</i> đạt 6 V? Giải ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6: e<sup>−<i>t</i>/τ</sup> = ½, nên <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms.</p>
      <p>Cùng một công thức này dùng được cho dòng điện qua cuộn cảm (giá trị đầu của nó không thể nhảy vọt; ở cuối nó là mạch nối tắt) và cho mọi điện áp hoặc dòng điện trong mạch, vì tất cả đều có chung một τ.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "Đáp ứng bước của một mạch RC",
  },
  {
    kicker: '6.7', title: "Sóng vuông đưa vào mạch RC", sub: "hết bước này đến bước khác",
    body: `
      <p class="lede">Sóng vuông là một chuỗi các bước: ${SQ.V} V trong một lúc, rồi 0 V, rồi lại ${SQ.V} V. Đưa nó vào một mạch RC thì mỗi nửa là một đáp ứng bước, bắt đầu từ nơi nửa trước kết thúc.</p>
      <p>Ở đây mỗi nửa kéo dài ${SQ.half}τ. Như vậy chưa đủ dài để hoàn tất (sau 2τ mới đi được ${g((1 - Math.exp(-2)) * 100, 1)}% khoảng cách), nên tụ điện không bao giờ đạt 0 V hoặc ${SQ.V} V. Sau vài chu kì đầu, nó ổn định thành dao động đều giữa một mức thấp <i>V<sub>L</sub></i> và một mức cao <i>V<sub>H</sub></i>. Mỗi nửa phải dẫn từ mức này sang mức kia:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>So nửa chu kì với τ để đọc hình dạng:</p>
      <ul class="rules">
        <li><b>Các nửa chu kì dài hơn τ nhiều:</b> tụ điện đạt đến từng mức; đầu ra là một sóng vuông với các góc bo tròn.</li>
        <li><b>Các nửa chu kì ngắn hơn τ nhiều:</b> tụ điện hầu như không dịch chuyển trước khi đầu vào đổi chiều; đầu ra là một tam giác nhỏ quanh giá trị trung bình của đầu vào, ${SQ.V / 2} V. Mạch đã làm trơn đầu vào: một <b>bộ lọc thông thấp</b>, chủ đề của Chương 9.</li>
      </ul>
      <p>Cùng một ý tưởng, hằng số thời gian so với nhịp của đầu vào, chi phối một công tắc chống dội, đèn flash máy ảnh đang nạp, và các sườn của mọi tín hiệu số trên một bảng mạch.</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "Một mạch RC được cấp sóng vuông",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "Một nguồn, một công tắc, một điện trở và một tụ điện trong cùng một vòng.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "Điện áp của tụ điện sau khi công tắc đóng: tiến đến điện áp của nguồn theo hàm mũ.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "Một nguồn áp cấp cho một tụ điện. Các chấm đỏ: điện tích di chuyển vào và ra khỏi các bản.", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "Màu xanh: điện áp, một tam giác. Màu đỏ: dòng điện, một sóng vuông. i theo độ dốc của v.", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "Một nguồn dòng cấp cho một cuộn cảm.", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "Màu xanh: dòng điện, một tam giác. Màu đỏ: điện áp, một sóng vuông. v theo độ dốc của i.", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "Các tụ điện song song: điện dung cộng lại.", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "Các tụ điện nối tiếp: nghịch đảo cộng lại.", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "Một tụ điện đã nạp được chuyển sang nối với một điện trở. Các chấm chậm dần khi dòng điện tắt.", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "Điện áp của tụ điện đang giảm.", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "Một hằng số thời gian: điện áp giảm xuống 1/e so với lúc đầu, nơi độ dốc ban đầu đã chạm không.", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "Dòng điện của một cuộn cảm bị ép chạy qua một điện trở.", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "Dòng điện của cuộn cảm đang giảm.", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "Một nguồn một chiều được chuyển sang nối với một mạch RC.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "Điểm đầu (điện áp của tụ điện ngay trước đó) và điểm cuối (tụ điện là mạch hở).", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "Đáp ứng bước: từ điểm đầu đến điểm cuối, 63% khoảng cách còn lại trong mỗi τ.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "Một mạch RC được kích thích bằng sóng vuông.", facts: () => [["nửa chu kì", `${SQ.half}τ`]] },
  sqIn: { text: "Đầu vào: lần lượt 10 V và 0 V.", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "Điện áp của tụ điện: các cung hàm mũ giữa hai mức mà nó ổn định vào.", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};
