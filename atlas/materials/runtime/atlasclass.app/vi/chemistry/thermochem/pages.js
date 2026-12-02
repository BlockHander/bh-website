// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 1) => (x > 0 ? '+' : '') + f(x, n);                              // with its sign either way
const S = M.SALTS, CAL = M.CAL, EQ = M.EQ, D = M.DHF;
const H2O = "H<sub>2</sub>O", CO2 = "CO<sub>2</sub>", CH4 = "CH<sub>4</sub>", O2 = "O<sub>2</sub>", H2 = "H<sub>2</sub>";
const kJr = "kJ/mol<sub>pư</sub>";

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nhiệt hóa học", sub: "nhiệt của phản ứng",
    body: `
      <p class="lede">Mọi phản ứng hóa học và mọi sự chuyển trạng thái đều chuyển năng lượng giữa các chất biến đổi và mọi thứ xung quanh. Nhiệt hóa học đo năng lượng đó dưới dạng nhiệt.</p>
      <p>Trong cốc, một acid và một base phản ứng với nhau. Năng lượng phản ứng tỏa ra đi vào nước, và nhiệt kế tăng ${f(M.CAL_DT)} °C. Từ độ tăng này, khối lượng nước và lượng nhiệt nước cần cho mỗi độ, ta tính được nhiệt của phản ứng.</p>
      <p>Chương này theo dõi năng lượng dưới dạng nhiệt: nhiệt truyền theo chiều nào, được đo ra sao, điều gì xảy ra khi nóng chảy và sôi, và nhiệt của phản ứng được suy ra từ liên kết, từ bảng enthalpy tạo thành và từ việc cộng các phản ứng lại với nhau.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "Một phản ứng làm nước nóng lên",
  },
  {
    kicker: '6.1', title: "Quá trình thu nhiệt và tỏa nhiệt", sub: "nhiệt truyền theo chiều nào",
    body: `
      <p class="lede"><b>Hệ</b> là các chất đang được nghiên cứu: chẳng hạn muối và nước hòa tan nó. <b>Môi trường xung quanh</b> là mọi thứ còn lại. Năng lượng hệ nhận được là năng lượng môi trường mất đi, và ngược lại.</p>
      <p>Một quá trình là <b>thu nhiệt</b> khi hệ hấp thụ nhiệt từ môi trường, và <b>tỏa nhiệt</b> khi hệ tỏa nhiệt ra môi trường. Nhiệt kế đo môi trường: nó giảm trong quá trình thu nhiệt và tăng trong quá trình tỏa nhiệt.</p>
      <p>Phá vỡ liên kết hoặc kéo các hạt ra xa nhau chống lại lực hút luôn cần năng lượng. Hình thành liên kết hoặc lực hút luôn giải phóng năng lượng. Một quá trình là tỏa nhiệt khi năng lượng giải phóng do hình thành lớn hơn năng lượng tiêu tốn do phá vỡ.</p>
      <p>Điều này áp dụng cho cả biến đổi vật lí lẫn phản ứng. Nóng chảy và sôi là thu nhiệt; đông đặc và ngưng tụ là tỏa nhiệt. Sự hòa tan có thể theo cả hai chiều: NH<sub>4</sub>NO<sub>3</sub> hấp thụ ${f(S.cold.dH)} kJ trên mỗi mol hòa tan, còn CaCl<sub>2</sub> tỏa ra ${f(-S.hot.dH)} kJ trên mỗi mol.</p>
      <p><b>Ví dụ.</b> ${f(M.PACK.salt)} g ${S.cold.html} (${S.cold.M} g/mol) hòa tan trong ${f(M.PACK.water)} g nước ở ${f(M.PACK.T0)} °C. Nó hấp thụ nhiệt (<i>q</i> > 0), lấy từ ${f(M.PACK.salt + M.PACK.water)} g dung dịch, nên ΔT của dung dịch âm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>Túi chườm lạnh giảm xuống ${f(M.PACK.T0 + M.packDT('cold'))} °C. Cùng khối lượng ${S.hot.html} làm nước nóng thêm ${f(M.packDT('hot'))} °C, lên ${f(M.PACK.T0 + M.packDT('hot'))} °C.</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "Nhiệt vào, nhiệt ra",
  },
  {
    kicker: '6.2', title: "Giản đồ năng lượng", sub: "chất phản ứng, sản phẩm và quãng leo giữa chúng",
    body: `
      <p class="lede">Giản đồ năng lượng vẽ enthalpy <i>H</i> của hệ phản ứng theo tiến trình của phản ứng. Chất phản ứng ở bên trái, sản phẩm ở bên phải.</p>
      <p>Hiệu độ cao giữa chúng là <b>enthalpy của phản ứng</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>Trong phản ứng tỏa nhiệt, sản phẩm nằm thấp hơn, nên Δ<i>H</i> < 0; phần năng lượng thiếu đi đã thoát ra dưới dạng nhiệt. Đốt cháy methane, ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l), có Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}.</p>
      <p>Trong phản ứng thu nhiệt, sản phẩm nằm cao hơn, nên Δ<i>H</i> > 0. N<sub>2</sub> + ${O2} → 2 NO có Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}.</p>
      <p>Giữa hai mức là một rào năng lượng. Chiều cao của nó so với chất phản ứng là <b>năng lượng hoạt hóa</b>, <i>E</i><sub>a</sub>: năng lượng các hạt va chạm cần để sắp xếp lại. Nó quyết định phản ứng xảy ra nhanh đến đâu, chứ không quyết định phản ứng tỏa bao nhiêu nhiệt. Δ<i>H</i> chỉ phụ thuộc vào trạng thái đầu và trạng thái cuối của hệ.</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "Tỏa nhiệt và thu nhiệt",
  },
  {
    kicker: '6.3', title: "Truyền nhiệt và cân bằng nhiệt", sub: "từ nóng sang lạnh, cho đến khi nhiệt độ bằng nhau",
    body: `
      <p class="lede">Nhiệt độ đo động năng trung bình của các hạt trong một chất. Khi vật nóng chạm vào vật lạnh, các hạt của chúng va chạm ở ranh giới, và trung bình các hạt nhanh hơn truyền năng lượng cho các hạt chậm hơn.</p>
      <p>Sự truyền năng lượng do chênh lệch nhiệt độ đó là <b>nhiệt</b>. Nhiệt luôn truyền từ nhiệt độ cao sang nhiệt độ thấp, và dừng lại khi hai vật có cùng nhiệt độ: <b>cân bằng nhiệt</b>.</p>
      <p>Nếu không có nhiệt thất thoát, mỗi joule vật nóng mất đi thì vật lạnh nhận được:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>Ví dụ.</b> ${f(EQ.mCu)} g đồng (<i>c</i> = ${M.C_CU} J/g °C) ở ${f(EQ.TCu)} °C được thả vào ${f(EQ.mW)} g nước ở ${f(EQ.TW)} °C. Cho nhiệt tỏa ra bằng nhiệt thu vào và giải tìm nhiệt độ cuối:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>Đồng giảm ${f(EQ.TCu - M.T_FINAL)} °C; nước chỉ tăng ${f(M.T_FINAL - EQ.TW)} °C. Cả hai cùng trao đổi ${(M.Q_EQ / 1000).toFixed(2)} kJ nhiệt, nhưng nước cần nhiều năng lượng hơn hẳn cho mỗi độ.</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Đồng và nước đạt cùng một nhiệt độ",
  },
  {
    kicker: '6.4', title: "Nhiệt dung và nhiệt lượng kế", sub: "q = mcΔT",
    body: `
      <p class="lede">Nhiệt cần để làm nóng một mẫu tỉ lệ với khối lượng và độ tăng nhiệt độ của nó:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> là <b>nhiệt dung riêng</b>, nhiệt cần để làm nóng 1 g thêm 1 °C. <b>Nhiệt dung</b> <i>C</i> = <i>mc</i> là nhiệt cần để làm nóng cả vật thêm 1 °C. <i>q</i> dương nghĩa là mẫu đã nhận nhiệt.</p>
      <table class="data">
        <tr><th>chất</th><td>nước</td><td>nhôm</td><td>sắt</td><td>đồng</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p><b>Nhiệt lượng kế</b> thực hiện một quá trình trong một khối lượng nước đã biết và đo nhiệt độ của nước thay đổi bao nhiêu. Trong nhiệt lượng kế cốc cà phê, cốc giữ nhiệt lại, nên nhiệt phản ứng tỏa ra chính là nhiệt dung dịch nhận được: <i>q</i><sub>pư</sub> = −<i>q</i><sub>dd</sub>.</p>
      <p><b>Ví dụ.</b> ${f(CAL.V)} mL HCl ${CAL.M.toFixed(2)} M và ${f(CAL.V)} mL NaOH ${CAL.M.toFixed(2)} M, cùng ở ${f(CAL.Ti)} °C, được trộn lại. Nhiệt độ tăng lên ${f(CAL.Tf)} °C. Coi dung dịch như ${f(M.CAL_MASS)} g nước:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Dấu âm vì phản ứng đã tỏa ra nhiệt mà nước nhận được. Nhiệt mất qua cốc hoặc ra không khí làm Δ<i>T</i> đo được quá nhỏ, và do đó độ lớn của Δ<i>H</i> cũng quá nhỏ.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "Nhiệt lượng kế cốc cà phê",
  },
  {
    kicker: '6.5', title: "Năng lượng của chuyển pha", sub: "các đoạn nằm ngang trên đường cong nung nóng",
    body: `
      <p class="lede">Cấp nhiệt đều đặn cho ${f(M.HEAT.m)} g nước đá từ ${f(M.HEAT.T0)} °C đến khi thành hơi nước ở ${f(M.HEAT.T1)} °C. Nhiệt độ tăng, dừng lại khi nước đá nóng chảy, lại tăng, rồi dừng lại lần nữa khi nước sôi.</p>
      <p>Ở các đoạn dốc, nhiệt làm các hạt chuyển động nhanh hơn: <i>q</i> = <i>mc</i>Δ<i>T</i>, mỗi pha có <i>c</i> riêng. Ở các đoạn nằm ngang, nhiệt được dùng để kéo các hạt rời nhau ra, chống lại lực hút giữa chúng, chứ không làm tăng động năng, nên nhiệt độ giữ nguyên. Khi đó <i>q</i> = <i>n</i>Δ<i>H</i>, với <b>enthalpy nóng chảy</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol và <b>enthalpy hóa hơi</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol.</p>
      <table class="data">
        <tr><th>bước</th><th>cách tính</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>nước đá</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>nước</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>hơi nước</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>tổng</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>Ở đây <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol. Quá trình sôi cần nhiều nhiệt nhất, vượt xa các bước khác: nóng chảy chỉ làm lỏng lực hút, còn sôi tách hẳn các phân tử ra khỏi nhau.</p>
      <p>Chạy ngược lại, mỗi bước đều tỏa ra cùng lượng nhiệt: ngưng tụ và đông đặc là các quá trình tỏa nhiệt, với Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub> và −Δ<i>H</i><sub>fus</sub>.</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "Đường cong nung nóng của nước",
  },
  {
    kicker: '6.6', title: "Enthalpy của phản ứng", sub: "ΔH gắn với phương trình như đã viết",
    body: `
      <p class="lede">Ở áp suất không đổi, nhiệt mà một phản ứng hấp thụ hoặc tỏa ra là <b>biến thiên enthalpy</b> của nó, Δ<i>H</i>. Giá trị này được tính theo mol phản ứng: một lần xảy ra đúng theo phương trình cân bằng như đã viết, với các hệ số tính theo mol.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>Tức là tỏa ra ${f(-M.DH_H2)} kJ cho mỗi 2 mol ${H2} và 1 mol ${O2} đã dùng, hay tạo ra 2 mol nước. Đổi phương trình thì Δ<i>H</i> đổi theo:</p>
      <table class="data">
        <tr><th>phương trình</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>Chia đôi các hệ số thì Δ<i>H</i> cũng giảm một nửa; đảo chiều phản ứng thì Δ<i>H</i> đổi dấu.</p>
      <p><b>Ví dụ.</b> Đốt cháy ${f(M.BURN.g)} g ${H2} tỏa ra bao nhiêu nhiệt?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Khoảng ${f(-M.BURN_Q, 0)} kJ thoát ra dưới dạng nhiệt. Trong hình, mỗi sự kiện là một mol phản ứng, và mỗi sự kiện thêm ${f(-M.DH_H2)} kJ vào lượng nhiệt tỏa ra.</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "Mỗi mol phản ứng, cùng một lượng nhiệt",
  },
  {
    kicker: '6.7', title: "Enthalpy liên kết", sub: "cần năng lượng để phá vỡ, tỏa năng lượng khi tạo thành",
    body: `
      <p class="lede">Có thể hình dung một phản ứng gồm hai giai đoạn: phá vỡ mọi liên kết trong chất phản ứng, rồi tạo mọi liên kết trong sản phẩm. Phá vỡ liên kết cần năng lượng; tạo liên kết thì giải phóng năng lượng.</p>
      <p><b>Enthalpy liên kết</b> là năng lượng để phá vỡ một mol liên kết ở pha khí. Các bảng ghi giá trị trung bình trên nhiều phân tử:</p>
      <table class="data">
        <tr><th>liên kết</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>Ví dụ.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g). Vẽ công thức cấu tạo rồi đếm liên kết: 4 liên kết C–H và 2 liên kết O=O bị phá vỡ; 2 liên kết C=O và 4 liên kết O–H được tạo thành. Tính theo kJ trên mỗi mol phản ứng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>Các liên kết tạo thành bền hơn các liên kết bị phá vỡ, nên phản ứng tỏa nhiệt. Giá trị đo được là ${f(M.DH_COMB_G)} kJ: ước tính khá gần nhưng không chính xác, vì mỗi giá trị trong bảng là một giá trị trung bình chứ không phải liên kết trong chính phân tử này.</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "Liên kết bị phá vỡ, liên kết được tạo thành",
  },
  {
    kicker: '6.8', title: "Enthalpy tạo thành", sub: "mọi hợp chất được đo từ các nguyên tố tạo nên nó",
    body: `
      <p class="lede"><b>Enthalpy tạo thành chuẩn</b>, Δ<i>H</i>°<sub>f</sub>, là biến thiên enthalpy khi một mol hợp chất được tạo thành từ các nguyên tố ở trạng thái chuẩn của chúng (1 atm, thường ở 25 °C).</p>
      <p>Với một nguyên tố ở trạng thái chuẩn, như ${O2}(g), ${H2}(g) hoặc C(s, graphite), Δ<i>H</i>°<sub>f</sub> = 0. Sự tạo thành được định nghĩa từ các nguyên tố, nên các nguyên tố là mốc không.</p>
      <table class="data">
        <tr><th>chất</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>Về mặt lí thuyết, mọi phản ứng đều có thể được thực hiện bằng cách phân tách chất phản ứng thành các nguyên tố rồi tạo ra sản phẩm. Khi đó ta có</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>Ví dụ.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>Nhân mỗi Δ<i>H</i>°<sub>f</sub> với hệ số của nó, và chú ý trạng thái: nếu nước ở thể khí thì được ${f(M.DH_COMB_G)} kJ.</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "Đi qua các nguyên tố",
  },
  {
    kicker: '6.9', title: "Định luật Hess", sub: "cộng các bước, cộng ΔH của chúng",
    body: `
      <p class="lede">Enthalpy là một <b>hàm trạng thái</b>: Δ<i>H</i> chỉ phụ thuộc vào điểm bắt đầu và điểm kết thúc của quá trình, không phụ thuộc vào đường đi. Vì vậy nếu một phản ứng là tổng của nhiều bước, Δ<i>H</i> của nó là tổng của các bước. Đó là <b>định luật Hess</b>.</p>
      <p>Carbon có thể cháy thẳng thành ${CO2}, hoặc trước hết thành CO rồi mới thành ${CO2}:</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>Để các phương trình cho trước cộng lại thành phương trình đích: <b>đảo</b> một phương trình và đổi dấu Δ<i>H</i> của nó; <b>nhân</b> một phương trình với một hệ số và nhân Δ<i>H</i> của nó với cùng hệ số đó; rồi cộng lại, triệt tiêu những gì xuất hiện ở cả hai vế.</p>
      <p><b>Ví dụ.</b> Tìm Δ<i>H</i> cho 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) từ ba phản ứng cháy:</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>giữ nguyên</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>đảo</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>${CO2}, nước và ⁵⁄₂ ${O2} triệt tiêu, để lại phương trình đích. Đáp số dương: acetylene nằm cao hơn các nguyên tố của nó ${f(M.ACET_DH)} kJ.</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "Hai con đường, một ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g NH₄NO₃ tan trong ${M.PACK.water.toFixed(1)} g nước. Quá trình tan hấp thụ nhiệt nên nước xung quanh lạnh đi: quá trình thu nhiệt.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH của sự hòa tan", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g CaCl₂ tan trong ${M.PACK.water.toFixed(1)} g nước. Các ion của nó hút nước rất mạnh; việc tạo ra những lực hút này giải phóng nhiều năng lượng hơn lượng cần để phá vỡ tinh thể, nên nước ấm lên: quá trình tỏa nhiệt.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH của sự hòa tan", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "Nhiệt truyền từ môi trường xung quanh vào hệ. Nhiệt chỉ truyền trong lúc muối đang tan.", facts: s => [["nhiệt đã hấp thụ đến nay", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "Nhiệt truyền từ hệ ra môi trường xung quanh. Nhiệt kế đo môi trường xung quanh, nên số chỉ tăng lên.", facts: s => [["nhiệt đã tỏa ra đến nay", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "Methane cháy. Sản phẩm nằm thấp hơn chất phản ứng; phần chênh lệch thoát ra dưới dạng nhiệt.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol phản ứng`]] },
  endoDiag: { text: "Nitrogen và oxygen tạo thành NO, như trong động cơ nóng. Sản phẩm nằm cao hơn chất phản ứng; phần chênh lệch đã được hấp thụ dưới dạng nhiệt.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol phản ứng`]] },
  dHexo: { text: "ΔH = H(sản phẩm) − H(chất phản ứng). Mũi tên hướng xuống: âm, tỏa nhiệt.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol phản ứng`]] },
  dHendo: { text: "ΔH = H(sản phẩm) − H(chất phản ứng). Mũi tên hướng lên: dương, thu nhiệt.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol phản ứng`]] },
  eaExo: { text: "Năng lượng hoạt hóa: rào năng lượng cao hơn chất phản ứng bao nhiêu. Nó quyết định tốc độ phản ứng, không quyết định ΔH.", facts: () => [] },
  eaEndo: { text: "Năng lượng hoạt hóa của phản ứng thu nhiệt ít nhất bằng ΔH của nó, vì rào năng lượng nằm cao hơn sản phẩm.", facts: () => [] },
  tgraph: { text: "Cả hai nhiệt độ theo thời gian. Chúng tiến đến cùng một nhiệt độ cuối rồi giữ nguyên ở đó: cân bằng nhiệt.", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g đồng, c = ${M.C_CU} J/g °C. Nhiệt dung của nó chỉ là ${M.CCU.toFixed(1)} J/°C, nên nhiệt độ thay đổi dễ dàng.`, facts: s => [['temperature', T1(M.tCu(s.c))], ["nhiệt dung mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g nước, c = ${M.C_WATER} J/g °C: nhiệt dung ${M.CW.toFixed(0)} J/°C, gấp hơn hai mươi lần của đồng.`, facts: s => [['temperature', T1(M.tW(s.c))], ["nhiệt dung mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "Nhiệt: năng lượng truyền từ các hạt chuyển động nhanh hơn của vật nóng sang các hạt chuyển động chậm hơn của vật lạnh, qua các va chạm ở ranh giới. Sự truyền nhiệt chậm dần khi hai nhiệt độ gần nhau và dừng lại khi chúng bằng nhau.", facts: s => [["nhiệt đã truyền đến nay", `${M.eqQ(s.c).toFixed(0)} J`], ["tổng cộng", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "Hai cốc xốp lồng vào nhau và một nắp đậy. Xốp dẫn nhiệt kém, nên gần như toàn bộ nhiệt của phản ứng ở lại trong dung dịch. Nhiệt dung của chính chiếc cốc được coi là không đáng kể.", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g dung dịch, coi như có nhiệt dung riêng của nước. H₃O⁺ (đỏ) và OH⁻ (xanh) gặp nhau và tạo thành nước, giải phóng nhiệt vào đó.`, facts: s => [['temperature', T1(M.calT(s.c))], ["nhiệt đã nhận đến nay", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "Nhiệt kế đo dung dịch, tức môi trường xung quanh của phản ứng. Nhiệt độ tăng nghĩa là phản ứng tỏa nhiệt.", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `Nhiệt độ giữ nguyên ở ${CAL.Ti.toFixed(1)} °C cho đến khi trộn hai dung dịch, rồi tăng nhanh đến ${CAL.Tf.toFixed(1)} °C.`, facts: s => [["T hiện tại", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "Nhiệt độ theo nhiệt lượng cấp vào. Đoạn dốc khi một pha đang nóng lên; đoạn nằm ngang ở 0 °C và 100 °C khi pha thay đổi.", facts: s => { const q = M.heatQ(s.c); return [["nhiệt đã thêm vào", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "Các phân tử nước: cố định trong mạng tinh thể dao động, rồi trượt qua nhau, rồi bay tự do. Nhiệt ở các đoạn nằm ngang được dùng để tách chúng ra.", facts: s => { const q = M.heatQ(s.c); return [["lỏng hoặc khí", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "Hai H₂ và một O₂ trở thành hai H₂O: một lần xảy ra đúng theo phương trình đã viết. Mỗi lần bùng lên là nhiệt được tỏa ra.", facts: s => [["mol phản ứng", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `Nhiệt tỏa ra: ${f(-M.DH_H2)} kJ trên mỗi mol phản ứng, nên nó tăng theo các bước bằng nhau.`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol phản ứng`]] },
  atoms: { text: "Methane và hai phân tử oxygen tách ra thành các nguyên tử, rồi các nguyên tử này kết hợp thành carbon dioxide và hai phân tử nước.", facts: s => { const b = M.bondStep(s.c); return [["liên kết bị phá vỡ", `${Math.min(Math.floor(b), 6)} trên 6`], ["liên kết được hình thành", `${Math.max(Math.floor(b) - 6, 0)} trên 6`]]; } },
  ladder: { text: "Enthalpy từng bước: tăng thêm đúng bằng mỗi enthalpy liên kết khi một liên kết bị phá vỡ, giảm đi đúng bằng mỗi enthalpy liên kết khi một liên kết được tạo thành.", facts: s => [["H hiện tại", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["đỉnh (các nguyên tử tự do)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "Điểm kết thúc của chuỗi bước: liên kết bị phá vỡ trừ liên kết được tạo thành.", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "Carbon, hydrogen và oxygen ở trạng thái chuẩn. Enthalpy tạo thành của chúng bằng không theo định nghĩa: đây là mức gốc để đo mọi ΔH°f.", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "Một mol CH₄ và hai mol O₂.", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "Một mol CO₂ và hai mol H₂O lỏng.", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "Lên: phân tách CH₄ thành các nguyên tố, ngược với quá trình tạo thành của nó. Xuống: tạo thành CO₂ và hai H₂O từ các nguyên tố.", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "Phản ứng đi thẳng từ chất phản ứng đến sản phẩm; ΔH bằng với ΔH khi đi qua các nguyên tố.", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "Than chì và oxi: các đơn chất, H = 0.", facts: () => [] },
  hessMid: { text: "Carbon monoxide và oxygen còn lại chưa phản ứng. Không phải con đường nào cũng phải đi qua đây.", facts: () => [["ΔH°f của CO", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "Cacbon đioxit.", facts: () => [["ΔH°f của CO₂", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "Cacbon cháy trực tiếp thành CO₂.", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "Carbon thành CO, rồi CO thành CO₂. Hai bước cộng lại bằng một bước: cùng trạng thái đầu, cùng trạng thái cuối, cùng ΔH.", facts: () => [["bước 1", `${f(M.HESS.co)} kJ`], ["bước 2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
