// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Thể tích kiểm soát ", sub: "khối lượng và năng lượng qua các thiết bị",
    body: `
      <p class="lede">Hầu hết các thiết bị kỹ thuật đều có chất lưu chảy qua: tuabin, máy nén, bơm, ống phun, van, bộ trao đổi nhiệt. Theo dõi một khối chất lưu cố định đi qua chúng thì khá rắc rối. Thay vào đó, hãy vẽ một <b>thể tích kiểm soát</b> quanh thiết bị và đếm những gì đi qua bề mặt của nó.</p>
      <p>Hơi nước vào tuabin ở ${T.P1 / 1000} MPa và ${T.T1} °C, ${T.m} kilôgam mỗi giây. Nó giãn nở qua các hàng cánh, đẩy chúng quay, rồi ra ở ${T.P2} kPa dưới dạng hỗn hợp ẩm. Mỗi kilôgam mang vào ${f(M.H1, 1)} kJ entanpi và mang ra ${f(M.H2, 1)} kJ; phần chênh lệch ${f(M.W_T, 1)} kJ rời đi qua trục dưới dạng công. Với ${T.m} kg/s, đó là ${f(M.POWER, 2)} MW.</p>
      <p>Chương này mở rộng hai định luật bảo toàn, khối lượng và năng lượng, cho các hệ hở. Nhờ đó, mỗi thiết bị thông dụng chỉ còn là một, hai dòng đại số và một bảng thuộc tính.</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "Một tuabin hơi nước",
  },
  {
    kicker: '4.1', title: "Bảo toàn khối lượng ", sub: "lượng chảy vào bằng lượng chảy ra",
    body: `
      <p class="lede">Khối lượng không tự sinh ra hay mất đi, nên với một thể tích kiểm soát, khối lượng bên trong chỉ thay đổi do lượng chảy vào và chảy ra:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p><b>Lưu lượng khối lượng</b> qua một tiết diện có diện tích <i>A</i>, nơi chất lưu chuyển động với tốc độ trung bình <i>V</i> và khối lượng riêng ρ, là</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>và <b>lưu lượng thể tích</b> là <i>V̇</i> = <i>VA</i>. Hầu hết các thiết bị chạy ở <b>dòng ổn định</b>: bên trong không có gì thay đổi theo thời gian, nên Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub>. Với một cửa vào và một cửa ra, ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>.</p>
      <p><b>Ví dụ.</b> Nước (ρ = ${M.RHO_W} kg/m³) chảy với tốc độ ${f(M.PIPE.V1, 1)} m/s trong một ống có đường kính ${M.PIPE.d1 * 100} cm, sau đó thu hẹp còn ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Đường kính giảm một nửa thì diện tích giảm còn một phần tư, nên nước chuyển động nhanh gấp bốn lần. Chất lỏng gần như không nén được, nên lưu lượng thể tích cũng bảo toàn; với chất khí, có khối lượng riêng thay đổi, chỉ lưu lượng khối lượng là bảo toàn.</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "Khối lượng bằng nhau, dòng chảy nhanh hơn",
  },
  {
    kicker: '4.2', title: "Công dòng chảy và phương trình năng lượng dòng ổn định", sub: "vì sao entanpi xuất hiện",
    body: `
      <p class="lede">Chất lưu không tự đi vào thể tích kiểm soát: phần chất lưu phía sau đẩy nó vào. Lực đẩy đó là công, gọi là <b>công dòng chảy</b>. Một phần tử thể tích <i>V</i> ở áp suất <i>P</i> bị đẩy đi một quãng <i>L</i> bởi lực <i>PA</i>, nên công là <i>PAL</i> = <i>PV</i>, hay tính trên một đơn vị khối lượng</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>Vì vậy mỗi kilôgam đi qua bề mặt mang theo nội năng <i>u</i> cộng <i>Pv</i>, cả hai gộp lại là <b>entanpi</b> <i>h</i> = <i>u</i> + <i>Pv</i>, cộng với động năng và thế năng của nó. Với không khí ở ${M.FW.T} K, <i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg. Entanpi là đại lượng tự nhiên cho mọi thứ chảy; đó là lí do các bảng đều liệt kê nó.</p>
      <p>Với điều đó, bảo toàn năng lượng cho một thiết bị dòng ổn định có một cửa vào và một cửa ra là</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> là tốc độ nhiệt đi vào thiết bị và <i>Ẇ</i> là công suất nó sinh ra (trục hoặc điện). Tính trên một đơn vị khối lượng, <i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe. Chú ý đơn vị: <i>V</i>²/2 tính bằng m²/s² là J/kg, nên chia cho 1000 trước khi cộng với <i>h</i> tính bằng kJ/kg.</p>
      <p>Với thiết bị có nhiều dòng, hãy lấy tổng <i>ṁθ</i> trên mọi cửa ra trừ đi mọi cửa vào, trong đó θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>.</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "Công dòng chảy",
  },
  {
    kicker: '4.3', title: "Ống phun và ống khuếch tán", sub: "đổi entanpi lấy tốc độ",
    body: `
      <p class="lede"><b>Ống phun</b> làm chất lưu tăng tốc bằng cách đánh đổi áp suất và entanpi của nó; <b>ống khuếch tán</b> làm nó chậm lại và tăng áp suất. Tên lửa, động cơ phản lực, vòi tưới vườn và các tầng tuabin đều dùng chúng.</p>
      <p>Không có trục, nên <i>Ẇ</i> = 0. Chất lưu đi qua quá nhanh để trao đổi nhiều nhiệt, nên <i>Q̇</i> ≈ 0, và Δpe ≈ 0. Động năng chính là mấu chốt, nên ta giữ lại:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>Ví dụ.</b> Không khí vào một ống phun đoạn nhiệt ở ${M.NOZ.T1} K và ${M.NOZ.V1} m/s rồi ra với tốc độ ${M.NOZ.V2} m/s. Với Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>, <i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Không khí nguội đi ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K: entanpi của nó giảm đúng bằng ${f(M.NOZ_DKE, 1)} kJ/kg động năng thu được. (Lưu ý ${A.cp * 1000} tính bằng J/(kg·K), để khớp với m²/s².)</p>
      <p>Ống phun dưới âm thì hội tụ, như ở đây. Trên tốc độ âm thanh, quy tắc đảo ngược, và ống phun siêu âm phải loe ra, đó là lí do ống phun tên lửa có hình chuông sau họng.</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "Không khí qua một ống phun",
  },
  {
    kicker: '4.4', title: "Tuabin và máy nén", sub: "công qua một trục",
    body: `
      <p class="lede"><b>Tuabin</b> lấy công từ chất lưu đang chảy qua các cánh quay của nó: tuabin hơi nước trong nhà máy điện, tuabin khí trong động cơ phản lực, tuabin nước trong đập. <b>Máy nén</b>, <b>bơm</b> và <b>quạt</b> làm điều ngược lại, đưa công trục vào để tăng áp suất của chất lưu.</p>
      <p>Nhiệt truyền thường nhỏ so với công trục, và độ biến thiên động năng và thế năng cũng vậy, nên với một kilôgam</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>Ví dụ: tuabin.</b> Hơi nước vào ở ${T.P1 / 1000} MPa, ${T.T1} °C: bảng hơi quá nhiệt cho <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg. Ra ở ${T.P2} kPa, độ khô ${T.x2}: <i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>Ví dụ: máy nén.</b> Không khí vào ở 100 kPa và ${M.COMP.T1} K rồi ra ở ${M.COMP.T2} K; <i>ṁ</i> = ${M.COMP.m} kg/s. Khi đó <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg và <i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW.</p>
      <p>Các trạng thái ra đó đã tốt như có thể hay chưa là câu hỏi của định luật thứ hai (Chương 6, hiệu suất đẳng entropy).</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "Công từ hơi nước",
  },
  {
    kicker: '4.5', title: "Van tiết lưu", sub: "áp suất giảm ở entanpi không đổi",
    body: `
      <p class="lede"><b>Van tiết lưu</b> là mọi chỗ thắt làm áp suất của chất lưu giảm mạnh: một van đóng một phần, một nút xốp, một ống mao dẫn dài. Nó không sinh công, nó nhỏ và nhanh nên trao đổi ít nhiệt, và độ biến thiên động năng thường nhỏ. Vì vậy</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>Với khí lí tưởng, <i>h</i> không đổi nghĩa là <i>T</i> không đổi. Nhưng với chất lỏng gần trạng thái bão hòa, áp suất giảm làm một phần của nó sôi (nó <b>hóa hơi đột ngột</b>), và năng lượng để sôi lấy từ chính chất lưu, làm nó nguội đi mạnh. Mọi tủ lạnh và máy điều hòa đều dựa vào điều này.</p>
      <p><b>Ví dụ.</b> R-134a rời bình ngưng ở dạng lỏng bão hòa ở ${M.THR.P1} kPa (${f(M.THR_T1, 2)} °C, <i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg) và được tiết lưu xuống ${M.THR.P2} kPa, nơi <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C, <i>h</i><sub>f</sub> = ${M.R120.hf} và <i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>Một phần ba hóa hơi đột ngột, và nhiệt độ giảm ${f(M.THR_T1 - M.THR_T2, 1)} K mà không hề lấy đi chút nhiệt nào. (Các entanpi này dùng trạng thái chuẩn IIR; các bảng xây dựng theo chuẩn khác ghi mọi giá trị lệch đi một hằng số, nên độ khô vẫn cho cùng kết quả.)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "Môi chất lạnh được tiết lưu",
  },
  {
    kicker: '4.6', title: "Buồng trộn và bộ trao đổi nhiệt", sub: "nhiều hơn một dòng",
    body: `
      <p class="lede"><b>Buồng trộn</b> nhập các dòng thành một, như nước nóng và nước lạnh trong van vòi sen. Không có công và (nếu cách nhiệt) không có nhiệt, phương trình năng lượng cho biết entanpi chảy ra bằng entanpi chảy vào:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>Ví dụ.</b> Nước lạnh ở ${M.MIX.Tc} °C chảy vào với ${M.MIX.mc} kg/s. Cần bao nhiêu nước nóng ở ${M.MIX.Th} °C để được dòng ${M.MIX.T3} °C? Với nước lỏng, <i>h</i> ≈ <i>c</i><i>T</i> + hằng số, nên</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>và ra ${f(M.MIX_M3, 2)} kg/s. Nhiệt mà dòng nóng nhả ra đúng bằng nhiệt mà dòng lạnh nhận vào.</p>
      <p><b>Bộ trao đổi nhiệt</b> thực hiện cùng sự trao đổi đó mà không trộn lẫn: các dòng chạy ở hai phía của một vách. Chọn cả bộ trao đổi làm thể tích kiểm soát thì không có nhiệt nào đi qua bề mặt của nó; chọn một chất lưu thì nhiệt qua vách xuất hiện.</p>
      <p><b>Ví dụ.</b> ${M.HX.mo} kg/s dầu (<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K)) được làm nguội từ ${M.HX.To1} °C xuống ${M.HX.To2} °C bởi nước ấm lên từ ${M.HX.Tw1} °C đến ${M.HX.Tw2} °C. Dầu nhả ra <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW, nên nước cần <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s.</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "Hai dòng nhập thành một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "Hơi nước đẩy lên các hàng cánh cong và làm rôto quay. Áp suất và nhiệt độ của nó giảm dần từ tầng này sang tầng khác, nên các cánh dài ra dần về phía cửa ra.", facts: () => [['in', `${T.P1 / 1000} MPa, ${T.T1} °C`], ['out', `${T.P2} kPa, x = ${T.x2}`]] },
  shaft: { text: "Công rời đi qua trục đến máy phát. Dòng ổn định: cùng một công suất mỗi giây.", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `${T.m} kg hơi nước mỗi giây, vào qua ống phía trên và ra qua cửa xả. Dòng ổn định: lượng khối lượng ra bằng lượng vào.`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "Mặt kiểm soát, vẽ quanh tuabin. Khối lượng đi qua nó ở cửa vào và cửa ra; công đi qua nơi trục xuyên qua.", facts: () => [['crossing', "khối lượng, công"]] },
  hbars: { text: "Mỗi kilôgam mang h₁ vào và mang h₂ ra. Không mất nhiệt và tốc độ, độ cao thay đổi ít, phần chênh lệch chính là công trục.", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "Một ống thu hẹp còn một nửa đường kính: diện tích còn một phần tư.", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "Nước chảy ổn định. Giữa các hạt cạnh nhau, khối lượng ở mọi nơi là như nhau; chúng giãn ra xa nhau ở chỗ nước tăng tốc.", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "Hai tiết diện. Mỗi giây cùng một khối lượng đi qua mỗi tiết diện: ρV₁A₁ = ρV₂A₂.", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "Ống dẫn vào thể tích kiểm soát, đầy chất lưu ở áp suất P.", facts: () => [['P', "áp suất của chất lưu ở cửa vào"]] },
  cvbox: { text: "Thiết bị mà chất lưu chảy vào, nằm trong mặt kiểm soát của nó.", facts: () => [['boundary', "cố định trong không gian"]] },
  plug: { text: "Một phần tử chất lưu sắp đi qua mặt kiểm soát. Nó mang theo u, ke và pe, và bị chất lưu phía sau đẩy vào.", facts: () => [["năng lượng nó mang vào", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "Chất lưu phía trước hoạt động như một pit-tông đẩy phần tử vào, với lực PA trên suốt chiều dài của phần tử: công PV.", facts: () => [["công dòng chảy", "Pv trên mỗi kg"], ["không khí ở 300 K", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "Một ống phun đoạn nhiệt: không công, không nhiệt. Entanpi giảm khi động năng tăng.", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "Không khí tăng tốc khi ống phun thu hẹp; các hạt giãn ra xa nhau.", facts: () => [["Δke", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "Tốc độ của không khí dọc theo ống phun.", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "Nhiệt độ của không khí dọc theo ống phun, giảm khi tốc độ tăng: c_pΔT = −Δ(V²/2).", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "Một van đóng một phần. Môi chất lạnh chen qua, mất áp suất mà không sinh công hay trao đổi nhiệt.", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "Lỏng bão hòa đi vào. Sau van, áp suất của nó thấp hơn áp suất bão hòa, nên một phần hóa hơi đột ngột.", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "Nhiệt độ ở mỗi phía. Hơi tạo ra lấy nhiệt hóa hơi từ phần chất lưu còn lại.", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "Một buồng cách nhiệt nơi hai dòng trộn với nhau. Không công, không nhiệt: entanpi vào bằng entanpi ra.", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "Dòng lạnh.", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "Dòng nóng, được tính lượng để hỗn hợp ra ở 40 °C.", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "Dòng đã trộn: tổng của hai lưu lượng, có nhiệt độ nằm giữa nhiệt độ của chúng.", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "Lưu lượng khối lượng của mỗi dòng: dòng ra mang tổng của chúng.", facts: () => [["lạnh + nóng", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
