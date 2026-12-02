// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "Chương 9", title: "Nhiệt động lực học và điện hóa", sub: "phản ứng diễn ra theo chiều nào và công mà nó có thể thực hiện",
    body: `
      <p class="lede">Một số phản ứng tự xảy ra, một số thì không. Hai đại lượng quyết định điều đó: năng lượng phản ứng giải phóng dưới dạng nhiệt, và mức độ phản ứng làm vật chất và năng lượng phân tán ra.</p>
      <p>Trong hình, kẽm cho electron đến các ion đồng. Phản ứng Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu tự xảy ra, nên có thể tách làm hai: kẽm mất electron ở một cốc, các ion đồng nhận electron ở cốc kia, và các electron (màu đỏ) buộc phải đi qua một dây dẫn. Chúng có thể sinh công ở đó: thắp sáng bóng đèn, chạy điện thoại. Vôn kế đọc được độ lớn của “lực đẩy” này, ${f(M.E_ZNCU)} V.</p>
      <p>Chương này đo sự phân tán, tức <b>entropy</b>; kết hợp nó với enthalpy thành <b>năng lượng tự do Gibbs</b>, cho biết một quá trình có thuận lợi hay không; liên hệ năng lượng tự do với hằng số cân bằng; rồi đến hiệu điện thế của một pin, trong điều kiện chuẩn và không chuẩn. Chương kết thúc bằng chiều ngược lại: cho dòng điện chạy qua để thúc đẩy một phản ứng không tự xảy ra.</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "Pin galvani kẽm–đồng",
  },
  {
    kicker: '9.1', title: "Entropy", sub: "sự phân tán của vật chất và năng lượng",
    body: `
      <p class="lede"><b>Entropy</b>, <i>S</i>, đo mức độ phân tán vật chất và năng lượng của một hệ: có bao nhiêu cách, gọi là <b>vi trạng thái</b>, để sắp xếp các hạt và năng lượng của chúng với cùng tổng năng lượng.</p>
      <p>Cho ${M.NGAS} hạt khí ở phía dưới bên trái lan ra thể tích gấp đôi. Mỗi hạt giờ có số vị trí gấp đôi, nên số cách sắp xếp nhiều gấp 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} lần. Xác suất tìm thấy cả ${M.NGAS} hạt trở lại nửa bên trái tại một thời điểm là 1 trên ${M.WAYS.toLocaleString('en-US')}. Chất khí lan ra vì các cách sắp xếp phân tán nhiều hơn các cách sắp xếp tập trung rất nhiều.</p>
      <p>Entropy tăng khi</p>
      <table class="data">
        <tr><th>thay đổi</th><th>lí do</th></tr>
        <tr><td>rắn → lỏng → khí</td><td>các hạt có thêm tự do chuyển động: <i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>chất khí giãn nở</td><td>có thêm thể tích để lan ra</td></tr>
        <tr><td>nhiệt độ tăng</td><td>các hạt có động năng phân bố rộng hơn</td></tr>
        <tr><td>phản ứng tạo ra nhiều mol khí hơn</td><td>các hạt khí phân tán nhất cho đến nay</td></tr>
      </table>
      <p>Vì vậy CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) có Δ<i>S</i> &gt; 0 (khí sinh ra từ chất rắn), còn N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) có Δ<i>S</i> &lt; 0 (4 mol khí thành 2).</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "Nhiều chỗ hơn, nhiều cách sắp xếp hơn",
  },
  {
    kicker: '9.2', title: "Entropy tuyệt đối và biến thiên entropy", sub: "ΔS° = ΣS°(sản phẩm) − ΣS°(chất phản ứng)",
    body: `
      <p class="lede">Một tinh thể hoàn hảo ở 0 K chỉ có một cách sắp xếp và entropy bằng không. Mọi chất ở trên 0 K đều có <b>entropy mol chuẩn</b> dương, <i>S</i>°, tính bằng J/(mol·K).</p>
      <p>Điểm đỏ theo dõi nước khi nóng lên. <i>S</i>° tăng đều trong mỗi pha và nhảy vọt ở mỗi lần chuyển pha: tăng Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K) khi nóng chảy, và tăng ${M.dSvap.toFixed(1)} J/(mol·K) khi sôi. Sự sôi làm các hạt phân tán nhiều hơn hẳn so với sự nóng chảy.</p>
      <p>Khác với Δ<i>H</i><sub>f</sub>°, <i>S</i>° của một đơn chất không bằng không. Với bảng số liệu, biến thiên entropy của phản ứng bằng tổng của sản phẩm trừ tổng của chất phản ứng, mỗi chất nhân với hệ số của nó:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>Âm, đúng như mục 9.1 dự đoán: bốn mol khí thành hai.</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "Entropy của nước, từ 0 đến 600 K",
  },
  {
    kicker: '9.3', title: "Năng lượng tự do Gibbs", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">Một quá trình là <b>thuận lợi về mặt nhiệt động lực học</b> khi Δ<i>G</i>° &lt; 0, trong đó biến thiên <b>năng lượng tự do Gibbs</b> kết hợp cả hai yếu tố thúc đẩy:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>Tỏa nhiệt (Δ<i>H</i>° &lt; 0) và tăng mức độ phân tán (Δ<i>S</i>° &gt; 0) đều làm Δ<i>G</i>° âm. Nhiệt độ quyết định số hạng entropy có vai trò lớn đến mức nào:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>thuận lợi</th></tr>
        <tr><td>−</td><td>+</td><td>ở mọi <i>T</i></td></tr>
        <tr><td>+</td><td>−</td><td>ở không <i>T</i> nào</td></tr>
        <tr><td>−</td><td>−</td><td>ở <i>T</i> thấp</td></tr>
        <tr><td>+</td><td>+</td><td>ở <i>T</i> cao</td></tr>
      </table>
      <p><b>Ví dụ.</b> Đá vôi, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g), có Δ<i>H</i>° = ${sg(M.DH)} kJ và Δ<i>S</i>° = ${sg(M.DS)} J/K. Trước hết hãy đổi J sang kJ. Ở 298 K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>Giá trị dương: không thuận lợi ở 298 K.</p>
      <p>Phản ứng trở nên thuận lợi khi nhiệt độ cao hơn giá trị mà tại đó Δ<i>G</i>° = 0, tức <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K, giả sử Δ<i>H</i>° và Δ<i>S</i>° không thay đổi nhiều theo <i>T</i>. Đó là lí do lò nung vôi phải chạy ở nhiệt độ cao. Δ<i>G</i>° cũng có thể tính từ bảng số liệu: Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(sản phẩm) − ΣΔ<i>G</i><sub>f</sub>°(chất phản ứng).</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "ΔG° theo nhiệt độ",
  },
  {
    kicker: '9.4', title: "Kiểm soát nhiệt động học và động học", sub: "thuận lợi không có nghĩa là nhanh",
    body: `
      <p class="lede">Δ<i>G</i>° cho biết một quá trình có thể xảy ra hay không, chứ không cho biết nó xảy ra nhanh đến đâu. Một quá trình thuận lợi nhưng không xảy ra với tốc độ đo được là quá trình chịu <b>kiểm soát động học</b>: năng lượng hoạt hóa của nó quá cao.</p>
      <p>Trong hình, sản phẩm nằm thấp hơn chất phản ứng nên Δ<i>G</i>° &lt; 0. Nhưng các chất phản ứng màu đỏ chỉ dao động trong hố thế của chúng và không bao giờ lên tới đỉnh của hàng rào năng lượng: ở nhiệt độ này hầu như không có va chạm nào có năng lượng <i>E</i><sub>a</sub>. Trên con đường có xúc tác (màu xanh), hàng rào thấp hơn và phản ứng diễn ra. Chất xúc tác chỉ thay đổi tốc độ; Δ<i>G</i>° và <i>K</i> vẫn như nhau trên cả hai con đường.</p>
      <p><b>Ví dụ.</b> Kim cương chuyển thành graphite có Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol, nhưng kim cương vẫn tồn tại bền. Hỗn hợp methane và oxygen bền trong nhiều năm, dù sự cháy rất thuận lợi, cho đến khi tia lửa cung cấp năng lượng hoạt hóa.</p>
      <p>Điều ngược lại thì không đúng: chất xúc tác không làm cho một quá trình có Δ<i>G</i>° &gt; 0 xảy ra. Quá trình đó cần năng lượng từ bên ngoài (9.7).</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "Thuận lợi nhưng bị kẹt",
  },
  {
    kicker: '9.5', title: "Năng lượng tự do và cân bằng", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">Một hỗn hợp phản ứng đi xuống dốc theo <i>G</i> cho đến khi đạt cực tiểu: hỗn hợp cân bằng. Δ<i>G</i>° quyết định cực tiểu đó nằm ở đâu.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>ở trạng thái cân bằng</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>chủ yếu là sản phẩm</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>lượng tương đương nhau</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>chủ yếu là chất phản ứng</td></tr>
      </table>
      <p>Trong hình, khi thay đổi Δ<i>G</i>° của A ⇌ B, cực tiểu (màu đen) trượt giữa trạng thái toàn A và toàn B. Ở 298 K, <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol, nên <i>K</i> thay đổi mười lần cho mỗi ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol của Δ<i>G</i>°. Δ<i>G</i>° vài kJ cho <i>K</i> gần 1; hàng chục kJ cho <i>K</i> khác 1 rất nhiều.</p>
      <p><b>Ví dụ.</b> N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol. Vì <i>R</i> tính theo J nên Δ<i>G</i>° cũng phải tính theo J:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° xác định <i>K</i>; Δ<i>G</i> (không có dấu độ) phụ thuộc vào trạng thái hiện tại của hỗn hợp. Nếu <i>Q</i> &lt; <i>K</i> thì Δ<i>G</i> &lt; 0 và phản ứng thuận xảy ra; ở trạng thái cân bằng, <i>Q</i> = <i>K</i> và Δ<i>G</i> = 0.</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "Cực tiểu của G là trạng thái cân bằng",
  },
  {
    kicker: '9.6', title: "Năng lượng tự do của sự hòa tan", sub: "vì sao một số muối tan còn một số thì không",
    body: `
      <p class="lede">Sự hòa tan cũng là một quá trình như mọi quá trình khác: nó thuận lợi khi Δ<i>G</i>° &lt; 0, và cả enthalpy lẫn entropy đều có vai trò.</p>
      <p><b>Enthalpy.</b> Tách các ion ra khỏi mạng tinh thể, và đẩy các phân tử nước ra xa nhau, cần năng lượng. Các phân tử nước tụ quanh mỗi ion (lực hút ion–lưỡng cực) thì giải phóng năng lượng. Hai phần này có độ lớn gần nhau, nên Δ<i>H</i>° của sự hòa tan có thể nhỏ, mang dấu nào cũng được, và khó dự đoán.</p>
      <p><b>Entropy.</b> Các ion rời tinh thể có trật tự để vào toàn bộ dung dịch làm entropy tăng. Nhưng mỗi ion giữ một lớp vỏ phân tử nước cố định quanh nó, làm entropy giảm, nhiều nhất với các ion nhỏ, mang điện tích lớn. Δ<i>S</i>° tổng cộng cũng có thể mang dấu nào cũng được.</p>
      <p><b>Ví dụ.</b> NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Hòa tan muối hơi thu nhiệt; entropy tăng làm quá trình thuận lợi. Trong hình, dung dịch đã bão hòa: các ion rời mạng tinh thể và quay lại với cùng một tốc độ.</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "Muối tan trong nước",
  },
  {
    kicker: '9.7', title: "Các phản ứng ghép đôi", sub: "một phản ứng thuận lợi có thể thúc đẩy một phản ứng không thuận lợi",
    body: `
      <p class="lede">Một phản ứng có Δ<i>G</i>° &gt; 0 có thể xảy ra nếu ghép nó với một phản ứng có Δ<i>G</i>° âm lớn hơn, thông qua một chất trung gian chung. Năng lượng tự do của các phản ứng cộng lại thì cộng với nhau.</p>
      <p>Có thể tách đồng từ Cu<sub>2</sub>S, nhưng không phải chỉ bằng cách nung nó:</p>
      <table class="data">
        <tr><th>phản ứng</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>Lưu huỳnh, tạo ra ở bước đầu và được dùng ở bước hai, là chất trung gian chung; nó triệt tiêu khi cộng các phản ứng lại. Phản ứng tổng cộng là thuận lợi. Vì <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>, cộng các giá trị Δ<i>G</i>° tương ứng với nhân các giá trị <i>K</i>.</p>
      <p>Tế bào sống cũng ghép phản ứng theo cách này: tạo glutamine từ glutamate (Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol) được ghép với sự thủy phân ATP (${sg(M.ATP.atp)}), cho tổng cộng ${sg(M.ATP.glu + M.ATP.atp)}. Một nguồn năng lượng bên ngoài cũng có thể thúc đẩy một quá trình không thuận lợi: ánh sáng trong quang hợp, dòng điện trong điện phân (9.11).</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "Phản ứng lên dốc được bù bằng phản ứng xuống dốc",
  },
  {
    kicker: '9.8', title: "Pin galvani và bình điện phân", sub: "phản ứng oxi hóa – khử tách làm hai",
    body: `
      <p class="lede">Trong một pin điện hóa, sự oxi hóa và sự khử xảy ra ở các điện cực riêng biệt, và electron đi giữa chúng qua một dây dẫn.</p>
      <p><b>Sự oxi hóa</b> (mất electron) xảy ra ở <b>anode</b>; <b>sự khử</b> (nhận electron) xảy ra ở <b>cathode</b>. Trong dây dẫn bên ngoài, electron luôn chảy từ anode sang cathode.</p>
      <p>Trong pin <b>galvani</b> (pin volta) này, phản ứng là thuận lợi nên nó tự xảy ra và sinh công điện:</p>
      <table class="data">
        <tr><td>anode (kẽm)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>điện cực giảm khối lượng</td></tr>
        <tr><td>cathode (đồng)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>đồng bám lên điện cực; màu xanh nhạt dần</td></tr>
      </table>
      <p>Nếu không có <b>cầu muối</b>, điện tích sẽ tích tụ (ion dương ở cốc anode, quá ít ở cốc cathode) và dòng điện sẽ dừng ngay. Các ion của cầu muối di chuyển để cân bằng điều đó: anion (NO<sub>3</sub><sup>−</sup>) về phía anode, cation (K<sup>+</sup>) về phía cathode.</p>
      <p>Trong pin <b>điện phân</b>, một nguồn bên ngoài ép một phản ứng không thuận lợi xảy ra (9.11). Tên gọi vẫn giữ nguyên nghĩa, sự oxi hóa ở anode, nhưng dấu thì đảo lại: trong pin galvani, anode là điện cực âm; trong bình điện phân, anode được nối với cực dương.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "Oxi hóa ở đây, khử ở kia",
  },
  {
    kicker: '9.9', title: "Thế điện cực của pin và năng lượng tự do", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">Thế chuẩn của một pin là mức độ nửa phản ứng ở cathode kéo electron mạnh đến đâu, trừ đi mức độ nửa phản ứng ở anode kéo electron:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>Cả hai đều lấy từ bảng thế <b>khử</b> chuẩn. Nửa phản ứng ở vị trí cao hơn bị khử; nửa phản ứng ở vị trí thấp hơn là anode, và nó xảy ra theo chiều ngược lại. Thế điện cực không được nhân lên khi nhân nửa phản ứng: nó là tính chất của chất, không phụ thuộc vào lượng chất.</p>
      <p><i>E</i>°<sub>cell</sub> dương nghĩa là phản ứng thuận lợi, tức là pin galvani:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>với <i>n</i> là số mol electron trao đổi và <i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>, là điện tích của một mol electron.</p>
      <p><b>Ví dụ.</b> Zn | Cu: <i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V, <i>n</i> = 2.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>pin</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>galvani</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>cần nguồn điện: điện phân</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "Thế khử chuẩn",
  },
  {
    kicker: '9.10', title: "Thế của pin trong điều kiện không chuẩn", sub: "pin yếu dần",
    body: `
      <p class="lede"><i>E</i>° là thế điện cực ở 1 M và 1 atm. Khi điều kiện khác đi, thế của pin phụ thuộc vào thương số phản ứng, theo <b>phương trình Nernst</b>:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>Với Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, <i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]. Hãy lập luận theo nguyên lí Le Chatelier: nhiều chất phản ứng hơn (<i>Q</i> &lt; 1) thì phản ứng được đẩy mạnh hơn, <i>E</i> &gt; <i>E</i>°; nhiều sản phẩm hơn (<i>Q</i> &gt; 1) thì <i>E</i> &lt; <i>E</i>°.</p>
      <p><b>Ví dụ.</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M, [Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M, nên <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>Khi pin hoạt động, Zn<sup>2+</sup> tích tụ còn Cu<sup>2+</sup> cạn dần, nên <i>Q</i> tăng và <i>E</i> giảm. Điểm đỏ theo dõi một pin bắt đầu ở [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M. Khi <i>Q</i> đạt <i>K</i>, <i>E</i> = 0 và Δ<i>G</i> = 0: pin ở trạng thái cân bằng, tức là pin đã hết điện.</p>
      <p><b>Pin nồng độ</b> có cùng một nửa phản ứng ở cả hai bên, nên <i>E</i>° = 0, nhưng vẫn cho ra hiệu điện thế khi nồng độ khác nhau. Bên loãng hơn là anode: sự oxi hóa ở đó làm ion của nó đậm đặc hơn, và pin hoạt động cho đến khi hai bên bằng nhau.</p>
`,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "E giảm khi Q tăng đến K",
  },
  {
    kicker: '9.11', title: "Điện phân và định luật Faraday", sub: "đếm electron bằng ampe kế và đồng hồ",
    body: `
      <p class="lede">Trong <b>điện phân</b>, một nguồn ngoài đẩy electron qua pin theo chiều ngược với phản ứng, làm xảy ra phản ứng có Δ<i>G</i>° &gt; 0. Nguồn phải cung cấp ít nhất bằng độ lớn của <i>E</i>°<sub>cell</sub>, thực tế là nhiều hơn.</p>
      <p>Trong hình, pin kéo electron ra khỏi điện cực bên trái, là anode, nơi đồng bị oxi hóa thành Cu<sup>2+</sup>, và đẩy chúng vào điện cực bên phải, là cathode, nơi Cu<sup>2+</sup> bị khử và bám lên điện cực. Đồng được tinh luyện và các vật được mạ điện theo cách này.</p>
      <p>Điện lượng bằng cường độ dòng điện nhân thời gian, <i>q</i> = <i>It</i>, và mỗi mol electron mang <i>F</i> coulomb. Sau đó, hệ số của nửa phản ứng đổi mol electron thành mol sản phẩm.</p>
      <p><b>Ví dụ.</b> ${M.CU.I.toFixed(2)} A trong ${M.CU.min.toFixed(1)} phút qua Cu<sup>2+</sup>(aq). Thời gian tính bằng giây:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Hai electron cho mỗi Cu<sup>2+</sup>; một electron cho mỗi Ag<sup>+</sup>. Cùng một dòng điện tạo ra số mol bạc gấp đôi số mol đồng.</p>
`,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "Một bình điện phân",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "Anode kẽm. Mỗi nguyên tử kẽm nhường hai electron và rời đi dưới dạng ion Zn²⁺, nên điện cực mất dần khối lượng và [Zn²⁺] tăng.", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E° (dạng khử)", `${f(M.half('Zn').E)} V`], ['sign', "điện cực âm"]] },
  cathode: { text: "Cathode đồng. Các ion Cu²⁺ trong dung dịch nhận hai electron mỗi ion và bám vào thành đồng kim loại: điện cực tăng khối lượng và dung dịch màu xanh nhạt dần.", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "điện cực dương"]] },
  electrons: { text: "Electron rời khỏi kẽm, nơi chúng được giải phóng, đi qua dây dẫn và đồng hồ đo đến đồng, nơi chúng được nhận vào. Chính các ion, không phải electron, mang điện tích qua các dung dịch.", facts: () => [['direction', "anode → cathode"], ["trên mỗi nguyên tử Zn", "2 e⁻"]] },
  meter: { text: "Vôn kế đo thế của pin. Với dung dịch 1 M ở 25 °C, nó chỉ thế chuẩn.", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "Một ống dung dịch KNO₃. Các ion của nó giữ cho cả hai cốc trung hòa điện: NO₃⁻ di chuyển về phía anode, nơi Zn²⁺ đang được tạo ra; K⁺ về phía cathode, nơi Cu²⁺ đang bị tiêu thụ.", facts: () => [["anion →", 'anode'], ["cation →", 'cathode']] },
  solid: { text: "Trong chất rắn, mỗi hạt dao động quanh một vị trí cố định trong mạng tinh thể: có ít cách sắp xếp, entropy thấp.", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "Các hạt của chất lỏng gần nhau như trong chất rắn nhưng trượt qua nhau, nên có nhiều cách sắp xếp hơn rất nhiều.", facts: () => [['entropy', "cao hơn chất rắn"]] },
  gashalf: { text: `${M.NGAS} hạt khí bị giới hạn trong một nửa hộp bởi một bức tường.`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `Cũng ${M.NGAS} hạt đó trong thể tích gấp đôi. Mỗi hạt có chỗ rộng gấp đôi, nên có số cách sắp xếp nhiều gấp 2${sup(M.NGAS)} lần: entropy cao hơn.`, facts: () => [['volume', '2V'], ["số cách sắp xếp ×", M.WAYS.toLocaleString('en-US')], ["tất cả ở bên trái", `1 trên ${M.WAYS.toLocaleString('en-US')}`]] },
  scurve: { text: "Entropy mol chuẩn của nước tính từ 0 K. Nó tăng trong mỗi pha và nhảy vọt tại 273 K và 373 K. (Đoạn của nước đá được vẽ thành đường thẳng; đường cong thực bắt đầu phẳng hơn.)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "Tổng entropy chuẩn của mỗi vế của N₂ + 3H₂ → 2NH₃, tính cả hệ số. Sản phẩm có entropy thấp hơn: ΔS° âm.", facts: () => [["ΣS° chất phản ứng", `${M.SR.toFixed(1)} J/K`], ["ΣS° sản phẩm", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "ΔG° = ΔH° − TΔS° cho sự phân hủy đá vôi. Thu nhiệt nhưng do entropy thúc đẩy: chỉ thuận lợi ở trên nhiệt độ giao nhau.", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "Ba trường hợp dấu còn lại, ghi theo (ΔH°, ΔS°). (−, +) thuận lợi ở mọi T; (+, −) không ở nhiệt độ nào; (−, −) chỉ ở dưới điểm giao nhau của nó.", facts: () => [["hệ số góc của mỗi đường", '−ΔS°'], ["giá trị tại T = 0", 'ΔH°']] },
  uncat: { text: "Con đường riêng của phản ứng. Sản phẩm có năng lượng tự do thấp hơn, nhưng rào cản cao: các chất phản ứng dao động trong hố thế và hầu như không bao giờ vượt qua được. Phản ứng chịu sự kiểm soát động học.", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "chậm đến mức không đo được"]] },
  cat: { text: "Con đường khi có chất xúc tác: rào cản thấp hơn, nên các hạt vượt qua thường xuyên. Điểm đầu và điểm cuối giống nhau, nên ΔG° và K không đổi.", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "Năng lượng tự do của hỗn hợp A và B, từ toàn bộ là A (bên trái) đến toàn bộ là B (bên phải). Sự trộn làm giảm G, nên đường cong có một cực tiểu giữa hai đầu: đó là hỗn hợp cân bằng.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["tỉ lệ B tại cân bằng", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "ΔG° theo log K ở 298 K: một đường thẳng đi qua K = 1, ΔG° = 0. ΔG° âm thì K lớn hơn 1.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "Na⁺ và Cl⁻ trong mạng tinh thể, mỗi ion được sáu ion kia bao quanh. Kéo các ion ra khỏi mạng cần tốn năng lượng.", facts: () => [['lattice', "thu nhiệt để phá vỡ"]] },
  hydrated: { text: "Một ion đã rời khỏi mạng tinh thể, được giữ trong lớp vỏ nước: đầu O hướng về Na⁺, đầu H hướng về Cl⁻. Sự hình thành lớp vỏ giải phóng năng lượng nhưng làm nước trở nên trật tự hơn.", facts: () => [["ΔH°hòa tan (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["TΔS° tại 298 K", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "Phân tử nước, có cực: một nguyên tử O mang điện âm một phần và hai nguyên tử H mang điện dương một phần.", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S. Lên dốc về năng lượng tự do: tự nó không thuận lợi.", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂. Xuống dốc mạnh. Nó tiêu thụ lưu huỳnh do bước thứ nhất tạo ra, điều này gắn hai bước với nhau.", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "Tổng của hai bước. Chất trung gian S triệt tiêu; ΔG° là tổng của hai giá trị ΔG°.", facts: () => [["ΔG° tổng", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "Thế khử chuẩn, các nửa phản ứng viết dưới dạng sự khử. Càng cao thì chất oxi hóa ở vế trái càng mạnh; càng thấp thì chất khử ở vế phải càng mạnh. 2H⁺/H₂ là điểm không.", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "Pin tạo từ hai nấc: nấc cao bị khử (cathode), nấc thấp bị oxi hóa (anode). E°cell là độ chênh giữa hai nấc, luôn dương đối với pin galvani.", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["anode | cathode", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "Phương trình Nernst cho pin kẽm–đồng, theo log Q. E = E° khi Q = 1; E giảm 0.030 V cho mỗi lần Q tăng gấp mười, và đạt 0 khi Q = K.", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "Dung dịch đồng(II) sulfate. Các ion Cu²⁺ di chuyển về cathode âm; các ion SO₄²⁻ về anode dương.", facts: () => [['ions', "Cu²⁺, SO₄²⁻"]] },
  eanode: { text: "Anode, nối với cực +. Các nguyên tử đồng bị oxi hóa và tan ra: điện cực mỏng đi.", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "Cathode, nối với cực −. Các ion Cu²⁺ nhận electron và bám vào thành đồng: điện cực dày lên.", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["đồng được mạ lên", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "Pin bơm electron ra khỏi anode và vào cathode, ngược với chiều mà phản ứng tự đẩy chúng.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "Nguồn ngoài. Nó phải cung cấp nhiều hơn độ lớn của E°cell để làm phản ứng không thuận lợi xảy ra.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
