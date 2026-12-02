// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Cấu trúc nguyên tử và tính chất", sub: "mol, lớp electron, phổ",
    body: `
      <p class="lede">Nguyên tử quá nhỏ để đếm từng cái một. Hóa học đếm chúng bằng cách cân, và giải thích hành vi của chúng dựa vào vị trí của các electron.</p>
      <p>Hình này là <b>mô hình lớp</b> của một nguyên tử. Hạt nhân chứa các proton (đỏ) và các neutron. Các electron nằm trong các lớp xung quanh, được giữ lại nhờ lực hút của hạt nhân. Khi hình thêm lần lượt một proton và một electron, nó đi từ hydrogen, <i>Z</i> = 1, đến calcium, <i>Z</i> = 20.</p>
      <p>Các electron ở lớp ngoài cùng là <b>electron hóa trị</b> (đỏ). Đó là những electron mà nguyên tử mất đi, nhận thêm hoặc dùng chung, nên chúng quyết định tính chất của nguyên tố.</p>
      <p>Chương này đếm nguyên tử bằng mol, đọc các đồng vị từ phổ khối và tính thành phần của hợp chất và hỗn hợp. Sau đó xây dựng nguyên tử từng lớp bằng định luật Coulomb, kiểm tra các lớp bằng phổ quang electron, rồi giải thích các xu hướng tuần hoàn và điện tích của ion.</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Một nguyên tử, được xây dựng từng electron một",
  },
  {
    kicker: '1.1', title: "Đếm nguyên tử bằng cách cân", sub: "mol và khối lượng mol",
    body: `
      <p class="lede">Mỗi đĩa cân nhận cùng một số nguyên tử, carbon bên trái và magnesium bên phải. Đĩa magnesium luôn nặng gấp ${f(A.Mg / A.C)} lần.</p>
      <p>Nguyên tử có khối lượng rất nhỏ, nên được đo bằng <b>đơn vị khối lượng nguyên tử</b> (amu): 1 amu = ${sci(M.AMU_G, 5)} g. Một nguyên tử carbon trung bình có khối lượng ${A.C} amu, và một nguyên tử magnesium trung bình có ${A.Mg} amu.</p>
      <p>Một <b>mol</b> là ${sci(M.NA, 4)} hạt, tức <b>số Avogadro</b> <i>N</i><sub>A</sub>. Số này được chọn sao cho một mol nguyên tử có khối lượng tính bằng gam bằng khối lượng một nguyên tử tính bằng amu. Khối lượng đó là <b>khối lượng mol</b>: ${A.C} g/mol với carbon và ${A.Mg} g/mol với magnesium.</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>Ở đây <i>n</i> là lượng chất tính bằng mol, <i>m</i> là khối lượng, <i>M</i> là khối lượng mol và <i>N</i> là số hạt. Có bao nhiêu nguyên tử trong ${f(M.EX1.g)} g magnesium?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>Khối lượng mol của một hợp chất là tổng khối lượng mol của các nguyên tử trong nó: H<sub>2</sub>O là 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol.</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "Số nguyên tử bằng nhau, khối lượng khác nhau",
  },
  {
    kicker: '1.2', title: "Đồng vị và khối lượng nguyên tử trung bình", sub: "phổ khối lượng của một nguyên tố",
    body: `
      <p class="lede">Các nguyên tử của cùng một nguyên tố có cùng số proton, nhưng không phải lúc nào cũng có cùng số neutron. Các dạng này là <b>đồng vị</b>, và chúng khác nhau về khối lượng.</p>
      <p><b>Phổ khối</b> của một nguyên tố cho một peak ứng với mỗi đồng vị. Vị trí của peak là khối lượng của đồng vị; chiều cao là <b>độ phổ biến tương đối</b> của đồng vị, tức phần trăm số nguyên tử là đồng vị đó. Magnesium có ba đồng vị:</p>
      <table class="data">
        <tr><th>đồng vị</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>khối lượng (amu)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>độ phổ biến (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Khối lượng nguyên tử trung bình</b> trong bảng tuần hoàn là giá trị trung bình trên tất cả các nguyên tử, nên mỗi đồng vị được tính theo độ phổ biến của nó:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>Trong hình, các nguyên tử được đếm từng cái một. Lúc đầu các peak và giá trị trung bình màu đỏ dao động mạnh; khi số đếm tăng, chúng ổn định về phổ thực và về ${M.MG_AVG.toFixed(2)} amu.</p>
      <p>Không có nguyên tử magnesium nào có khối lượng ${M.MG_AVG.toFixed(2)} amu: đó là một giá trị trung bình. Giá trị trung bình gần nhất với đồng vị phổ biến nhất. Chlorine gồm ${M.CL_ISO[0].pct}% <sup>35</sup>Cl và ${M.CL_ISO[1].pct}% <sup>37</sup>Cl, nên giá trị trung bình của nó, ${M.CL_AVG.toFixed(2)} amu, gần 35 hơn nhiều so với 37.</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "Phổ khối lượng của magie",
  },
  {
    kicker: '1.3', title: "Thành phần không đổi", sub: "phần trăm khối lượng và công thức đơn giản nhất",
    body: `
      <p class="lede">Một hợp chất tinh khiết có cùng thành phần trong mọi mẫu: cùng các nguyên tố theo cùng tỉ lệ khối lượng. Đây là <b>định luật thành phần không đổi</b>.</p>
      <p><b>Phần trăm khối lượng</b> của một nguyên tố trong hợp chất là khối lượng nguyên tố đó trong một mol hợp chất chia cho khối lượng mol. Với ethene, C<sub>2</sub>H<sub>4</sub>:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p><b>Công thức đơn giản nhất</b> cho tỉ lệ số nguyên tử nguyên đơn giản nhất. Ethene và cyclopropane, C<sub>3</sub>H<sub>6</sub>, đều chia được thành các đơn vị CH<sub>2</sub>, nên cả hai có cùng công thức đơn giản nhất CH<sub>2</sub> và cùng phần trăm khối lượng, ${M.PCT_C.toFixed(1)}% C và ${pctH.toFixed(1)}% H. Chỉ từ số liệu khối lượng thì tìm được công thức đơn giản nhất, không tìm được công thức phân tử.</p>
      <p>Từ phần trăm khối lượng trở lại công thức: lấy 100 g, nên mỗi phần trăm là số gam; đổi sang mol; chia cho số nhỏ nhất. Một hợp chất gồm ${M.EX3.pct.C}% C, ${M.EX3.pct.H}% H và ${M.EX3.pct.O}% O:</p>
      <table class="data">
        <tr><th></th><th>gam</th><th>mol</th><th>÷ số nhỏ nhất</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Tỉ lệ là 1 : 2 : 1, nên công thức đơn giản nhất là CH<sub>2</sub>O. Glucose, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, có thành phần này.</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "Hai hợp chất, một công thức đơn giản nhất",
  },
  {
    kicker: '1.4', title: "Hỗn hợp thay đổi", sub: "thành phần của hỗn hợp",
    body: `
      <p class="lede"><b>Hỗn hợp</b> gồm hai hay nhiều chất không liên kết hóa học với nhau. Khác với hợp chất tinh khiết, thành phần của hỗn hợp có thể thay đổi từ mẫu này sang mẫu khác.</p>
      <p>Mẫu trong hình là hỗn hợp của sodium chloride và potassium chloride. Mỗi muối tinh khiết có phần trăm khối lượng chlorine cố định riêng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>Khi thành phần hỗn hợp thay đổi, phần trăm chlorine chạy dọc theo một đoạn thẳng giữa hai giá trị đó. Nếu <i>x</i> là phần khối lượng của NaCl:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>Phân tích nguyên tố đi theo chiều ngược lại. Giả sử mẫu có ${f(M.EX4.pctCl, 1)}% Cl theo khối lượng. Khi đó</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>nên mẫu chứa ${f(100 * M.EX4.x, 1)}% NaCl theo khối lượng. Cách lập luận tương tự giúp tìm độ tinh khiết của mẫu: nếu tạp chất không chứa nguyên tố đang đo, tạp chất làm phần trăm khối lượng của nguyên tố đó thấp hơn giá trị của hợp chất tinh khiết.</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "Một hỗn hợp có thành phần thay đổi dần",
  },
  {
    kicker: '1.5', title: "Electron trong các lớp", sub: "Định luật Coulomb và cấu hình electron",
    body: `
      <p class="lede">Nguyên tử gồm một hạt nhân mang điện dương, nhỏ và đặc, với các electron mang điện âm xung quanh. Số hiệu nguyên tử <i>Z</i> là số proton, và trong nguyên tử trung hòa cũng là số electron.</p>
      <p>Điều giữ electron lại là lực hút tĩnh điện giữa nó và hạt nhân. <b>Định luật Coulomb</b> cho biết lực giữa hai điện tích tăng theo độ lớn các điện tích và giảm theo bình phương khoảng cách giữa chúng:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>Vì vậy electron bị giữ chặt hơn, và cần nhiều năng lượng hơn để tách ra, khi hạt nhân có nhiều proton hơn hoặc khi electron ở gần hạt nhân hơn.</p>
      <p>Các electron chiếm các <b>lớp</b> (<i>n</i> = 1, 2, 3, …) ở khoảng cách tăng dần, và mỗi lớp có các <b>phân lớp</b>: s chứa 2 electron, p chứa 6. Electron lấp đầy các phân lớp có năng lượng thấp nhất trước (<b>nguyên lí aufbau</b>), theo thứ tự 1s, 2s, 2p, 3s, 3p, 4s. Giản đồ orbital bên phải vẽ mỗi orbital là một ô chứa tối đa hai electron có spin ngược nhau. Kết quả là <b>cấu hình electron</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>Các lớp trong đã lấp đầy chứa <b>electron lõi</b>. Chúng nằm giữa hạt nhân và các electron hóa trị và <b>chắn</b> các electron hóa trị: một electron 3s của sodium chịu lực hút của 11 proton bị triệt tiêu một phần bởi 10 electron lõi, nên nó bị giữ lỏng lẻo.</p>
      <p>Cấu hình của ion suy ra từ số electron của nó: Na<sup>+</sup> có 10 electron, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>, còn Cl<sup>−</sup> có 18 electron, cùng cấu hình với argon.</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Các lớp và phân lớp được lấp đầy",
  },
  {
    kicker: '1.6', title: "Đo các lớp electron", sub: "phổ quang điện tử",
    body: `
      <p class="lede">Phổ quang điện tử (PES) kiểm chứng trực tiếp mô hình lớp. Các photon năng lượng cao bật electron ra khỏi nguyên tử, và người ta đo năng lượng mà mỗi electron cần để thoát ra.</p>
      <p>Năng lượng đó là <b>năng lượng liên kết</b> của electron. Năng lượng photon đã biết, nên động năng của electron khi bay ra cho ta tính được nó: năng lượng liên kết = năng lượng photon − động năng.</p>
      <p>Các electron trong cùng một phân lớp có cùng năng lượng liên kết, nên mỗi phân lớp tạo một peak. <b>Vị trí</b> của peak là năng lượng liên kết: phân lớp đó được giữ chặt đến mức nào. <b>Chiều cao</b> của peak tỉ lệ với số electron trong phân lớp. Silicon:</p>
      <table class="data">
        <tr><th>phân lớp</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>năng lượng liên kết (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>chiều cao tương đối</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Năng lượng liên kết được vẽ tăng dần về bên trái, và trong hình dùng thang logarit để 178 và 0.79 nằm vừa trên một trục. Năm peak là năm phân lớp, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>; tổng các chiều cao là ${M.SI_ELECTRONS}, đúng bằng số hiệu nguyên tử của silicon.</p>
      <p>Phổ tuân theo định luật Coulomb. Các electron 1s ở gần hạt nhân nhất và không bị chắn, nên peak của chúng nằm xa về bên trái. Cùng một phân lớp có năng lượng liên kết cao hơn ở nguyên tố có nhiều proton hơn: 1s là ${M.PES.Na[0][1]} MJ/mol ở sodium và ${M.PES.Mg[0][1]} MJ/mol ở magnesium.</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "Phổ quang điện tử của silicon",
  },
  {
    kicker: '1.7', title: "Xu hướng tuần hoàn", sub: "kích thước, năng lượng ion hóa và độ âm điện",
    body: `
      <p class="lede">Đi qua một chu kì, nguyên tử nhỏ dần và giữ electron chặt hơn. Đi xuống một nhóm, chúng lớn dần và giữ electron lỏng hơn. Định luật Coulomb và mô hình lớp vỏ giải thích cả hai xu hướng.</p>
      <p><b>Qua một chu kì</b>, mỗi nguyên tố có thêm một proton, nhưng electron mới vào cùng một lớp. Lõi không đổi, nên hiệu ứng chắn hầu như không thay đổi, và các electron hóa trị bị hút mạnh hơn. <b>Xuống một nhóm</b>, mỗi nguyên tố thêm một lớp: các electron hóa trị ở xa hơn và bị nhiều electron lõi chắn hơn.</p>
      <table class="data">
        <tr><th>chu kì 3</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>bán kính (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p><b>Bán kính nguyên tử</b> giảm qua một chu kì và tăng xuống một nhóm. <b>Năng lượng ion hóa thứ nhất</b>, tức năng lượng để tách một electron khỏi nguyên tử ở thể khí, thì ngược lại: thấp nhất ở các kim loại kiềm và cao nhất ở các khí hiếm. Hai chỗ trũng nhỏ, ở boron và oxygen trong chu kì 2 (aluminum và sulfur trong chu kì 3), bắt nguồn từ cấu trúc phân lớp; xu hướng chung là do lực Coulomb.</p>
      <p><b>Độ âm điện</b>, lực hút của nguyên tử đối với các electron trong liên kết mà nó chia sẻ, đi theo năng lượng ion hóa: tăng qua một chu kì và giảm xuống một nhóm, nên fluorine là nguyên tố có độ âm điện lớn nhất. <b>Ái lực electron</b>, biến thiên năng lượng khi nguyên tử nhận một electron, cũng có xu hướng thuận lợi hơn qua một chu kì.</p>
      <p>Ion khác nguyên tử về kích thước: cation nhỏ hơn nguyên tử của nó vì đã mất các electron lớp ngoài, còn anion lớn hơn vì electron thêm vào bị các electron còn lại đẩy.</p>
    `,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "Bán kính nguyên tử và năng lượng ion hóa thứ nhất",
  },
  {
    kicker: '1.8', title: "Electron hóa trị tạo thành ion", sub: "điện tích và công thức của hợp chất ion",
    body: `
      <p class="lede">Sodium có một electron hóa trị còn chlorine có bảy. Khi chúng phản ứng, sodium mất electron, chlorine nhận electron, và hai ion hút nhau.</p>
      <p>Với nguyên tố nhóm A, số electron hóa trị suy ra từ nhóm của nó, và điện tích điển hình của ion suy ra từ đó. Kim loại nhường electron hóa trị; phi kim nhận đủ electron để lấp đầy lớp hóa trị. Dù theo cách nào, ion cũng có cấu hình electron của một khí hiếm.</p>
      <table class="data">
        <tr><th>nhóm</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>electron hóa trị</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>ion</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>Sodium dừng ở +1 vì electron tiếp theo là electron lõi. Năng lượng ion hóa thứ nhất của nó là ${M.IE_NA[0]} kJ/mol, nhưng năng lượng ion hóa thứ hai là ${M.IE_NA[1]} kJ/mol: electron đó nằm ở lớp thứ hai, gần hạt nhân hơn và không còn bị electron 3s đã mất chắn.</p>
      <p>Lực hút giữa các ion lại là lực Coulomb, và hợp chất ion không mang điện tổng, nên công thức của nó cân bằng điện tích: NaCl, MgCl<sub>2</sub>, Na<sub>2</sub>O, Al<sub>2</sub>O<sub>3</sub>. Các nguyên tố cùng nhóm tạo ion cùng điện tích nên tạo hợp chất cùng dạng: Na<sub>2</sub>O và K<sub>2</sub>O, MgCl<sub>2</sub> và CaCl<sub>2</sub>.</p>
      <p>Trong chất rắn, các ion trái dấu bao quanh nhau trong một <b>mạng tinh thể</b>: trong sodium chloride, mỗi ion Na<sup>+</sup> có sáu ion Cl<sup>−</sup> lân cận, và mỗi ion Cl<sup>−</sup> có sáu ion Na<sup>+</sup>.</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "Một electron chuyển đi; hai ion hút nhau",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "Hai chiếc cân. Mỗi đĩa cân lún xuống tỉ lệ với khối lượng của đống trên đĩa, nên đĩa magnesium luôn lún sâu gấp khoảng hai lần.", facts: s => { const n = M.moleN(s.c); return [["mỗi đống", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `Các nguyên tử carbon, khối lượng trung bình ${A.C} amu mỗi nguyên tử. Một mol chúng có khối lượng ${A.C} g. Mỗi quả cầu biểu diễn ${M.MOLE.per} mol.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `Các nguyên tử magnesium, khối lượng trung bình ${A.Mg} amu mỗi nguyên tử, tức ${A.Mg} g mỗi mol. Cùng số nguyên tử với đống carbon, khối lượng gấp ${f(A.Mg / A.C)} lần.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["tỉ lệ khối lượng Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "Một peak cho mỗi đồng vị của magnesium. Khi đếm càng nhiều nguyên tử, chiều cao các peak dần ổn định theo độ phổ biến của các đồng vị.", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} amu)`, t ? `${n[k]} trên ${t} đã đếm` : '—']); } },
  avg: { text: `Đường màu đỏ là khối lượng trung bình của các nguyên tử đã đếm cho đến lúc này; đường mảnh màu xanh lam là khối lượng nguyên tử trung bình, ${M.MG_AVG.toFixed(2)} amu. Giá trị trung bình được tính theo độ phổ biến, nên nó nằm gần ²⁴Mg.`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["số ion đã đếm", `${t}`], ["giá trị trung bình tích lũy", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["nguyên tử khối trung bình", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "Ethene, C₂H₄: hai nguyên tử carbon nối với nhau bằng liên kết đôi, mỗi nguyên tử carbon có hai nguyên tử hydrogen. Nó tách thành hai đơn vị CH₂.", facts: () => [["khối lượng mol", `${f(M.molar(M.ETHENE))} g/mol`], ["công thức đơn giản nhất", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "Cyclopropane, C₃H₆: một vòng ba nguyên tử carbon, mỗi nguyên tử carbon có hai nguyên tử hydrogen. Ba đơn vị CH₂: một phân tử khác nhưng có cùng thành phần với ethene.", facts: () => [["khối lượng mol", `${f(M.molar(M.CYCLO))} g/mol`], ["công thức đơn giản nhất", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  massbar: { text: "Khối lượng của một hợp chất CH₂, chia theo nguyên tố. Mọi mẫu ethene, và mọi mẫu cyclopropane, đều có tỉ lệ này: định luật thành phần không đổi.", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "Hỗn hợp các đơn vị công thức NaCl (Na⁺ màu đỏ) và KCl (K⁺ màu xanh lam), mỗi đơn vị có một Cl⁻. Các số liệu thay đổi dần: hỗn hợp không có thành phần cố định.", facts: s => { const k = M.mixK(s.c); return [["đơn vị công thức NaCl", `${k}`], ["đơn vị công thức KCl", `${M.MIX.units - k}`], ["NaCl theo khối lượng", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Phần trăm Cl theo phần trăm NaCl tính theo khối lượng: một đường thẳng từ KCl tinh khiết (${M.CL_KCL.toFixed(2)} %) đến NaCl tinh khiết (${M.CL_NACL.toFixed(2)} %). Chấm đỏ là mẫu.`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl theo khối lượng", `${F(100 * x, 1)} %`], ["Cl theo khối lượng", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "Các proton (màu đỏ) và neutron, nén trong một hạt nhân có đường kính khoảng 10⁻¹⁵ m, nhỏ hơn nhiều so với nguyên tử. Điện tích của các proton là thứ giữ các electron.", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["neutron (đồng vị phổ biến nhất)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "Các electron lõi lấp đầy các lớp bên trong. Chúng nằm giữa hạt nhân và các electron hóa trị, và che chắn một phần điện tích hạt nhân đối với các electron hóa trị.", facts: s => shellFacts(s, (z, sh, nv) => [["electron lớp trong", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["các lớp đã đầy", `${nv}`]]) },
  valence: { text: "Các electron hóa trị nằm ở lớp ngoài cùng có electron. Ở xa hạt nhân nhất và được lõi che chắn, chúng dễ bị tách ra nhất và tham gia tạo liên kết.", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]} (Z = ${z})`], ["lớp hóa trị", `n = ${nv + 1}`], ["electron hóa trị", `${sh[nv]}`]]) },
  orbitals: { text: "Mỗi ô là một orbital, chứa hai electron có spin ngược chiều. Các phân lớp được lấp đầy theo thứ tự năng lượng; trong một phân lớp p, các electron trải ra mỗi ô một electron trước khi ghép đôi.", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "Một nguyên tử silicon: 14 electron trong ba lớp, 1s² 2s² 2p⁶ 3s² 3p². Mỗi photon đập vào nó làm bật ra một electron.", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["electron hóa trị", '4']] },
  photo: { text: "Các photon có năng lượng đã biết (đỏ) đi vào; các electron (xanh lam) bật ra. Mỗi electron rời đi với năng lượng bằng năng lượng photon trừ năng lượng liên kết của nó, nên electron chậm là electron bị giữ chặt.", facts: s => { const n = M.pesCounts(s.c); return [["electron được phát hiện", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "Phổ quang electron: mỗi phân lớp một đỉnh. Từ trái sang phải: 1s, 2s, 2p, 3s, 3p. Đỉnh 2p cao gấp ba lần các đỉnh khác: sáu electron so với hai.", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "Các nguyên tử theo tỉ lệ bán kính cộng hóa trị: chu kì 2 và 3 ở hàng trên, kali và calcium ở dưới. Bán kính giảm dần theo từng hàng và tăng dần xuống từng cột.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["electron hóa trị", `${M.valence(e)}`], ["lớp hóa trị", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "Năng lượng ion hóa thứ nhất theo số hiệu nguyên tử. Đỉnh ở các khí hiếm, đáy ở các kim loại kiềm, tạo đường răng cưa tăng dần trong mỗi chu kì.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `Sodium, 2, 8, 1. Nó mất electron 3s duy nhất (${M.IE_NA[0]} kJ/mol) và thành Na⁺, có cấu hình như neon và ít hơn một lớp, nên nhỏ hơn.`, facts: () => [["bán kính nguyên tử", `${M.RADIUS.Na} pm`], ["bán kính Na⁺", `${M.ION_R.Na} pm`]] },
  cl: { text: "Chlorine, 2, 8, 7. Nó nhận một electron để lấp đầy lớp thứ ba và thành Cl⁻, có cấu hình như argon; electron thêm vào làm ion lớn hơn.", facts: () => [["bán kính nguyên tử", `${M.RADIUS.Cl} pm`], ["bán kính Cl⁻", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "Electron di chuyển: electron 3s của sodium, electron liên kết lỏng lẻo. Nó đến lớp thứ ba của chlorine, hoàn thiện lớp này với tám electron.", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "trên natri" : t < 4 ? 'crossing' : t < 5 ? "trên clo" : "các ion hút nhau"]]; } },
  lattice: { text: "Sodium chloride rắn: Na⁺ (đỏ) và Cl⁻ xen kẽ theo ba hướng, mỗi ion có sáu ion lân cận mang điện tích trái dấu. Công thức NaCl là tỉ lệ 1 : 1.", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["các ion lân cận của mỗi ion", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs
