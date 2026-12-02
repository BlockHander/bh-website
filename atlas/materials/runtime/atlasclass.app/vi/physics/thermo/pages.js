// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "Chương 16", title: "Nhiệt động lực học", sub: "chất khí, nhiệt và entropy",
    body: `
      <p class="lede">Chất khí là một đám đông nguyên tử bay theo đường thẳng, va vào nhau và nảy khỏi các thành bình. Mọi điều một chất khí làm, từ lực đẩy lên pit-tông đến cách nó nóng lên và nguội đi, đều đến từ chuyển động đó.</p>
      <p>Trong xi lanh, nhiệt truyền vào một chất khí dưới một pit-tông có tải. Các nguyên tử của nó chuyển động nhanh hơn, chất khí nở ra và nâng vật nặng lên, và trên đồ thị trạng thái của nó trượt dọc theo một đường đẳng áp. Một phần nhiệt đi vào chuyển động của các nguyên tử; phần còn lại lại rời đi dưới dạng công dùng để nâng pit-tông.</p>
      <p>Chương này xây dựng nhiệt động lực học từ các nguyên tử trở lên: áp suất và nhiệt độ đến từ đâu, phương trình khí lí tưởng, nhiệt truyền thế nào, việc nguyên lí thứ nhất tính sổ nhiệt và công, nhiệt dung riêng và sự dẫn nhiệt, và vì sao nhiệt chỉ chảy theo một chiều.</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "Nhiệt vào, công ra",
  },
  {
    kicker: '16.1', title: "Thuyết động học về áp suất", sub: "một cú đẩy từ mỗi lần va chạm",
    body: `
      <p class="lede">Các nguyên tử của một chất khí chuyển động đồng thời theo mọi hướng. Mỗi lần một nguyên tử đập vào thành, nó nảy ra, và thành cảm thấy một cú đẩy nhỏ. Áp suất của một chất khí là hàng tỉ cú đẩy như thế, trong từng khoảnh khắc.</p>
      <p>Lấy một nguyên tử khối lượng <i>m</i> đập trực diện vào thành với tốc độ <i>v</i><sub><i>x</i></sub> và nảy thẳng trở lại, một va chạm đàn hồi. Động lượng của nó vuông góc với thành đổi chiều, từ +<i>mv</i><sub><i>x</i></sub> thành −<i>mv</i><sub><i>x</i></sub>. Động lượng được bảo toàn, nên thành nhận được phần mà nguyên tử mất đi:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>Lực lên thành là động lượng mà nó nhận được trong một đơn vị thời gian, cộng qua mọi nguyên tử va vào nó. Trải đều trên diện tích của thành, đó là áp suất:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Các nguyên tử nhanh hơn cho mỗi cú đẩy nhiều động lượng hơn <i>và</i> va chạm thường xuyên hơn, nên áp suất tăng theo tốc độ. Nhiều nguyên tử hơn trong hộp nghĩa là nhiều va chạm hơn, và cũng nhiều áp suất hơn.</p>
      <p>Áp suất không chỉ có ở các thành. Một bề mặt đặt ở bất kì đâu trong chất khí đều bị va chạm từ cả hai phía, nên áp suất tồn tại khắp chất khí.</p>
      <p><b>Ví dụ.</b> Một nguyên tử argon (<i>m</i> = ${sci(M.M_AR)} kg) với tốc độ ${f(M.V_KIN, 0)} m/s đập trực diện vào thành. Nó truyền cho thành</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>Nguyên tử được theo dõi trong hình đập vào thành bên phải ${M.KIN_HITS} lần mỗi vòng; các nguyên tử khác thêm các cú đẩy của riêng chúng, ngắn hơn với những nguyên tử chậm hơn.</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "Các nguyên tử va vào thành",
  },
  {
    kicker: '16.2', title: "Thuyết động học về nhiệt độ", sub: "động năng trung bình của các nguyên tử",
    body: `
      <p class="lede">Nhiệt độ là thước đo mức nhanh của chuyển động các nguyên tử trong chất khí. Chính xác hơn, nhiệt độ tuyệt đối <i>T</i> tỉ lệ với động năng trung bình của các nguyên tử:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K là hằng số Boltzmann, và <i>T</i> tính bằng kelvin. <i>v</i><sub>rms</sub>, <b>tốc độ căn quân phương</b>, là căn bậc hai của giá trị trung bình của <i>v</i><sup>2</sup>: tốc độ mà một nguyên tử có động năng trung bình sẽ có.</p>
      <p><b>Ví dụ.</b> Argon ở ${M.MB.T1} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Không nguyên tử nào giữ một tốc độ trong thời gian dài: các va chạm trao đổi năng lượng giữa tất cả chúng liên tục. Tại mỗi thời điểm, các tốc độ trải ra theo <b>phân bố Maxwell–Boltzmann</b>: một vài nguyên tử gần như đứng yên, phần lớn ở gần giữa, và một cái đuôi dài những nguyên tử nhanh.</p>
      <p>Làm nóng chất khí thì cả đường cong dịch về các tốc độ cao hơn. Đỉnh của nó dịch sang phải và thấp xuống, và nó trải rộng hơn. Diện tích dưới nó, tức số nguyên tử, vẫn không đổi. Tại ${M.MB.hi} K, gấp ba lần ${M.MB.T1} K, <i>v</i><sub>rms</sub> lớn gấp √3 lần: ${f(M.vrms(M.MB.hi), 0)} m/s.</p>
      <p>Ở cùng một nhiệt độ, mọi chất khí có cùng <i>K</i><sub>avg</sub>, nên các nguyên tử nhẹ hơn chuyển động nhanh hơn: <i>v</i><sub>rms</sub> của heli gấp ${f(M.RMS_HE, 2)} lần của argon, vì nguyên tử argon nặng gấp mười lần.</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "Sự phân bố tốc độ",
  },
  {
    kicker: '16.3', title: "Định luật khí lí tưởng", sub: "PV = nRT",
    body: `
      <p class="lede">Một <b>khí lí tưởng</b> là mô hình đơn giản nhất của chất khí, và các chất khí thực tuân theo nó khá sát trừ khi chúng rất đặc hoặc gần lạnh đến mức ngưng tụ. Nó giả định rằng</p>
      <ul><li>các nguyên tử chuyển động theo các hướng ngẫu nhiên với một dải tốc độ;</li><li>thể tích riêng của các nguyên tử không đáng kể so với thể tích của chất khí;</li><li>các va chạm, giữa chúng với nhau và với thành bình, là đàn hồi;</li><li>các nguyên tử chỉ tác dụng lực lên nhau trong lúc va chạm.</li></ul>
      <p>Với một chất khí như vậy, áp suất, thể tích và nhiệt độ liên hệ với nhau qua <b>phương trình khí lí tưởng</b>:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> là lượng chất tính bằng mol và <i>R</i> = ${M.R} J/(mol·K); hoặc <i>N</i> là số nguyên tử và <i>k</i><sub>B</sub> là hằng số Boltzmann. (<i>N</i> = <i>nN</i><sub>A</sub>, và <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>.) <i>P</i> tính bằng pascal, <i>V</i> bằng m³ và <i>T</i> bằng kelvin.</p>
      <p><b>Ví dụ.</b> ${f(M.LAW.n, 3)} mol khí chứa đầy một hộp cứng ${L(M.LAW.V)} (${f(M.LAW.V / 1000, 4)} m³) ở 0 °C = ${M.K0} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>Giữ thể tích cố định và làm nóng chất khí: áp suất tăng tỉ lệ với nhiệt độ tuyệt đối, ${f(M.lawP(0) / 1000)} kPa ở 0 °C và ${f(M.lawP(100) / 1000)} kPa ở 100 °C. Vẽ theo <i>T</i> tính bằng °C, các điểm nằm trên một đường thẳng. Kéo dài nó về các nhiệt độ thấp hơn thì nó đạt áp suất bằng không tại −${M.K0} °C, và đường của bất kì lượng nào của bất kì chất khí nào khác cũng vậy. Nhiệt độ đó là <b>độ không tuyệt đối</b>, 0 K, nơi động năng của các nguyên tử sẽ bằng không.</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "Áp suất theo nhiệt độ",
  },
  {
    kicker: '16.4', title: "Truyền năng lượng nhiệt và cân bằng nhiệt", sub: "từ nóng sang lạnh, cho đến khi các nhiệt độ gặp nhau",
    body: `
      <p class="lede">Khi hai vật có nhiệt độ khác nhau tiếp xúc nhiệt với nhau, năng lượng truyền từ vật nóng hơn sang vật lạnh hơn. Năng lượng được truyền theo cách đó, do chênh lệch nhiệt độ, là <b>nhiệt</b>, <i>Q</i>.</p>
      <p>Nó có thể truyền theo ba cách:</p>
      <ul><li><b>Dẫn nhiệt:</b> các nguyên tử tiếp xúc va chạm nhau, và trung bình những nguyên tử nhanh hơn cho năng lượng cho những nguyên tử chậm hơn. Chất rắn, tại bề mặt tiếp xúc.</li><li><b>Đối lưu:</b> một chất lưu nóng chuyển động, mang theo năng lượng của nó, như không khí nóng bốc lên từ một lò sưởi.</li><li><b>Bức xạ:</b> các sóng điện từ mang năng lượng, không cần vật chất nào ở giữa. Ánh sáng Mặt Trời làm Trái Đất ấm lên.</li></ul>
      <p>Nhiệt tự phát chảy từ nóng sang lạnh, và không bao giờ tự chảy theo chiều ngược lại. Các nguyên tử trao đổi năng lượng theo cả hai chiều liên tục; nhưng có vô cùng nhiều cách để năng lượng được chia đều hơn là để nó dồn lại trong vật nóng hơn, nên trạng thái chia đều là trạng thái có xác suất lớn áp đảo.</p>
      <p>Khi các nhiệt độ bằng nhau, hai vật ở trạng thái <b>cân bằng nhiệt</b>. Năng lượng vẫn truyền qua lại trong các va chạm, nhưng bằng nhau theo mỗi chiều: không có sự truyền <i>thực</i>, và cả hai nhiệt độ giữ nguyên.</p>
      <p><b>Ví dụ.</b> Hai khối cùng kim loại và cùng khối lượng, ở ${M.EQ.TA} °C và ${M.EQ.TB} °C, được ép vào nhau. Mỗi độ khối này mất đi, khối kia nhận được, nên chúng gặp nhau ở giữa, tại ${M.T_EQ} °C. Nhiệt chảy nhanh nhất lúc đầu, khi chênh lệch lớn nhất, và chậm lại khi các nhiệt độ gần nhau.</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Hai khối đạt cùng một nhiệt độ",
  },
  {
    kicker: '16.5', title: "Nguyên lí thứ nhất của nhiệt động lực học", sub: "ΔU = Q + W",
    body: `
      <p class="lede"><b>Nội năng</b> <i>U</i> của một hệ là tổng động năng và thế năng của các nguyên tử và phân tử của nó. Các nguyên tử của khí lí tưởng không tác dụng lực lên nhau giữa các va chạm, nên nó không có thế năng bên trong; với một khí lí tưởng đơn nguyên tử</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>Có hai cách để thay đổi nội năng của một chất khí: làm nóng nó, hoặc thực hiện công lên nó. Đó là <b>nguyên lí thứ nhất của nhiệt động lực học</b>, sự bảo toàn năng lượng:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> là năng lượng được truyền <i>vào</i> chất khí bằng cách đun nóng (âm nếu nó đi ra). <i>W</i> là công thực hiện <i>lên</i> chất khí. Ở áp suất không đổi (hoặc trung bình),</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>Khi chất khí nở ra, nó đẩy pit-tông ra và thực hiện công lên môi trường xung quanh, nên công thực hiện lên nó là âm. Nén nó thì <i>W</i> dương.</p>
      <p><b>Ví dụ.</b> ${f(P.n, 3)} mol khí dưới một pit-tông có tải giữ ở ${f(P.P / 1000, 0)} kPa trong khi được đun nóng từ ${L(P.VA)} đến ${L(P.VB)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>Trong ${f(M.Q_AB, 0)} J nhiệt, ${f(M.DU_AB, 0)} J ở lại trong chất khí dưới dạng các nguyên tử nhanh hơn (nhiệt độ của nó tăng từ ${f(M.T_A, 0)} K lên ${f(M.T_B, 0)} K) và ${f(-M.W_AB, 0)} J rời đi dưới dạng công nâng vật nặng. Làm nguội nó trở lại A thì mọi số hạng đều đổi dấu.</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Nhiệt, công và nội năng",
  },
  {
    kicker: '16.6', title: "Các quá trình trên đồ thị PV", sub: "diện tích dưới đường đi là công",
    body: `
      <p class="lede">Trạng thái của một chất khí là một điểm trên đồ thị áp suất theo thể tích; một quá trình là một đường đi từ điểm này đến điểm khác. Độ lớn của công là diện tích dưới đường đi:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>Di chuyển sang phải (giãn nở), công thực hiện lên chất khí là âm; di chuyển sang trái (bị nén), công dương. Các đường cong có nhiệt độ không đổi, <b>đường đẳng nhiệt</b>, là các hyperbol, <i>PV</i> = hằng số; các đường đẳng nhiệt càng xa gốc tọa độ càng nóng. Vì <i>U</i> = (3/2)<i>PV</i> với khí đơn nguyên tử, nên ΔU có thể đọc được từ hai điểm đầu và cuối.</p>
      <p>Bốn quá trình từ trạng thái A (${f(M.PV.PA, 0)} kPa, ${L(M.PV.VA)}):</p>
      <table class="data">
        <tr><th>quá trình</th><th>giữ không đổi</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Đẳng áp</b> (áp suất không đổi): một đường đi nằm ngang; <i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³).</li>
      <li><b>Đẳng tích</b> (thể tích không đổi): một đường đi thẳng đứng không có diện tích, nên <i>W</i> = 0 và Δ<i>U</i> = <i>Q</i>.</li>
      <li><b>Đẳng nhiệt</b> (nhiệt độ không đổi): dọc theo một đường đẳng nhiệt, nên Δ<i>U</i> = 0 và <i>Q</i> = −<i>W</i>: mỗi jun công thực hiện đều đi vào dưới dạng nhiệt.</li>
      <li><b>Đoạn nhiệt</b> (không có nhiệt, <i>Q</i> = 0): Δ<i>U</i> = <i>W</i>. Khi giãn nở, chất khí thực hiện công bằng nội năng của chính nó và nguội đi, nên đường đi của nó dốc xuống hơn đường đẳng nhiệt.</li></ul>
      <p>Cùng một trạng thái đầu và cuối có thể được nối bằng các đường đi khác nhau với <i>W</i> và <i>Q</i> khác nhau; Δ<i>U</i> chỉ phụ thuộc vào các trạng thái đầu và cuối.</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "Bốn quá trình từ một trạng thái",
  },
  {
    kicker: '16.7', title: "Nhiệt dung riêng và độ dẫn nhiệt", sub: "bao nhiêu nhiệt làm nó nóng lên, nhiệt đi qua nhanh đến mức nào",
    body: `
      <p class="lede">Nhiệt cần để thay đổi nhiệt độ của một vật tỉ lệ với khối lượng của nó và với độ biến thiên nhiệt độ:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i>, <b>nhiệt dung riêng</b>, là năng lượng để làm nóng 1 kg thêm 1 K (hoặc 1 °C). Đó là một tính chất của vật liệu, như nhau với mọi mẫu của nó; ở đây ta coi nó không đổi theo nhiệt độ.</p>
      <table class="data">
        <tr><th>vật liệu</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>Ví dụ.</b> ${f(M.HEAT.Q / 1000, 1)} kJ được truyền vào ${f(M.HEAT.m, 3)} kg mỗi chất, nước và nhôm: nước tăng Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K, nhôm tăng ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K. Nhiệt dung riêng lớn của nước là lí do nó nóng lên và nguội đi chậm.</p>
      <p>Nhiệt dẫn qua một tấm hoặc một thanh với tốc độ do vật liệu và hình dạng quyết định:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> là diện tích tiết diện, <i>L</i> là chiều dài mà nhiệt đi qua, Δ<i>T</i> là chênh lệch nhiệt độ qua đó, và <i>k</i> là <b>độ dẫn nhiệt</b> của vật liệu: đồng ${M.K_TH.copper}, nhôm ${M.K_TH.aluminum}, thủy tinh ${f(M.K_TH.glass, 2)}, gỗ ${f(M.K_TH.wood, 2)} W/(m·K).</p>
      <p><b>Ví dụ.</b> Một thanh đồng có <i>A</i> = ${sci(M.ROD.A, 1)} m² và <i>L</i> = ${f(M.ROD.L, 2)} m nối ${M.ROD.TH} °C với ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>Cũng thanh đó bằng thủy tinh chỉ truyền ${f(M.ROD_GLASS, 4)} W. Gấp đôi diện tích thì tốc độ gấp đôi; gấp đôi chiều dài thì tốc độ giảm một nửa.</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "Cùng một lượng nhiệt, độ tăng khác nhau; nhiệt dọc theo một thanh",
  },
  {
    kicker: '16.8', title: "Entropy và nguyên lí thứ hai của nhiệt động lực học", sub: "năng lượng lan ra, và giữ nguyên trạng thái lan ra",
    body: `
      <p class="lede">Nhấc tấm ngăn lên và chất khí lan vào nửa hộp trống. Không có gì đẩy nó đến đó: các nguyên tử chỉ đơn giản chuyển động, và có nhiều cách hơn rất nhiều để ${M.ENT.n} nguyên tử trải khắp cả hộp so với tụ lại trong một nửa. Xác suất tìm thấy cả ${M.ENT.n} nguyên tử trở lại nửa bên trái cùng lúc là (½)<sup>${M.ENT.n}</sup>, khoảng ${sci(M.ALL_LEFT, 0)}.</p>
      <p><b>Entropy</b> đo mức độ lan rộng của năng lượng của một hệ, trên các nguyên tử của nó và trong không gian. Nó là một hàm trạng thái: nó chỉ phụ thuộc vào trạng thái của hệ, không phụ thuộc vào cách hệ đạt tới đó. Một hệ để yên sẽ chuyển về trạng thái có entropy lớn nhất, tức là cân bằng.</p>
      <p><b>Nguyên lí thứ hai của nhiệt động lực học</b>: tổng entropy của một hệ cô lập không bao giờ giảm. Trong một quá trình không thuận nghịch, như chất khí lan ra, nhiệt chảy từ nóng sang lạnh, hay ma sát, nó tăng. Nó chỉ không đổi trong một quá trình thuận nghịch lí tưởng.</p>
      <p>Đó là lí do nhiệt tự chảy từ nóng sang lạnh. Năng lượng lan ra trên cả hai vật có entropy lớn hơn năng lượng dồn lại trong vật nóng.</p>
      <p>Entropy của một hệ <i>không</i> cô lập có thể giảm, miễn là entropy của môi trường xung quanh tăng ít nhất bằng chừng đó. Nước đóng băng trong tủ đông mất entropy; nhiệt của tủ đông, thải vào nhà bếp, làm entropy của nhà bếp tăng nhiều hơn.</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "Một chất khí lan vào chân không",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `Argon ở ${M.KIN.T} K. Mỗi nguyên tử chuyển động theo đường thẳng cho đến khi đập vào thành (hoặc, trong chất khí thực, một nguyên tử khác), và nảy ra một cách đàn hồi.`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "Một nguyên tử được theo dõi. Giữa các lần nảy, vận tốc của nó (màu xanh) không đổi; tại thành, thành phần vuông góc với thành đổi chiều còn các thành phần khác không đổi.", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["chuyển động theo x", M.going(g, l) > 0 ? "về phía thành bên phải" : "về phía thành bên trái"], ["số lần đập vào thành bên phải mỗi vòng", `${M.KIN_HITS}`]]; } },
  wall: { text: "Mỗi lần nảy làm động lượng của nguyên tử theo phương vuông góc với thành đổi chiều, nên thành nhận được 2mvₓ. Lực là động lượng nhận được mỗi giây từ mọi lần nảy; áp suất là lực đó trên một đơn vị diện tích.", facts: () => [["cú đẩy từ một lần va chạm trực diện", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `Tốc độ của các nguyên tử argon ở ${M.MB.T1} K. Chiều cao của đường cong là số nguyên tử có mỗi tốc độ; diện tích dưới nó là số nguyên tử.`, facts: () => [["tốc độ có khả năng nhất", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "Cùng chất khí ấy ở một nhiệt độ tăng rồi giảm. Nóng hơn: đỉnh dịch về các tốc độ cao hơn và thấp xuống, và đường cong rộng ra. Diện tích, tức số nguyên tử, không đổi.", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "Tốc độ căn quân phương: tốc độ của một nguyên tử có động năng trung bình. Nó tỉ lệ với √T, nên nhiệt độ tăng gấp bốn thì nó tăng gấp đôi.", facts: s => [["v_rms hiện tại", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["ở 300 K", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol khí, ${f(M.LAW_N / 1e23, 2)} × 10²³ nguyên tử, trong một hộp không thể đổi kích thước. Làm nóng nó khiến các nguyên tử chuyển động nhanh hơn, và chúng đập vào các thành mạnh hơn và thường xuyên hơn.`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "Lực của chất khí lên mỗi thành, như nhau trên mỗi mét vuông theo mọi hướng. Ở thể tích không đổi, nó tỉ lệ với nhiệt độ tuyệt đối.", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `Áp suất theo nhiệt độ của ${M.LAW.n.toFixed(3)} mol trong ${L(M.LAW.V)}, đo giữa 0 °C và 100 °C. Một đường thẳng.`, facts: () => [["ở 0 °C", `${f(M.lawP(0) / 1000)} kPa`], ["ở 100 °C", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `Lượng khí chỉ bằng một nửa trong cùng hộp: áp suất bằng một nửa ở mọi nhiệt độ. Hệ số góc khác, cùng điểm không.`, facts: () => [["ở 0 °C", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["ở 100 °C", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "Cả hai đường, khi kéo dài, đạt áp suất bằng không ở cùng một nhiệt độ, −273 °C. Chất khí nào cũng vậy. Đó là độ không tuyệt đối, 0 K, điểm không của thang kelvin.", facts: () => [["độ không tuyệt đối", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `Khối nóng hơn. Các nguyên tử của nó dao động quanh vị trí cố định, mạnh hơn các nguyên tử của khối B; tại chỗ tiếp xúc chúng truyền năng lượng cho các nguyên tử của B.`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "Khối lạnh hơn, cùng kim loại và cùng khối lượng với A. Nó nhận đúng phần năng lượng mà A mất đi.", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "Dòng năng lượng thực, từ nóng sang lạnh. Nó lớn nhất khi các nhiệt độ chênh nhau nhiều nhất và dừng lại khi chúng bằng nhau: cân bằng nhiệt.", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["dòng thực", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "không có: cân bằng"]] },
  tgraph: { text: "Cả hai nhiệt độ theo thời gian. Chúng gần nhau nhanh lúc đầu, rồi chậm hơn, về cùng một nhiệt độ cuối.", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol khí lí tưởng đơn nguyên tử. Nội năng của nó chỉ là động năng của các nguyên tử, U = (3/2)nRT, nên nó tăng và giảm theo nhiệt độ.`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `Một pit-tông tự do dưới một vật nặng. Chất khí làm gì thì làm, vật nặng giữ áp suất của nó ở ${f(P.P / 1000, 0)} kPa: quá trình là đẳng áp.`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "Nhiệt truyền vào chất khí khi nó giãn nở từ A đến B; nhiệt truyền ra khi nó bị nén trở lại.", facts: s => [["Q từ A", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "Nguyên lí thứ nhất, từ trạng thái A: nhiệt truyền vào (Q) cộng với công thực hiện lên chất khí (W) là độ biến thiên nội năng của nó (ΔU). Khi giãn nở, W âm: chất khí thực hiện công nâng vật nặng.", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "Trạng thái của chất khí, trên đồ thị áp suất theo thể tích. Ở áp suất không đổi nó di chuyển dọc theo một đường nằm ngang, cắt qua các đường đẳng nhiệt nóng hơn khi nó giãn nở.", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "Diện tích dưới đường đi: độ lớn của công, PΔV. Khi giãn nở, công thực hiện lên chất khí là âm.", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "Áp suất không đổi. Chất khí giãn nở và nóng lên: nhiệt truyền vào bằng độ tăng của U cộng với công mà chất khí thực hiện.", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "Nhiệt độ không đổi, dọc theo một đường đẳng nhiệt PV = hằng số. U không đổi, nên nhiệt truyền vào bằng công mà chất khí thực hiện.", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "Không có nhiệt vào hay ra. Chất khí thực hiện công bằng nội năng của chính nó, nên nó nguội đi: đường đi nằm dưới đường đẳng nhiệt.", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "Thể tích không đổi: một đường đi thẳng đứng, không có diện tích, không có công. Mỗi jun nhiệt đều đi vào hoặc ra khỏi U.", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "Quá trình đang chạy và diện tích dưới đường đi của nó: độ lớn của công. Nó chạy từ A rồi trở lại theo cùng đường đi, quá trình ngược, trong đó mọi dấu đều đổi.", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["W đến nay", J(M.pvWork(p, u))], ["W tổng cộng", J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg nước. Nhiệt dung riêng của nó lớn, nên cùng một lượng nhiệt làm nó nóng lên ít nhất.`, facts: s => [["Q vào", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg nhôm. Cùng lượng nhiệt như với nước làm nó nóng lên gấp ${f(M.C_SP.water / M.C_SP.aluminum, 2)} lần.`, facts: s => [["Q vào", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `Một nguồn nhiệt giữ ở ${M.ROD.TH} °C: nó cung cấp nhiệt mà không nguội đi.`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `Một nguồn nhiệt giữ ở ${M.ROD.TC} °C: nó nhận nhiệt mà không nóng lên.`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "Nhiệt dẫn dọc theo thanh, từ nguyên tử này sang nguyên tử khác, từ đầu nóng sang đầu lạnh. Ở trạng thái ổn định, cùng một năng lượng đi qua mỗi tiết diện trong mỗi giây.", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k (đồng)", `${M.ROD.k} W/(m·K)`], ["thay vào đó là thủy tinh", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "Nhiệt độ dọc theo thanh giảm theo một đường thẳng từ nóng đến lạnh. Càng giảm dốc (ΔT lớn hơn, L ngắn hơn), nhiệt chảy càng nhanh.", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} nguyên tử. Khi tấm ngăn không còn, không gì ngăn chúng đi qua; chúng lan khắp hộp và giữ nguyên trạng thái lan ra.`, facts: s => [["ở nửa bên trái", `${M.entLeft(s.c)}`], ["ở nửa bên phải", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "Nhấc nó lên không thực hiện công lên chất khí và không thêm nhiệt. Sự lan ra tự xảy ra: một quá trình không thuận nghịch.", facts: () => [] },
  sbar: { text: "Entropy của chất khí tăng khi nó lan ra và giữ ở giá trị cực đại, tức cân bằng. Hộp là một hệ cô lập, nên nó không bao giờ có thể giảm trở lại.", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["xác suất tất cả trở lại bên trái", `${sci(M.ALL_LEFT, 0)}`]] },
};
