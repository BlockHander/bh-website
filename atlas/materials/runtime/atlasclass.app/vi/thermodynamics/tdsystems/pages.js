// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Hệ và tính chất", sub: "nhiệt động lực học theo dõi những gì",
    body: `
      <p class="lede">Nhiệt động lực học là khoa học về năng lượng: nó được tích trữ thế nào, nó chuyển đi dưới dạng nhiệt và công ra sao, và vì sao một số sự chuyển đó tự xảy ra còn số khác thì không bao giờ. Nó vận hành các nhà máy điện, động cơ phản lực, tủ lạnh và việc làm mát mọi con chip máy tính.</p>
      <p>Trong xi-lanh, một lượng khí cố định được đun từ dưới. Các phân tử của nó chạy nhanh hơn, nó giãn nở và nâng pit-tông có tải: nhiệt đi vào qua đáy, và công đi ra qua đỉnh. Làm nguội nó, và cả hai mũi tên đổi chiều.</p>
      <p>Mọi bài toán nhiệt động lực học đều bắt đầu như nhau: chọn <b>hệ</b>, phần của thế giới mà bạn sẽ theo dõi sổ sách, và vẽ biên của nó. Sau đó hỏi điều gì đi qua biên đó (nhiệt, công, khối lượng) và hệ ở trạng thái nào trước và sau. Chương này thiết lập phép kế toán ấy: hệ, thuộc tính và trạng thái, áp suất, nhiệt độ, và các quá trình.</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "Nhiệt vào, công ra",
  },
  {
    kicker: '1.1', title: "Hệ và thể tích kiểm soát", sub: "kín, hở và cô lập",
    body: `
      <p class="lede"><b>Hệ</b> là bất kì lượng vật chất hay vùng không gian nào ta chọn để nghiên cứu. Mọi thứ bên ngoài nó là <b>môi trường xung quanh</b>, và bề mặt giữa chúng là <b>biên</b>. Biên có thể thật hoặc tưởng tượng, cố định hoặc chuyển động.</p>
      <ul><li><b>Hệ kín</b> (khối lượng kiểm soát): một lượng khối lượng cố định. Không có khối lượng nào đi qua biên, nhưng năng lượng thì có thể, dưới dạng nhiệt hay công. Chất khí dưới pit-tông là một ví dụ; biên của nó chuyển động khi pit-tông nâng lên.</li>
      <li><b>Hệ hở</b> (<b>thể tích kiểm soát</b>): một vùng không gian, thường quanh một thiết bị, mà khối lượng chảy qua. Biên của nó là <b>mặt kiểm soát</b>. Ống phun, tuabin, máy nén, bơm và bộ trao đổi nhiệt đều được phân tích theo cách này.</li>
      <li><b>Hệ cô lập</b>: cả khối lượng lẫn năng lượng đều không đi qua biên. Một bình giữ nhiệt kín, cách nhiệt hoàn hảo gần đạt được điều này. Vũ trụ nói chung là một hệ cô lập.</li></ul>
      <p>Chọn hệ là một quyết định, không phải một sự thật về thiết bị. Cùng một động cơ ô tô có thể được nghiên cứu như một thể tích kiểm soát (không khí và nhiên liệu vào, khí thải ra) hoặc, cho một hành trình, như khối khí kín bị giữ trong một xi-lanh. Hãy chọn cách nào giúp đếm các dòng đi qua dễ nhất.</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "Kín, hở và cô lập",
  },
  {
    kicker: '1.2', title: "Thuộc tính, trạng thái và cân bằng", sub: "cường độ và dung độ",
    body: `
      <p class="lede"><b>Thuộc tính</b> là bất kì đặc trưng đo được nào của một hệ: áp suất <i>P</i>, nhiệt độ <i>T</i>, thể tích <i>V</i>, khối lượng <i>m</i>, năng lượng <i>E</i>. Cắt một hệ làm đôi và hỏi thuộc tính nào thay đổi.</p>
      <ul><li>Các thuộc tính <b>cường độ</b> không phụ thuộc vào kích thước: <i>T</i>, <i>P</i>, khối lượng riêng ρ. Mỗi nửa có cùng giá trị với cả hệ.</li><li>Các thuộc tính <b>dung độ</b> tỉ lệ với kích thước: <i>m</i>, <i>V</i>, <i>E</i>. Mỗi nửa có một nửa.</li></ul>
      <p>Một thuộc tính dung độ chia cho khối lượng là một thuộc tính <b>riêng</b>, và nó là cường độ: thể tích riêng <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ, năng lượng riêng <i>e</i> = <i>E</i>/<i>m</i>. Chữ thường là trên một đơn vị khối lượng.</p>
      <p><b>Ví dụ.</b> Một hộp cứng chứa ${f(M.BLK.V, 3)} m³ không khí ở ${M.BLK.P} kPa và ${M.BLK.T} K. Ở đây không khí cư xử như khí lí tưởng (Chương 2), với <i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>Trượt một vách ngăn vào và kéo hai nửa ra xa nhau: mỗi nửa chứa ${f(M.BLK_M / 2, 3)} kg trong ${f(M.BLK.V / 2, 3)} m³, vẫn ở ${M.BLK.P} kPa, ${M.BLK.T} K và ${f(M.BLK_RHO, 3)} kg/m³.</p>
      <p><b>Trạng thái</b> của một hệ là tập các giá trị thuộc tính của nó. Một hệ ở <b>cân bằng</b> khi không có gì bên trong nó tự thay đổi: không có lực không cân bằng (cơ học), không có chênh lệch nhiệt độ (nhiệt), không có phản ứng thực hay chuyển pha. Thuộc tính chỉ được xác định cho các trạng thái cân bằng. <b>Định đề trạng thái</b> cho biết cần bao nhiêu thuộc tính để xác định một trạng thái: với <b>hệ nén được đơn giản</b> (hệ mà chỉ công nén là đáng kể, bao gồm hầu hết chất lưu), hai thuộc tính cường độ độc lập xác định trạng thái. Mọi thuộc tính khác suy ra từ chúng.</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "Nửa một hệ",
  },
  {
    kicker: '1.3', title: "Áp suất", sub: "tuyệt đối, dư và chân không",
    body: `
      <p class="lede"><b>Áp suất</b> là lực pháp tuyến mà chất lưu tác dụng trên một đơn vị diện tích, <i>P</i> = <i>F</i>/<i>A</i>. Đơn vị SI của nó là pascal, 1 Pa = 1 N/m²; kỹ sư chủ yếu dùng kilôpascal và mêgapascal. Áp suất khí quyển tiêu chuẩn là 101.325 kPa = 1 atm.</p>
      <p>Hầu hết các đồng hồ đo chỉ hiệu giữa một áp suất và khí quyển xung quanh:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>Các hệ thức nhiệt động lực học luôn dùng áp suất <b>tuyệt đối</b>. Một lốp xe ở “220 kPa” có áp suất tuyệt đối khoảng 320 kPa; một bình ngưng hơi ở ${M.VAC.abs} kPa tuyệt đối đang ở chân không ${f(M.PATM - M.VAC.abs, 1)} kPa khi không khí bên ngoài là ${M.PATM} kPa.</p>
      <p>Trong chất lưu đứng yên, áp suất tăng theo độ sâu vì mỗi lớp đỡ trọng lượng của chất lưu phía trên:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>Đó là cách <b>áp kế</b> hoạt động. Một nhánh của ống chữ U nối với bình chứa và nhánh kia hở ra không khí. Chất lỏng dừng ở chỗ phần áp suất dư của bình được cân bằng bởi một cột cao hơn ở bên hở.</p>
      <p><b>Ví dụ.</b> Thủy ngân (ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³) đứng cao hơn <i>h</i> = ${f(M.MANO.h, 2)} m ở nhánh hở, và khí quyển là ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "Một áp kế trên bình chứa",
  },
  {
    kicker: '1.4', title: "Nhiệt độ và định luật không", sub: "điều mà các nhiệt kế đồng ý với nhau",
    body: `
      <p class="lede">Đặt một khối nóng sát một khối lạnh và nhiệt chảy cho đến khi nhiệt độ của chúng bằng nhau: chúng đạt <b>cân bằng nhiệt</b>. <b>Định luật không của nhiệt động lực học</b> nói rằng nếu hai vật mỗi vật đều cân bằng nhiệt với một vật thứ ba, thì chúng cân bằng nhiệt với nhau.</p>
      <p>Nghe có vẻ hiển nhiên, nhưng chính nó làm cho nhiệt kế có thể tồn tại. Nhiệt kế là vật thứ ba: nếu nó chỉ cùng số khi ở A và ở B, thì A và B sẽ không trao đổi nhiệt nếu chúng chạm nhau.</p>
      <p>Các thang nhiệt độ được xây dựng trên các trạng thái tái lập được, như nước đóng băng và sôi ở 1 atm. Hai trong bốn thang bắt đầu từ <b>độ không tuyệt đối</b>, nhiệt độ thấp nhất có thể; đó là những thang mà các phương trình nhiệt động lực học dùng.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>Một kelvin và một độ Celsius có cùng độ lớn, nên một <i>hiệu</i> nhiệt độ là như nhau ở cả hai: Δ<i>T</i>(K) = Δ<i>T</i>(°C). Tương tự Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K).</p>
      <p><b>Ví dụ.</b> Nhiệt độ phòng, ${M.SCALE.ex} °C, là ${f(M.toK(M.SCALE.ex), 2)} K, ${f(M.toF(M.SCALE.ex), 0)} °F và ${f(M.toR(M.SCALE.ex), 2)} R. Gấp đôi “25 °C” lên 50 °C không làm gấp đôi thứ gì về vật lí: trên thang tuyệt đối nó đi từ ${f(M.toK(25), 2)} K lên ${f(M.toK(50), 2)} K, tăng ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%.</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "Một nhiệt độ, bốn thang",
  },
  {
    kicker: '1.5', title: "Quá trình và chu trình", sub: "các đường đi giữa các trạng thái",
    body: `
      <p class="lede">Mọi sự thay đổi từ một trạng thái cân bằng sang trạng thái cân bằng khác là một <b>quá trình</b>, và chuỗi các trạng thái nó đi qua là <b>đường đi</b> của nó. <b>Chu trình</b> là một chuỗi các quá trình đưa hệ trở về trạng thái ban đầu.</p>
      <p>Một đường đi chỉ có thể vẽ được nếu mọi trạng thái dọc theo nó đều là trạng thái cân bằng. Một quá trình đủ chậm để như vậy là <b>chuẩn cân bằng</b> (hay chuẩn tĩnh). Các quá trình thực nhanh hơn, nhưng nhiều quá trình gần đạt được: trong động cơ ô tô, pit-tông chuyển động chậm so với tốc độ âm thanh trong chất khí, nên áp suất gần như đồng đều.</p>
      <p>Các quá trình giữ một thuộc tính cố định có tên với tiền tố <i>iso</i> (đẳng):</p>
      <ul><li><b>đẳng nhiệt</b>: <i>T</i> không đổi;</li><li><b>đẳng áp</b>: <i>P</i> không đổi;</li><li><b>đẳng tích</b>: <i>v</i> không đổi;</li><li><b>đẳng entropy</b>: entropy không đổi (Chương 6).</li></ul>
      <p>Hình chạy một chu trình bốn quá trình trên giản đồ <i>P</i>–<i>v</i>. Không khí được nén từ 1 đến 2, đun nóng ở thể tích không đổi từ 2 đến 3, giãn nở từ 3 đến 4, và làm nguội ở thể tích không đổi trở về 1, chu trình lí tưởng hóa của một động cơ xăng (Chương 7). Ở trạng thái 1 nó có ${M.CYC.P1} kPa và ${f(M.CYC.v1, 2)} m³/kg, nên <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K; ở trạng thái 3, ${M.CYC.P3} kPa và ${f(M.CYC.v2, 2)} m³/kg, <i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K.</p>
      <p>Mỗi vòng, mọi thuộc tính trở về giá trị ban đầu. Nhiệt và công thì không: chúng phụ thuộc vào đường đi, đó là lí do chúng không phải thuộc tính. Diện tích bao bởi vòng kín là công thực mà chu trình cho ra (Chương 3).</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "Một chu trình trên giản đồ P–v",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "Một khối lượng khí cố định. Nhiệt có thể vào hoặc ra qua biên của nó, và công có thể đi qua khi pit-tông chuyển động, nhưng không có khí nào vào hay ra.", facts: s => [["thể tích khí", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "đang được đun nóng, giãn nở" : "đang được làm nguội, co lại"]] },
  piston: { text: "Pit-tông và quả cân là một phần của môi trường xung quanh. Quả cân giữ áp suất lên chất khí không đổi trong khi pit-tông chuyển động.", facts: () => [["một phần của", "môi trường xung quanh"]] },
  boundary: { text: "Bề mặt giữa hệ và môi trường xung quanh. Ở đây nó là thật (thành xi-lanh và mặt pit-tông) và chuyển động khi pit-tông chuyển động.", facts: () => [["khối lượng đi qua", "không có: một hệ kín"]] },
  heatIn: { text: "Nhiệt: năng lượng đi qua biên do chênh lệch nhiệt độ. Vào khi bếp nóng hơn chất khí, ra khi nó lạnh hơn.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "vào chất khí" : "ra khỏi chất khí"]] },
  workOut: { text: "Công: năng lượng đi qua dưới dạng một lực tác dụng qua một quãng đường. Chất khí đang giãn nở đẩy pit-tông lên, nên công rời khỏi hệ.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "do chất khí thực hiện" : "thực hiện lên chất khí"]] },
  open: { text: "Một ống phun: chất lưu chảy vào, tăng tốc khi lối đi thu hẹp, và chảy ra. Khối lượng đi qua mặt kiểm soát liên tục, mang theo năng lượng.", facts: () => [["được phân tích như", "một thể tích kiểm soát"], ["khối lượng đi qua", 'yes']] },
  surface: { text: "Mặt kiểm soát được vẽ ở bất cứ chỗ nào thuận tiện, thường là ngay quanh thiết bị. Nó có thể cắt ngang chất lưu ở nơi chất lưu đi vào và đi ra.", facts: () => [['boundary', "cố định trong không gian"]] },
  isolated: { text: "Kín và cách nhiệt, với thành cứng: không khối lượng, nhiệt hay công nào đi qua được. Năng lượng toàn phần của nó không thể thay đổi.", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "Một nửa của hệ. Các thuộc tính dung độ của nó bằng một nửa của cả hệ; các thuộc tính cường độ không đổi.", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "Nửa còn lại: giống nửa đầu. Thể tích riêng v = V/m như nhau ở cả hai, và ở cả hệ.", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "Vách ngăn chỉ chia hệ; trạng thái của không khí ở mỗi bên không đổi. Đó là phép thử cho các thuộc tính cường độ.", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "Một bình khí cứng có áp suất tuyệt đối lên xuống. Áp suất của nó như nhau ở mọi nơi bên trong, kể cả ở miệng ống nối đến áp kế.", facts: s => [["P (tuyệt đối)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "Một ống chữ U chứa thủy ngân. Bình đẩy một bên và khí quyển đẩy bên kia; hiệu mực h đo hiệu áp suất, ρgh.", facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm thủy ngân`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "Áp suất tuyệt đối được đo từ chân không hoàn toàn; áp suất dư đo từ khí quyển. Các phương trình nhiệt động lực học cần giá trị tuyệt đối.", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "Thang kelvin: tuyệt đối, với 0 K ở độ không tuyệt đối và các bước cùng độ lớn với Celsius.", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "Thang Celsius: 0 °C ở điểm băng, 100 °C ở điểm hơi (ở 1 atm).", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "Thang Fahrenheit: 32 °F và 212 °F ở cùng hai điểm đó, cách nhau 180 bước.", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "Thang Rankine: tuyệt đối, với các bước cùng độ lớn với Fahrenheit. Dùng với các đơn vị Anh.", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "Điểm băng và điểm hơi của nước ở 1 atm, đọc trên mỗi thang. Mọi nhiệt kế ở cùng mức đều chỉ cùng một nhiệt độ, theo đơn vị của riêng nó.", facts: () => [["điểm băng", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["điểm hơi", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "Bốn quá trình chuẩn cân bằng đưa không khí trở về trạng thái 1. Mọi thuộc tính trở về giá trị đầu ở cuối mỗi vòng.", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "Trạng thái của không khí, chuyển động dọc theo đường đi. Hai thuộc tính độc lập (ở đây là P và v) xác định nó; nhiệt độ suy ra từ Pv = RT.", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "Diện tích bao bởi chu trình. Đi theo chiều kim đồng hồ, chất khí thực hiện công khi giãn nở nhiều hơn công thực hiện lên nó khi nén: hiệu số là công thực của chu trình.", facts: () => [['sense', "theo chiều kim đồng hồ: công thực ra"]] },
};
