// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Động học", sub: "nhanh đến mức nào, và theo con đường nào",
    body: `
      <p class="lede">Nhiệt động lực học cho biết một phản ứng có thể xảy ra hay không. Động học cho biết nó xảy ra nhanh đến đâu và qua những giai đoạn nào.</p>
      <p>Trong hộp, ${N2O5} phân tử (màu đen) bị phân hủy: 2 ${N2O5} → 4 ${NO2} + ${O2}. Mỗi phân tử phân hủy tạo ra hai ${NO2} (màu xanh lam) và nửa phân tử ${O2} (màu xám). Đồ thị theo dõi các nồng độ khi phản ứng diễn ra.</p>
      <p>Phản ứng nhanh nhất lúc đầu và chậm dần khi ${N2O5} cạn dần. Một nửa lượng chất mất đi sau ${D.half} s, rồi một nửa lượng còn lại mất đi sau ${D.half} s nữa.</p>
      <p>Chương này đo tốc độ, tìm <b>định luật tốc độ</b> liên hệ tốc độ với các nồng độ, theo dõi nồng độ theo thời gian, rồi nhìn vào bên trong: các phân tử va chạm, hàng rào năng lượng chúng phải vượt qua, chuỗi các giai đoạn của một phản ứng, và cách chất xúc tác mở ra con đường nhanh hơn.</p>`,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "N₂O₅ phân hủy",
  },
  {
    kicker: '5.1', title: "Tốc độ phản ứng", sub: "độ biến thiên nồng độ trong một đơn vị thời gian",
    body: `
      <p class="lede"><b>Tốc độ</b> của một phản ứng là mức nhanh chậm mà nồng độ chất phản ứng giảm, hoặc nồng độ sản phẩm tăng, tính bằng M/s.</p>
      <p>Các hệ số xác định cách so sánh các tốc độ. Với 2 ${N2O5} → 4 ${NO2} + ${O2}, ${NO2} tạo thành nhanh gấp đôi tốc độ ${N2O5} bị tiêu thụ, và ${O2} tạo thành chỉ bằng một nửa. Chia mỗi tốc độ cho hệ số của nó thì chúng bằng nhau: đó là <b>tốc độ phản ứng</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>Tốc độ trung bình.</b> Từ 0 đến ${tA} s, Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s. Vậy ${N2O5} bị tiêu thụ với tốc độ ${sci(-M.AVG)} M/s, ${NO2} tạo thành với tốc độ ${sci(-2 * M.AVG)} M/s và ${O2} với tốc độ ${sci(-M.AVG / 2)} M/s.</p>
      <p><b>Tốc độ tức thời.</b> Là hệ số góc của tiếp tuyến màu đỏ: tại <i>t</i> = ${D.at} s, ${N2O5} bị tiêu thụ với tốc độ ${sci(RAT)} M/s, nhỏ hơn tốc độ trung bình, vì tốc độ giảm khi ${N2O5} cạn dần.</p>
      <p>Tốc độ phụ thuộc vào nồng độ chất phản ứng, nhiệt độ, diện tích bề mặt của chất phản ứng rắn và chất xúc tác. Bất kì tính chất nào thay đổi theo nồng độ (màu qua độ hấp thụ, áp suất khí, độ dẫn điện) đều có thể dùng để đo tốc độ.</p>`,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "Tốc độ là một hệ số góc",
  },
  {
    kicker: '5.2', title: "Định luật tốc độ", sub: "xác định từ thí nghiệm, bằng phương pháp tốc độ đầu",
    body: `
      <p class="lede"><b>Định luật tốc độ</b> cho biết tốc độ theo nồng độ các chất phản ứng: tốc độ = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>.</p>
      <p><i>m</i> và <i>n</i> là <b>bậc</b> theo từng chất phản ứng; tổng của chúng là bậc tổng quát. <i>k</i> là <b>hằng số tốc độ</b>: không đổi ở một nhiệt độ, lớn hơn ở nhiệt độ cao hơn. Các bậc phải được đo bằng thực nghiệm: với phản ứng tổng quát, chúng không nhất thiết trùng với các hệ số.</p>
      <p><b>Phương pháp tốc độ ban đầu.</b> Với 2 NO + ${O2} → 2 ${NO2}, tốc độ = −Δ[${O2}]/Δ<i>t</i>, đo ngay lúc bắt đầu (các tiếp tuyến tại <i>t</i> = 0):</p>
      <table class="data">
        <tr><th>lần thử</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>tốc độ ban đầu (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>Lần thử 1 → 2: [NO] tăng gấp đôi, [${O2}] giữ nguyên, và tốc độ tăng ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>. Vậy phản ứng bậc hai theo NO. Lần thử 1 → 3: [${O2}] tăng gấp đôi và tốc độ tăng gấp đôi: bậc một theo ${O2}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p>Đơn vị của <i>k</i> làm cho tốc độ có đơn vị M/s. Chúng cho biết bậc tổng quát: M/s với bậc không, s<sup>−1</sup> với bậc một, M<sup>−1</sup> s<sup>−1</sup> với bậc hai, M<sup>−2</sup> s<sup>−1</sup> với bậc ba. Trong hình, các cột cho thấy tốc độ của từng lần thử lúc này: tất cả đều giảm khi các chất phản ứng bị tiêu thụ.</p>`,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "Ba thí nghiệm, ba tốc độ đầu",
  },
  {
    kicker: '5.3', title: "Nồng độ theo thời gian", sub: "định luật tốc độ tích phân, chu kì bán hủy và phép thử đường thẳng",
    body: `
      <p class="lede">Mỗi bậc đơn giản cho [A] như một hàm của thời gian. Có một cách vẽ đồ thị cho ra đường thẳng, và điều đó cho biết bậc phản ứng.</p>
      <table class="data">
        <tr><th></th><th>bậc không</th><th>bậc một</th><th>bậc hai</th></tr>
        <tr><td>tốc độ</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>[A] tại <i>t</i></td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>đồ thị thẳng</td><td>[A] theo <i>t</i></td><td>ln[A] theo <i>t</i></td><td>1/[A] theo <i>t</i></td></tr>
        <tr><td>hệ số góc</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>Số liệu ${N2O5} ở mục 5.1, vẽ theo ba cách: chỉ có ln[A] theo <i>t</i> là đường thẳng, nên sự phân hủy là bậc một, và hệ số góc là −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>.</p>
      <p><b>Chu kì bán hủy.</b> Với phản ứng bậc một, thời gian để giảm một nửa là như nhau ở mọi nồng độ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s là ${D.tmax / D.half} chu kì bán hủy, nên ${D.A0.toFixed(3)} M giảm còn ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M. Sự phân rã phóng xạ cũng là bậc một. Với bậc không và bậc hai, chu kì bán hủy thay đổi khi [A] giảm.</p>
      <p><b>Ví dụ.</b> [${N2O5}] sau ${D.later} s: ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}, nên [A] = ${LATER.toFixed(4)} M.</p>`,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "Đồ thị nào là đường thẳng?",
  },
  {
    kicker: '5.4', title: "Phản ứng sơ cấp", sub: "một va chạm, một định luật tốc độ bạn có thể viết ra",
    body: `
      <p class="lede"><b>Phản ứng cơ bản</b> là một biến cố phân tử đơn lẻ: một phân tử tự phân rã, hoặc hai phân tử va chạm nhau. Định luật tốc độ của nó suy ra trực tiếp từ phương trình.</p>
      <p>Hai phân tử chỉ phản ứng được khi gặp nhau, và số lần gặp nhau A–B trong mỗi giây tỉ lệ với [A] × [B]. Trong hình, mỗi cặp A–B là một đường nối, màu đỏ khi hai phân tử ở gần nhau: nếu tăng gấp đôi A thì số cặp tăng gấp đôi, từ ${M.PAIRS.left[0] * M.PAIRS.left[1]} lên ${M.PAIRS.right[0] * M.PAIRS.right[1]}, và số lần gặp nhau cũng vậy, tính trung bình.</p>
      <table class="data">
        <tr><th>giai đoạn cơ bản</th><th>phân tử số</th><th>định luật tốc độ</th></tr>
        <tr><td>A → sản phẩm</td><td>đơn phân tử</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → sản phẩm</td><td>lưỡng phân tử</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → sản phẩm</td><td>lưỡng phân tử</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → sản phẩm</td><td>tam phân tử</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>Chỉ với giai đoạn cơ bản, số mũ mới bằng hệ số. Ba hạt cùng gặp nhau một lúc là hiếm, nên giai đoạn tam phân tử rất hiếm; bốn hạt thì chưa từng thấy.</p>
      <p>Giai đoạn đơn phân tử không cần phân tử khác: mỗi phân tử có cùng xác suất bị phân rã trong mỗi giây, nên số phân tử phân rã tỉ lệ với số phân tử đang có. Vì vậy hộp ${N2O5} ở mục 5.1 phân rã theo bậc nhất.</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "Mọi cặp A–B đều có thể va chạm",
  },
  {
    kicker: '5.5', title: "Mô hình va chạm", sub: "đủ mạnh và đúng hướng",
    body: `
      <p class="lede">Va chạm chỉ tạo ra sản phẩm khi các phân tử gặp nhau với <b>định hướng</b> đúng và có tổng năng lượng ít nhất bằng <b>năng lượng hoạt hóa</b>, <i>E</i><sub>a</sub>.</p>
      <p>Trong phản ứng NO + O<sub>3</sub> → ${NO2} + ${O2}, nguyên tử N của NO phải đập vào một nguyên tử O ở đầu phân tử ozone. Hình thử ba lần: đầu O đến trước thì bật ra; đầu N đến trước nhưng chậm thì cũng bật ra; đầu N đến trước và nhanh thì một nguyên tử O chuyển sang. Phần lớn các va chạm trong chất khí đều thất bại.</p>
      <p><b>Năng lượng phân bố rộng.</b> Ở mỗi nhiệt độ, các phân tử có một dải động năng, gọi là <b>phân bố Maxwell–Boltzmann</b> (bên dưới). Chỉ phần đuôi có năng lượng bằng hoặc lớn hơn <i>E</i><sub>a</sub> (màu đỏ) mới phản ứng được.</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th>phần có <i>E</i> ≥ ${M.MB.Ea} kJ/mol</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>Khi nóng lên, đường cong dẹt đi và dịch sang phải; diện tích dưới đường cong vẫn bằng 1. Nhiệt độ tăng ${M.MB.T2 - M.MB.T1} K làm số phân tử vượt qua rào năng lượng tăng gấp ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} lần ở đây: nhiệt độ thay đổi nhỏ có thể làm tốc độ thay đổi lớn. Va chạm cũng xảy ra thường xuyên hơn, nhưng ảnh hưởng đó nhỏ hơn nhiều.</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "Định hướng và phần đuôi năng lượng",
  },
  {
    kicker: '5.6', title: "Giản đồ năng lượng của phản ứng", sub: "vượt lên rào năng lượng, rồi xuống sản phẩm",
    body: `
      <p class="lede"><b>Giản đồ năng lượng</b> biểu diễn năng lượng của các phân tử phản ứng khi chúng chuyển từ chất phản ứng thành sản phẩm.</p>
      <p>Ở đỉnh là <b>trạng thái chuyển tiếp</b> (hay phức hoạt hóa, ‡): các liên kết đứt một nửa, hình thành một nửa. Nó tồn tại không lâu hơn một dao động và không thể tách riêng ra được.</p>
      <p>Đoạn đi lên từ chất phản ứng đến đỉnh là <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol. Đoạn đi xuống từ chất phản ứng đến sản phẩm là Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol: phản ứng tỏa nhiệt. Phản ứng nghịch phải leo ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol.</p>
      <p>Phần lớn các cặp chỉ leo được một đoạn rồi rơi lại, như quả bóng làm ba lần trước khi vượt qua. Đun nóng cho nhiều cặp hơn đủ năng lượng lên đến đỉnh, nên <i>k</i> tăng. <b>Phương trình Arrhenius</b> cho biết tăng như thế nào:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> đếm các va chạm có định hướng đúng; số hạng mũ là phần có đủ năng lượng. <i>E</i><sub>a</sub> càng lớn thì <i>k</i> càng nhỏ và <i>k</i> càng phụ thuộc mạnh vào nhiệt độ. Đồ thị ln <i>k</i> theo 1/<i>T</i> là một đường thẳng có hệ số góc −<i>E</i><sub>a</sub>/<i>R</i>.</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "Vượt qua rào năng lượng",
  },
  {
    kicker: '5.7', title: "Cơ chế phản ứng", sub: "các bước mà phản ứng thực sự trải qua",
    body: `
      <p class="lede">Hầu hết các phản ứng xảy ra qua nhiều giai đoạn cơ bản. Chuỗi các giai đoạn đó là <b>cơ chế phản ứng</b>; cộng các giai đoạn lại phải ra phương trình tổng.</p>
      <p>Dưới khoảng 500 K, phản ứng NO<sub>2</sub> + CO → NO + ${CO2} xảy ra qua hai giai đoạn, được mô phỏng trong hình:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>Cộng các giai đoạn và giản ước những chất có ở cả hai vế: ${NO3}, và một ${NO2}.</p>
      <p>${NO3} là một <b>chất trung gian</b>: được tạo ra ở một giai đoạn và bị dùng hết ở giai đoạn sau (màu đỏ trong hình). Nó không bao giờ xuất hiện trong phương trình tổng.</p>
      <p><b>Chất xúc tác</b> thì ngược lại: được dùng ở giai đoạn đầu và được tạo lại ở giai đoạn sau. Nó cũng không có trong phương trình tổng, nhưng có mặt ngay từ đầu.</p>
      <p>Cơ chế chỉ là một giả thuyết. Nó phải cộng lại thành phương trình đúng và phù hợp với định luật tốc độ đo được (5.8); tìm thấy chất trung gian là một bằng chứng ủng hộ. Sự phù hợp chỉ làm cơ chế có vẻ hợp lí, không bao giờ là đã được chứng minh.</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO, từng bước một",
  },
  {
    kicker: '5.8', title: "Cơ chế và định luật tốc độ", sub: "bước chậm quyết định tốc độ",
    body: `
      <p class="lede">Phản ứng không thể nhanh hơn giai đoạn chậm nhất của nó: <b>giai đoạn quyết định tốc độ</b>. Khi đó là giai đoạn đầu, định luật tốc độ chính là định luật của giai đoạn chậm.</p>
      <p>Với NO<sub>2</sub> + CO, giai đoạn 1 chậm và là giai đoạn cơ bản, nên định luật tốc độ được đọc từ nó:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO không xuất hiện: nó chỉ tham gia giai đoạn 2 nhanh, giai đoạn này dùng ${NO3} nhanh bằng tốc độ giai đoạn 1 tạo ra nó. Phản ứng có bậc hai theo ${NO2} và bậc không theo CO, đúng như thí nghiệm cho thấy. Từ phương trình tổng, bạn có thể đoán là <i>k</i>[${NO2}][CO], nhưng như vậy là sai.</p>
      <p><b>Ví dụ.</b> Với <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup> và [${NO2}] = ${MR.no2.toFixed(2)} M, tốc độ = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s, dù [CO] là ${MR.co.toFixed(2)} M hay gấp đôi. Tăng gấp đôi [${NO2}] thì tốc độ thành ${(4 * MECH_RATE).toFixed(3)} M/s.</p>
      <p>Định luật tốc độ viết theo chất trung gian chưa hoàn chỉnh: không thể đặt nồng độ chất trung gian trong phòng thí nghiệm. Khi giai đoạn chậm đến sau và dùng một chất trung gian, xem 5.9.</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "Bước 1 là điểm nghẽn",
  },
  {
    kicker: '5.9', title: "Gần đúng tiền cân bằng", sub: "một cân bằng nhanh trước bước chậm",
    body: `
      <p class="lede">Khi một giai đoạn nhanh, thuận nghịch đứng trước giai đoạn chậm, giai đoạn đầu đạt đến cân bằng, và cân bằng đó quyết định nồng độ của chất trung gian.</p>
      <p>Một cơ chế cho phản ứng 2 NO + ${O2} → 2 ${NO2}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>Giai đoạn chậm cho tốc độ = <i>k</i><sub>2</sub>[${N2O2}][${O2}], nhưng ${N2O2} là chất trung gian. Giai đoạn 1 diễn ra qua lại nhiều lần trong mỗi lần vượt qua giai đoạn 2 (quả bóng), nên tốc độ thuận và tốc độ nghịch bằng nhau:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>Đó là định luật tốc độ đã đo ở 5.2, với <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>. Với <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup> và <i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup>, <i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>.</p>
      <p>Một giai đoạn tam phân tử duy nhất, 2 NO + ${O2} → 2 ${NO2}, cũng cho cùng định luật tốc độ. Chỉ dựa vào định luật tốc độ thì không thể quyết định giữa hai cơ chế.</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "Qua lại, rồi vượt qua",
  },
  {
    kicker: '5.10', title: "Giản đồ năng lượng nhiều bước", sub: "mỗi giai đoạn một đỉnh, mỗi chất trung gian một thung lũng",
    body: `
      <p class="lede">Giản đồ năng lượng của một cơ chế có một rào cho mỗi giai đoạn sơ cấp, và một thung lũng cho mỗi chất trung gian.</p>
      <p>Với NO<sub>2</sub> + CO: gò đầu tiên là giai đoạn 1, đỉnh của nó là trạng thái chuyển tiếp thứ nhất. Thung lũng là ${NO3} + NO + CO, giai đoạn trung gian. Gò thứ hai là giai đoạn 2.</p>
      <p><i>E</i><sub>a</sub> của mỗi giai đoạn được đo từ thung lũng ngay trước nó. Giai đoạn 1 có giá trị lớn hơn, nên giai đoạn 1 chậm hơn: <b>giai đoạn quyết định tốc độ có năng lượng hoạt hóa lớn nhất</b>.</p>
      <p>Δ<i>H</i> tổng là sản phẩm trừ chất phản ứng, bất kể con đường nào. Từ enthalpy tạo thành:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Cách đọc một giản đồ: đếm số gò để biết số giai đoạn; các thung lũng giữa chúng là chất trung gian; rào cao nhất đánh dấu giai đoạn chậm; mức năng lượng hai đầu cho biết dấu của Δ<i>H</i>.</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "Hai bước, hai rào năng lượng",
  },
  {
    kicker: '5.11', title: "Xúc tác", sub: "một con đường mới với rào năng lượng thấp hơn",
    body: `
      <p class="lede"><b>Chất xúc tác</b> làm phản ứng nhanh hơn bằng cách tạo cho nó một cơ chế mới có năng lượng hoạt hóa thấp hơn. Nó được dùng ở một giai đoạn và được tạo lại ở giai đoạn sau, nên không bị tiêu hao.</p>
      <p>Hydrogen peroxide phân hủy chậm, 2 ${H2O2} → 2 ${H2O} + ${O2}. Ion iodide làm phản ứng nhanh lên:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup> đi vào rồi lại đi ra; IO<sup>−</sup> là chất trung gian. Định luật tốc độ, lấy từ giai đoạn chậm, là <i>k</i>[${H2O2}][I<sup>−</sup>]: chất xúc tác có thể xuất hiện trong định luật tốc độ, dù không có trong phương trình tổng.</p>
      <p><i>E</i><sub>a</sub> giảm từ khoảng ${M.CAT.Ea} xuống khoảng ${M.CAT.EaCat} kJ/mol. Ở ${M.CAT.T} K, khi không đổi gì khác, <i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> làm <i>k</i> lớn hơn khoảng ${sci(M.SPEEDUP, 0)} lần. Mức năng lượng đầu và cuối không đổi, nên Δ<i>H</i> (${M.CAT.dH} kJ) không đổi, và trạng thái cân bằng mà phản ứng đạt tới cũng không đổi. Phản ứng thuận và nghịch được tăng tốc như nhau.</p>
      <p><b>Các loại xúc tác.</b> Trong xúc tác <b>acid–base</b>, chất phản ứng nhận hoặc nhường một proton, làm nó phản ứng nhanh hơn. Trong xúc tác <b>bề mặt</b> (ví dụ một kim loại), các chất phản ứng bám vào bề mặt, tạo ra chất trung gian mới hoặc đưa chúng lại gần nhau với định hướng đúng. <b>Enzyme</b> gắn các chất phản ứng vào trung tâm hoạt động và hoạt động theo những cách tương tự.</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "Một con đường thấp hơn",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `Mỗi quả bóng đen là một phân tử ${N2O5}. Mỗi phân tử bị phân hủy tạo ra hai ${NO2} (màu xanh) và cứ hai phân tử như vậy thì có một ${O2} (màu xám). Mỗi phân tử có cùng xác suất bị phân hủy trong mỗi giây, nên số phân tử phân hủy tỉ lệ với số phân tử còn lại: bậc nhất.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] theo thời gian: cứ sau ${D.half} s thì giảm một nửa, và càng về sau càng chậm.`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}] (xanh dương) tăng nhanh gấp đôi tốc độ giảm của [${N2O5}]; [${O2}] (xám) tăng bằng một nửa. Cả ba cho thấy tỉ lệ 4 : 1 trong phương trình.`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `Tiếp tuyến của [${N2O5}] tại thời điểm này. Hệ số góc của nó, một số âm, là Δ[${N2O5}]/Δt lúc này: tốc độ tức thời mà ${N2O5} bị tiêu thụ.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`tốc độ tạo thành ${NO2}`, `${sci(2 * M.useRate(t))} M/s`], ["tốc độ phản ứng", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `[${O2}] trong ba hỗn hợp NO và ${O2}. Thí nghiệm 2 bắt đầu với lượng NO gấp đôi thí nghiệm 1; thí nghiệm 3 với lượng ${O2} gấp đôi.`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`thí nghiệm ${i + 1}, [${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "Các tiếp tuyến tại t = 0. Hệ số góc của chúng bằng trừ tốc độ đầu, đo trước khi nồng độ thay đổi: nên nồng độ ban đầu của mỗi thí nghiệm được biết chính xác.", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `Tốc độ của mỗi thí nghiệm, k[NO]²[${O2}], khi phản ứng diễn ra; đường kẻ đánh dấu tốc độ đầu. Mọi tốc độ đều giảm khi chất phản ứng bị tiêu thụ, vì thế người ta so sánh tốc độ đầu.`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] theo t: đường cong. Cứ sau ${D.half} s thì giảm một nửa, dấu hiệu của sự phân rã bậc một.`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] theo t: một đường thẳng, nên phản ứng là bậc một. Hệ số góc của nó là −k.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] theo t: đường cong hướng lên. Phản ứng bậc hai sẽ cho một đường thẳng ở đây.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} A và ${M.PAIRS.left[1]} B: ${M.PAIRS.left[0] * M.PAIRS.left[1]} cặp A–B. Một đoạn thẳng chuyển sang màu đỏ khi cặp của nó đủ gần để va chạm.`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `Lượng A gấp đôi: ${M.PAIRS.right[0] * M.PAIRS.right[1]} cặp, nên số va chạm trung bình gấp đôi. Tốc độ = k[A][B].`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["tỉ lệ so với ô bên trái", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "Ozone, dạng gấp khúc. Các nguyên tử oxygen ở hai đầu liên kết yếu: NO có thể lấy đi một nguyên tử, nếu va chạm bằng đầu N và đủ mạnh.", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "Nitrogen monoxide. Mũi tên là vận tốc của nó: ngắn nghĩa là chậm. Chỉ lần thử thứ ba có cả hướng va chạm đúng lẫn đủ năng lượng.", facts: s => [["lần thử này", { wrong: "sai hướng", slow: "không đủ năng lượng", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "Số phân tử ứng với mỗi động năng. Các đường mờ là 300 K (cao hơn) và 400 K (thấp hơn, lệch sang phải); đường đậm di chuyển giữa hai đường đó. Diện tích dưới mỗi đường bằng 1.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["năng lượng có khả năng nhất", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "Các phân tử có năng lượng ít nhất bằng Eₐ. Nhiệt độ tăng nhỏ cũng làm phần đuôi này lớn lên nhiều.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["tỉ lệ ≥ Eₐ", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "Năng lượng hoạt hóa: năng lượng tối thiểu một va chạm cần để phản ứng. Nó không thay đổi theo nhiệt độ.", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "Năng lượng của cặp chất phản ứng dọc theo tiến trình phản ứng. Đỉnh là trạng thái chuyển tiếp.", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "Năng lượng hoạt hóa: từ mức năng lượng của chất phản ứng đến trạng thái chuyển tiếp. Giá trị này càng lớn thì phản ứng càng chậm.", facts: () => [["Eₐ (chiều thuận)", `${M.PROF.Ea} kJ/mol`], ["Eₐ (chiều nghịch)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH: mức năng lượng của sản phẩm trừ mức của chất phản ứng. Âm: tỏa nhiệt. Nó không ảnh hưởng đến tốc độ.", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "Một cặp chất phản ứng. Hầu hết leo lên một đoạn rồi rơi lại; cặp nào đủ năng lượng thì vượt qua đỉnh.", facts: () => [["cần ít nhất", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `Hai phân tử ${NO2}. Ở bước 1, một nguyên tử O chuyển từ phân tử này sang phân tử kia: ${NO3} + NO.`, facts: () => [["bước 1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `CO chờ qua bước 1. Ở bước 2, nó lấy một nguyên tử O từ ${NO3}, tạo thành ${CO2} và để lại ${NO2}.`, facts: () => [["bước 2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3}, chất trung gian: được tạo ra ở bước 1, bị tiêu thụ ở bước 2, không có trong phương trình tổng.`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "bước 1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "có NO₃"]] },
  step1: { text: "Bước chậm. Định luật tốc độ của nó, k₁[NO₂]², chính là định luật tốc độ của cả phản ứng.", facts: () => [["định luật tốc độ", 'k₁[NO₂]²'], ["bậc theo CO", '0']] },
  step2: { text: "Bước nhanh: nó dùng NO₃ ngay khi bước 1 tạo ra, nên không ảnh hưởng đến tốc độ.", facts: () => [["định luật tốc độ của bước", 'k₂[NO₃][CO]']] },
  preCurve: { text: "Rào năng lượng thứ nhất thấp (bước nhanh, thuận nghịch), một thung lũng nông (N₂O₂ + O₂), rào thứ hai cao (bước chậm).", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "Hệ vượt qua rào thứ nhất qua lại nhiều lần trước khi vượt qua rào thứ hai một lần: bước 1 luôn ở trạng thái cân bằng.", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["bước 1, chiều thuận", `${a}`], ["bước 1, chiều nghịch", `${b}`], ["bước 2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "Hai đỉnh: hai giai đoạn cơ bản. Thung lũng giữa là giai đoạn trung gian, NO₃ + NO + CO.", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "Năng lượng hoạt hóa của bước 1, tính từ chất phản ứng: giá trị lớn hơn, nên bước 1 quyết định tốc độ.", facts: () => [["định luật tốc độ", 'k[NO₂]²']] },
  ea2: { text: "Năng lượng hoạt hóa của bước 2, đo từ thung lũng của chất trung gian lên: nhỏ hơn, nên bước 2 nhanh.", facts: () => [["bước 2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "ΔH tổng, tính từ enthalpy tạo thành. Nó như nhau với mọi con đường.", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "Hệ vượt qua cả hai rào theo thứ tự, mỗi rào một lần.", facts: () => [] },
  uncat: { text: "Con đường không xúc tác: một rào cao. Quả cầu đen thử và rơi lại.", facts: () => [['Eₐ', `khoảng ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "Với I⁻: hai rào thấp hơn, mỗi rào ứng với một bước của cơ chế mới. Quả cầu đỏ vượt qua được.", facts: () => [["Eₐ (bước chậm)", `khoảng ${M.CAT.EaCat} kJ/mol`], ["k lớn hơn", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "Các rào năng lượng khi có và không có chất xúc tác. Chất xúc tác làm giảm Eₐ; mức đầu và mức cuối vẫn giữ nguyên.", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["với I⁻", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "ΔH được xác định bởi mức đầu và mức cuối: chất xúc tác không làm nó thay đổi.", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
