// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Entropy", sub: "đại lượng mà định luật thứ hai cần",
    body: `
      <p class="lede">Định luật thứ hai, như chương 5 đã phát biểu, nói về các chu trình và thiết bị. <b>Entropy</b> biến nó thành một đại lượng trạng thái, thứ mà mọi trạng thái đều có, như <i>T</i> hay <i>h</i>, và nhờ đó có thể áp dụng định luật thứ hai cho mọi quá trình, từng bước một.</p>
      <p>Đặt một khối ở ${X.TH} K cạnh một khối ở ${X.TL} K và cho ${X.Q} kJ nhiệt truyền từ khối nóng sang khối lạnh. Năng lượng được bảo toàn: một khối mất ${X.Q} kJ và khối kia nhận được. Nhưng sổ sách entropy không cân bằng. Entropy của khối nóng giảm ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K; entropy của khối lạnh tăng ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K. Tổng cộng tăng ${f(M.S_GEN, 2)} kJ/K.</p>
      <p>Nó luôn tăng, hoặc tốt nhất là giữ nguyên. Đó là định luật thứ hai ở dạng tổng quát nhất, và chương này xây dựng nó: định nghĩa entropy, cách tìm biến thiên entropy, giản đồ T–s, và “đẳng entropy” có nghĩa gì với tuabin và máy nén thực.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "Nhiệt từ nóng sang lạnh",
  },
  {
    kicker: '6.1', title: "Bất đẳng thức Clausius và entropy", sub: "dS = δQ/T, dọc theo một đường thuận nghịch",
    body: `
      <p class="lede">Lấy một chu trình bất kì và cộng tổng nhiệt nó nhận, mỗi phần nhỏ chia cho nhiệt độ tuyệt đối của biên nơi nhiệt đi qua. Clausius chứng minh rằng kết quả không bao giờ dương:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>với dấu bằng chỉ cho chu trình thuận nghịch bên trong. Một đại lượng có tích phân theo chu trình bằng không là một đại lượng trạng thái, nên với các quá trình thuận nghịch δ<i>Q</i>/<i>T</i> là độ biến thiên của một đại lượng như vậy. Clausius đặt tên nó là <b>entropy</b>, <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>Đơn vị của nó là kJ/K; entropy riêng <i>s</i> tính bằng kJ/(kg·K). Trong kỹ thuật chỉ có biến thiên entropy là quan trọng; <b>định luật thứ ba</b> đặt điểm không tuyệt đối (một tinh thể tinh khiết ở 0 K có entropy bằng không). Vì <i>S</i> là đại lượng trạng thái, Δ<i>S</i> giữa hai trạng thái là như nhau cho mọi quá trình, thuận nghịch hay không; tích phân ở trên chỉ là cách tính nó dọc theo một đường thuận nghịch.</p>
      <p>Trường hợp dễ nhất là nhiệt được cấp ở một nhiệt độ, một <b>sự truyền nhiệt đẳng nhiệt</b>: Δ<i>S</i> = <i>Q</i>/<i>T</i>.</p>
      <p><b>Ví dụ.</b> Đun sôi ${M.BOIL.m} kg nước ở 1 atm. Cần <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg, tất cả ở ${B1.T} °C = ${f(M.BOIL_TK, 2)} K, nên</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>đây chính là <i>s</i><sub>fg</sub> = ${B1.sfg} của bảng hơi nước. Trên giản đồ T–s, đường đi chạy thẳng ngang qua vòm, và diện tích dưới nó là nhiệt.</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "Sôi ở một nhiệt độ",
  },
  {
    kicker: '6.2', title: "Entropy sinh ra và sự tăng entropy", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">Với một quá trình không thuận nghịch, bất đẳng thức Clausius cho Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>. Phần chênh lệch là <b>entropy sinh ra</b> bởi các tính bất thuận nghịch, <i>S</i><sub>gen</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>Entropy có thể được mang vào hoặc ra cùng với nhiệt (và, với hệ hở, cùng với khối lượng), nhưng nó chỉ có thể được <i>tạo ra</i>, không bao giờ bị hủy. Với một hệ cô lập, hoặc một hệ cùng môi trường xung quanh của nó, không có gì đi qua biên, nên</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>Đây là <b>nguyên lí tăng entropy</b>: một quá trình chỉ có thể xảy ra nếu <i>S</i><sub>gen</sub> > 0; nó thuận nghịch nếu <i>S</i><sub>gen</sub> = 0; và không thể xảy ra nếu <i>S</i><sub>gen</sub> &lt; 0.</p>
      <p><b>Ví dụ.</b> Hai khối: ${X.Q} kJ từ ${X.TH} K đến ${X.TL} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>Dương, nên nhiệt chảy theo chiều này. Chạy ngược lại, ${X.Q} kJ từ lạnh sang nóng, thì <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K: bị cấm, đó lại là phát biểu của Clausius. Hai nhiệt độ càng gần nhau thì entropy sinh ra càng ít; nếu hoàn toàn không có chênh lệch nhiệt độ thì sự truyền sẽ thuận nghịch, và chậm vô hạn.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "Entropy sinh ra",
  },
  {
    kicker: '6.3', title: "Giản đồ T–s", sub: "diện tích là nhiệt",
    body: `
      <p class="lede">Với một quá trình thuận nghịch bên trong, δ<i>Q</i> = <i>T</i> d<i>S</i>, nên</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>đó là <b>diện tích dưới quá trình trên giản đồ T–s</b>, với <i>T</i> tính bằng kelvin đo từ không. Giản đồ P–v biểu diễn công bằng một diện tích; giản đồ T–s biểu diễn nhiệt.</p>
      <p>Hai quá trình đặc biệt đơn giản trên đó:</p>
      <ul><li>quá trình <b>đẳng nhiệt</b> là một đường nằm ngang, và nhiệt của nó là <i>T</i>Δ<i>s</i>;</li><li>quá trình đoạn nhiệt thuận nghịch không mang nhiệt và không sinh entropy, nên <i>s</i> giữ cố định: nó là quá trình <b>đẳng entropy</b>, một đường thẳng đứng.</li></ul>
      <p>Vì vậy chu trình Carnot, hai đường đẳng nhiệt và hai đường đoạn nhiệt thuận nghịch, là một hình chữ nhật. Diện tích dưới cạnh trên là <i>q</i><sub>H</sub>, diện tích dưới cạnh dưới là <i>q</i><sub>L</sub>, và bản thân hình chữ nhật là công thực.</p>
      <p><b>Ví dụ.</b> Chu trình Carnot của chương 5, không khí giữa ${M.CT.TH} K và ${M.CT.TL} K với thể tích tăng gấp đôi trên mỗi đường đẳng nhiệt: Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>và η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%: hiệu suất Carnot, đọc thẳng từ hình vẽ.</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "Chu trình Carnot trên T–s",
  },
  {
    kicker: '6.4', title: "Biến thiên entropy của chất khí, chất lỏng và chất rắn", sub: "từ các hệ thức T ds",
    body: `
      <p class="lede">Thay δ<i>Q</i> = <i>T</i> d<i>S</i> và δ<i>W</i> = <i>P</i> d<i>V</i> vào định luật thứ nhất cho một quá trình thuận nghịch, tính trên một đơn vị khối lượng, ta được các <b>phương trình Gibbs</b>, tức các hệ thức <i>T</i> d<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>Chúng chỉ liên hệ các đại lượng trạng thái, nên đúng cho mọi quá trình. Với <b>khí lí tưởng</b>, thay d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> và <i>v</i> = <i>RT</i>/<i>P</i> rồi lấy tích phân với nhiệt dung riêng không đổi:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>Ví dụ.</b> Không khí đi từ ${M.GS.T1} K, ${M.GS.P1} kPa đến ${M.GS.T2} K, ${M.GS.P2} kPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>Hình vẽ đi theo một đường, đun nóng ở áp suất không đổi rồi nén ở nhiệt độ không đổi, nhưng mọi đường giữa cùng hai trạng thái đều cho cùng đáp số.</p>
      <p><b>Chất lỏng hoặc chất rắn</b> gần như không nén được, nên d<i>v</i> ≈ 0 và d<i>u</i> = <i>c</i> d<i>T</i>: Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>). Làm ấm nước từ ${M.LIQ.T1} °C lên ${M.LIQ.T2} °C: Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K). Luôn dùng kelvin.</p>
      <p>Với hơi nước và môi chất lạnh, đọc <i>s</i> từ các bảng, như <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub> bên trong vòm.</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "Cùng trạng thái, cùng Δs",
  },
  {
    kicker: '6.5', title: "Quá trình đẳng entropy", sub: "thuận nghịch và đoạn nhiệt",
    body: `
      <p class="lede">Một quá trình không có truyền nhiệt và không có tính bất thuận nghịch giữ entropy cố định: <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>. Tuabin, máy nén và ống phun cách nhiệt tốt gần đạt được điều đó, nên <b>quá trình đẳng entropy</b> là lí tưởng để đem ra so sánh.</p>
      <p>Với khí lí tưởng có nhiệt dung riêng không đổi, đặt Δ<i>s</i> = 0 trong các hệ thức ở 6.4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>cũng chính là <i>Pv</i><sup><i>k</i></sup> = hằng số như quá trình đa biến của chương 3 với <i>n</i> = <i>k</i>.</p>
      <p><b>Ví dụ.</b> Không khí vào một máy nén ở ${M.IS.P1} kPa và ${M.IS.T1} K rồi ra ở ${M.IS.P2} kPa. Nếu quá trình nén là đẳng entropy,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>Nén làm nhiệt độ tăng ${f(M.IS_T2 - M.IS.T1, 0)} K mà không hề có nhiệt vào: công thực hiện lên chất khí biến thành nội năng. Với máy nén dòng ổn định (bỏ qua biến thiên động năng và thế năng), công là</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Một quá trình nén đẳng nhiệt, được làm mát trong khi nén, sẽ cần ít hơn: giữ ở ${M.IS.T1} K, chất khí vẫn đặc hơn và tốn ít công hơn để đẩy. Đó là lí do máy nén lớn dùng bộ làm mát trung gian.</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "Nén đẳng entropy",
  },
  {
    kicker: '6.6', title: "Hiệu suất đẳng entropy", sub: "một thiết bị thực gần lí tưởng đến mức nào",
    body: `
      <p class="lede">Một máy nén hay tuabin thực là đoạn nhiệt nhưng không thuận nghịch: ma sát và sự trộn lẫn sinh ra entropy, nên trạng thái ra nằm bên phải trạng thái lí tưởng trên giản đồ T–s. <b>Hiệu suất đẳng entropy</b> của nó so sánh nó với một thiết bị đẳng entropy giữa cùng trạng thái vào và áp suất ra:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>Máy nén cần công <i>nhiều hơn</i> lí tưởng; tuabin cho <i>ít hơn</i>; ống phun cho động năng ra ít hơn. Mỗi tỉ số được viết sao cho nhỏ hơn 1.</p>
      <p><b>Ví dụ.</b> Máy nén ở 6.5 có η<sub>C</sub> = ${M.EFF.eta}. Khi đó</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Phần ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg dư ra cuối cùng làm nóng không khí: nó ra nóng hơn lí tưởng ${f(M.EFF_T2 - M.IS_T2, 1)} K. Entropy của nó tăng thêm</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>và vì không có truyền nhiệt, đó hoàn toàn là entropy sinh ra. Đường đi thực được vẽ nét đứt: nó không phải là dãy các trạng thái cân bằng, nên chỉ biết hai đầu của nó.</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "Máy nén lí tưởng và máy nén thực",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `Một khối đủ lớn để khi mất ${X.Q} kJ nhiệt độ của nó vẫn ở ${X.TH} K. Nhiệt rời đi ở ${X.TH} K mang theo entropy Q/T.`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `Một khối ở ${X.TL} K. Cùng lượng nhiệt đó đến ở nhiệt độ thấp hơn mang lại nhiều entropy hơn.`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "Thanh nối giữa chúng dẫn nhiệt qua một chênh lệch nhiệt độ 500 K. Chênh lệch đó chính là tính bất thuận nghịch: entropy sinh ra trong thanh.", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "Nhiệt đã truyền cho đến lúc này.", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "Biến thiên entropy của mỗi khối, Q/T. Khối lạnh nhận nhiều hơn khối nóng mất.", facts: s => [["ΔS nóng", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["ΔS lạnh", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "Entropy sinh ra: tổng biến thiên của hai khối gộp lại, một hệ cô lập. Dương, như định luật thứ hai đòi hỏi.", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "Một nồi hở ở áp suất khí quyển. Khi nước sôi, nhiệt độ của nó giữ ở nhiệt độ bão hòa.", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg nước chuyển từ lỏng sang hơi ở nhiệt độ và áp suất không đổi.", facts: s => [["độ khô x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "Nhiệt được cấp, toàn bộ ở một nhiệt độ: Δs = q/T.", facts: s => [["q cho đến lúc này", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "Vòm bão hòa của nước trên giản đồ T–s. Bên trái là chất lỏng nén, bên phải là hơi quá nhiệt, bên trong là hỗn hợp.", facts: () => [["điểm tới hạn", "647.1 K, s = 4.407"]] },
  boilLine: { text: "Sôi ở 1 atm: một đường nằm ngang qua vòm, từ lỏng bão hòa đến hơi bão hòa.", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "Diện tích dưới đường đi, T nhân Δs, là nhiệt được cấp trong một quá trình thuận nghịch.", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} trên ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "Trạng thái hiện tại, trên đường ở 99.97 °C.", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "Diện tích dưới cạnh dưới: nhiệt thải cho nguồn lạnh.", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "Diện tích bên trong hình chữ nhật: nhiệt vào trừ nhiệt ra, công thực của chu trình.", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "Chu trình Carnot trên T–s: đường đẳng nhiệt nằm ngang, đường đẳng entropy thẳng đứng. Nhiệt chỉ đi qua ở các cạnh ngang.", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "Trạng thái hiện tại, đi theo chiều kim đồng hồ: một chu trình công suất.", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "Một kilôgam không khí, coi là khí lí tưởng với nhiệt dung riêng không đổi.", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "Đầu tiên chất khí được đun nóng ở áp suất không đổi, rồi bị nén trong khi giữ ở nhiệt độ không đổi.", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "đun nóng ở 100 kPa" : "nén ở 500 K"]] },
  isobars: { text: "Các đường áp suất không đổi trên T–s. Ở cùng nhiệt độ, áp suất cao hơn có entropy thấp hơn.", facts: () => [["khoảng cách ở T cố định", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "Đun nóng thêm entropy; nén ở nhiệt độ không đổi (kèm làm mát) lấy bớt đi một phần. Biến thiên thực là như nhau theo mọi đường.", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "Trạng thái hiện tại trên giản đồ T–s.", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "Không khí được nén không truyền nhiệt và không ma sát: entropy của nó giữ cố định trong khi nhiệt độ tăng.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "Một pit-tông không ma sát, được dịch chuyển chậm.", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "Lớp cách nhiệt: không có nhiệt đi qua, nên quá trình là đoạn nhiệt.", facts: () => [['Q', '0']] },
  isentrope: { text: "Nhiệt độ theo áp suất khi nén đẳng entropy không khí: T tăng như P^0.286.", facts: () => [["T₂ ở 800 kPa", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "Cùng mức tăng áp suất đó ở nhiệt độ không đổi, cần làm mát trong khi nén.", facts: () => [['T', "300 K"]] },
  inow: { text: "Trạng thái hiện tại.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "Áp suất vào và ra. Cả hai máy nén đều bắt đầu ở trạng thái 1 và kết thúc trên đường đẳng áp 800 kPa.", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "Máy nén đẳng entropy: đi thẳng lên trên giản đồ T–s.", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "Máy nén thực, với η_C = 0.85: nó kết thúc nóng hơn và có entropy lớn hơn. Vẽ nét đứt, vì các trạng thái giữa hai đầu không phải trạng thái cân bằng.", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "Công trên mỗi kilôgam: lí tưởng và thực. Tỉ số của chúng là hiệu suất đẳng entropy.", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
