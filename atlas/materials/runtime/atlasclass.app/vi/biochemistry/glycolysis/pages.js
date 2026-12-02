// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Đường phân", sub: "glucose bị cắt đôi, ATP được tạo ra, NAD⁺ bị dùng hết",
    body: `
<p class="lede">Đường phân tách một glucose thành hai pyruvate qua 10 bước, trong tế bào chất của gần như mọi tế bào trên Trái Đất. Nó không cần oxygen, và nó trả về 2 ATP.</p>
<p>Hình vẽ theo dõi 6 carbon của glucose (màu đen) đi xuống con đường. Trong 5 bước đầu, <b>giai đoạn chuẩn bị</b>, tế bào <i>tiêu tốn</i> 2 ATP để gắn các phosphate (đỏ) lên đường, rồi cắt nó thành hai nửa 3 carbon. Trong 5 bước cuối, <b>giai đoạn thu hồi</b>, mỗi nửa bị oxi hóa và cho 2 ATP, tổng cộng 4, và một NADH.</p>
<div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
<p>Chương này bắt đầu với phép tính năng lượng tự do làm cho chuyển hóa vận hành, rồi đi qua con đường, tìm ba bước quyết định chiều và tốc độ của nó, theo dõi điều xảy ra với NADH khi không có oxygen, và kết thúc với con đường chạy theo chiều ngược lại: <b>tân tạo glucose</b> (gluconeogenesis).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "Glucose, đi xuống 10 bước",
  },
  {
    kicker: '4.1', title: "Năng lượng tự do và ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
<p class="lede">Một phản ứng chỉ chạy theo chiều thuận nếu biến thiên năng lượng tự do của nó âm. Trong tế bào, biến thiên đó phụ thuộc vào nồng độ, không chỉ vào giá trị chuẩn trong bảng.</p>
<div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
<p>Δ<i>G</i>′° là biến thiên trong điều kiện chuẩn sinh hóa (1 M mọi chất, pH 7). <i>Q</i> là tỉ lệ giữa sản phẩm và chất phản ứng thực sự có mặt. Ở trạng thái cân bằng Δ<i>G</i> = 0.</p>
<p><b>ATP</b> mang năng lượng tự do giữa các phản ứng. Loại bỏ nhóm phosphate cuối (γ) của nó giải phóng nhiều năng lượng: Δ<i>G</i>′° = ${A.dG0} kJ/mol (<i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)} ở 37 °C). Các sản phẩm của nó được ổn định nhờ cộng hưởng và nhờ điện tích âm bớt chen chúc.</p>
<p><b>Ví dụ có lời giải.</b> Trong một hồng cầu người, [ATP] = ${A.atp * 1e3} mM, [ADP] = ${A.adp * 1e3} mM, [P<sub>i</sub>] = ${A.pi * 1e3} mM. Ở 37 °C, <i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
<div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
<p>Tế bào giữ ATP ở xa trạng thái cân bằng với ADP, nên sự thủy phân của nó giải phóng nhiều hơn hẳn giá trị trong bảng. Đó là năng lượng tự do mà tế bào tiêu dùng.</p>
<p><b>Sự ghép cặp.</b> Một phản ứng không thuận lợi đi theo chiều thuận khi nó dùng chung một chất trung gian với một phản ứng thuận lợi, để hai Δ<i>G</i> cộng lại. Glucose + P<sub>i</sub> → glucose 6-phosphate (+13.8 kJ/mol) không xảy ra; glucose + ATP → glucose 6-phosphate + ADP thì xảy ra (${M.STEPS[0][3]} kJ/mol), đó là bước đầu của đường phân.</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "ATP, mất và nhận lại phosphate γ của nó",
  },
  {
    kicker: '4.2', title: "10 bước", sub: "đầu tư 2 ATP, thu về 4",
    body: `
<p class="lede">Mỗi bước được xúc tác bởi enzyme riêng. Logic là giữ glucose lại, chia nó đều, rồi chuyển các nhóm phosphate lên ADP.</p>
<table class="data">
<tr><th>bước</th><th>enzyme</th><th>điều xảy ra</th></tr>
<tr><td>1</td><td>hexokinase</td><td>ATP phosphoryl hóa glucose, giữ nó lại trong tế bào</td></tr>
<tr><td>2</td><td>phosphohexose isomerase</td><td>glucose 6-P thành fructose 6-P</td></tr>
<tr><td>3</td><td>phosphofructokinase-1</td><td>ATP thứ hai bị tiêu tốn: fructose 1,6-bisphosphate (bước đã định hướng)</td></tr>
<tr><td>4</td><td>aldolase</td><td>đường 6 carbon bị cắt thành hai triose</td></tr>
<tr><td>5</td><td>triose phosphate isomerase</td><td>DHAP thành glyceraldehyde 3-P, để cả hai nửa đều tiếp tục</td></tr>
<tr><td>6</td><td>glyceraldehyde 3-P dehydrogenase</td><td>oxi hóa: NAD<sup>+</sup> thành NADH, và thêm P<sub>i</sub></td></tr>
<tr><td>7</td><td>phosphoglycerate kinase</td><td>1,3-BPG chuyển một phosphate cho ADP: ATP</td></tr>
<tr><td>8</td><td>phosphoglycerate mutase</td><td>phosphate chuyển từ C-3 sang C-2</td></tr>
<tr><td>9</td><td>enolase</td><td>loại nước: phosphoenolpyruvate (PEP)</td></tr>
<tr><td>10</td><td>pyruvate kinase</td><td>PEP chuyển phosphate của nó cho ADP: ATP</td></tr>
</table>
<p>Các bước 6 đến 10 xảy ra hai lần cho mỗi glucose. Các bước 7 và 10 là <b>phosphoryl hóa ở mức cơ chất</b>: một phosphate được chuyển trực tiếp từ một cơ chất giàu năng lượng cho ADP. Tổng kết: −2 ATP ở bước 1 và 3, +2 ở bước 7 và +2 ở bước 10, thực thu <b>2 ATP</b>, cộng với <b>2 NADH</b> từ bước 6.</p>
<p>Pyruvate vẫn giữ phần lớn năng lượng của glucose. Khi có oxygen, nó đi tiếp vào chu trình acid citric (Chương 5); khi không có, nó bị khử (trang 4.5).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "Tổng kết: −2, +4",
  },
  {
    kicker: '4.3', title: "Những bước nào quyết định", sub: "xa trạng thái cân bằng, và gần trạng thái cân bằng",
    body: `
<p class="lede">Điều quan trọng trong tế bào là Δ<i>G</i>, không phải Δ<i>G</i>′°. Đo trong hồng cầu, 7 bước của đường phân nằm gần trạng thái cân bằng và 3 bước ở xa nó.</p>
<table class="data">
<tr><th>bước</th><th>Δ<i>G</i>′° (kJ/mol)</th><th>Δ<i>G</i> trong hồng cầu</th></tr>
${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
</table>
<p><b>Gần trạng thái cân bằng</b> (Δ<i>G</i> gần 0): các bước này chạy theo chiều nào mà nồng độ đẩy chúng. Aldolase là trường hợp nổi bật: Δ<i>G</i>′° = +${ald[3]} kJ/mol, rất bất lợi trên giấy, nhưng trong tế bào là ${sgn(ald[4])} kJ/mol, vì các sản phẩm của nó được giữ ở nồng độ rất thấp (hai sản phẩm từ một cơ chất làm <i>Q</i> nhỏ).</p>
<p><b>Xa trạng thái cân bằng</b>: các bước 1 (hexokinase), 3 (phosphofructokinase-1) và 10 (pyruvate kinase). Chúng thực tế không thuận nghịch, chúng cho con đường chiều đi của nó, và chúng là nơi nó được <b>điều hòa</b>: thay đổi hoạt tính của một enzyme gần trạng thái cân bằng hầu như không thay đổi dòng chuyển hóa, nhưng ba enzyme này kiểm soát nó.</p>
<p>Trên toàn con đường, các giá trị Δ<i>G</i>′° của bảng (tính các bước 6–10 hai lần) cộng lại thành ${f1(M.sumDG0)} kJ/mol, và các Δ<i>G</i> thành ${f1(M.sumDG)} kJ/mol. Đường phân chạy xuống dốc suốt chặng đường.</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "ΔG của mỗi bước, trong hồng cầu",
  },
  {
    kicker: '4.4', title: "Điều hòa đường phân", sub: "phosphofructokinase-1 đọc mức năng lượng của tế bào",
    body: `
<p class="lede">Tế bào chạy đường phân nhanh khi cần ATP và chậm khi có nhiều. Điểm kiểm soát chính là phosphofructokinase-1 (PFK-1), bước đầu tiên chỉ dành riêng cho đường phân.</p>
<ul>
<li><b>ATP</b> vừa là cơ chất của PFK-1 vừa là chất ức chế dị lập thể: ở nồng độ cao nó gắn vào một vị trí điều hòa và làm tăng <i>K</i><sub>0.5</sub> của enzyme với fructose 6-phosphate. Trong hình (số liệu giả định), <i>K</i><sub>0.5</sub> dao động giữa ${M.PFK.lowATP} và ${M.PFK.highATP} mM.</li>
<li><b>AMP</b> và <b>ADP</b>, tăng lên khi ATP được dùng, giải tỏa sự ức chế. Vì adenylate kinase giữ 2 ADP ⇌ ATP + AMP gần trạng thái cân bằng, một sự giảm nhỏ của ATP làm AMP tăng tương đối lớn: một tín hiệu nhạy.</li>
<li><b>Citrate</b>, dấu hiệu cho thấy chu trình acid citric đã đầy, ức chế PFK-1.</li>
<li><b>Fructose 2,6-bisphosphate</b>, được tạo ra khi đường huyết cao (do insulin báo hiệu), là chất hoạt hóa mạnh ở gan.</li>
</ul>
<p>Ở ${M.PFK.highATP / 2} mM fructose 6-phosphate, enzyme chạy ở ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% mức tối đa khi ATP thấp, và ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}% khi ATP cao.</p>
<p>Hai bước không thuận nghịch còn lại cũng được điều hòa: hexokinase bị ức chế bởi chính sản phẩm của nó, glucose 6-phosphate; pyruvate kinase bị ức chế bởi ATP và alanine và được hoạt hóa bởi fructose 1,6-bisphosphate (hoạt hóa <b>tiến</b> từ bước đứng trước nó).</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "ATP làm PFK-1 chậm lại",
  },
  {
    kicker: '4.5', title: "Lên men", sub: "tái tạo NAD⁺ khi không có oxygen",
    body: `
<p class="lede">Bước 6 cần NAD<sup>+</sup>, và một tế bào chỉ chứa một ít. Không có oxygen để oxi hóa lại NADH, đường phân sẽ dừng lại trong vài giây trừ khi tế bào tìm ra cách khác để nhường các electron.</p>
<p>Câu trả lời là trao chúng cho pyruvate. Trong <b>lên men lactic</b> (cơ khi chạy nước rút, hồng cầu, nhiều vi khuẩn), lactate dehydrogenase khử pyruvate thành lactate:</p>
<div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
<p>Hình vẽ là vòng lặp: NAD<sup>+</sup> (trắng) nhận electron ở GAPDH và thành NADH (xanh lam); NADH trao chúng cho pyruvate ở LDH và lại là NAD<sup>+</sup>. Không có NADH nào được tạo ra thực sự, và tế bào giữ <b>2 ATP</b> mỗi glucose từ đường phân.</p>
<p>Trong <b>lên men rượu</b> (nấm men), pyruvate trước tiên bị khử carboxyl thành acetaldehyde, giải phóng CO<sub>2</sub>, và acetaldehyde bị NADH khử thành ethanol. CO<sub>2</sub> làm bánh mì nở; ethanol có trong bia và rượu vang.</p>
<p>2 ATP mỗi glucose là một sản lượng nhỏ. Oxi hóa hoàn toàn glucose bằng oxygen cho khoảng 30 đến 32 (Chương 6), nên một tế bào lên men phải đốt glucose nhanh hơn khoảng 15 lần để có cùng lượng ATP. Lactate do cơ tạo ra đến gan, nơi biến nó trở lại thành glucose: <b>chu trình Cori</b>.</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ và NADH, quay vòng mãi",
  },
  {
    kicker: '4.6', title: "Tân tạo glucose", sub: "tạo glucose bằng cách đi vòng qua các bước không thuận nghịch",
    body: `
<p class="lede">Gan và thận tạo glucose từ pyruvate, lactate, glycerol và hầu hết các amino acid. Chúng dùng 7 bước thuận nghịch của đường phân theo chiều ngược lại và các enzyme mới để đi vòng qua 3 bước không thể đảo ngược.</p>
<table class="data">
<tr><th>đường vòng</th><th>enzyme</th><th>đi vòng qua</th></tr>
${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
</table>
<p>Đường vòng đầu tiên cần 2 bước và 2 ngăn: pyruvate carboxylase, trong ti thể, dùng ATP để thêm CO<sub>2</sub> và tạo oxaloacetate; PEP carboxykinase tiêu tốn GTP để lấy nó đi lần nữa và tạo PEP. Tiêu tốn năng lượng hai lần là điều làm chiều ngược lại trở nên thuận lợi.</p>
<p><b>Cái giá.</b> Từ 2 pyruvate đến 1 glucose cần ${M.GNG.atp} ATP, ${M.GNG.gtp} GTP và ${M.GNG.nadh} NADH, so với 2 ATP và 2 NADH mà đường phân cho ra ở chiều ngược lại. Thêm 4 liên kết phosphoanhydride là cái giá để làm cả hai chiều đều chạy xuống dốc.</p>
<p><b>Điều hòa đối ứng.</b> Nếu cả hai con đường chạy cùng lúc, tế bào sẽ chỉ đốt ATP trong một <b>chu trình vô ích</b>. Vì vậy các tín hiệu làm nhanh con đường này sẽ làm chậm con đường kia: fructose 2,6-bisphosphate và AMP hoạt hóa PFK-1 và ức chế fructose 1,6-bisphosphatase; acetyl-CoA hoạt hóa pyruvate carboxylase đồng thời ức chế sự oxi hóa pyruvate.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "Ba đường vòng đi ngược lại con đường",
  },
];

export const PLATES = {
  adenosine: { text: "Adenosine: base adenine nối với đường ribose. Các phosphate treo ở carbon 5′ của ribose.", facts: () => [] },
  phosphates: { text: "Các phosphate α và β. Trong ADP, phosphate β là đầu cuối của chuỗi.", facts: () => [] },
  gamma: { text: "Phosphate γ: được chuyển cho phân tử khác, hoặc được giải phóng dưới dạng phosphate vô cơ (Pi).", facts: () => [["ΔG°′ của sự thủy phân", `${A.dG0} kJ/mol`], ["ΔG trong hồng cầu", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "Cùng một phản ứng, hai biến thiên năng lượng tự do: ở 1 M mọi chất, và ở các nồng độ mà tế bào duy trì.", facts: () => [["ATP, ADP, Pi", `${A.atp * 1e3}, ${A.adp * 1e3}, ${A.pi * 1e3} mM`]] },
  stations: { text: "10 chất trung gian từ glucose đến pyruvate. Mọi chất sau glucose đều mang một phosphate, giữ nó lại bên trong tế bào.", facts: () => [] },
  carbons: { text: "6 carbon của glucose. Sau aldolase và triose phosphate isomerase, hai phân tử 3 carbon giống hệt nhau đi tiếp cùng nhau.", facts: s => { const t = M.tally(s.c); return [["các bước đã xong", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "Năng lượng vào và ra, mỗi glucose: 2 ATP bị tiêu tốn (đỏ), 4 ATP và 2 NADH được tạo ra (xanh lam).", facts: s => { const t = M.tally(s.c); return [["ATP thực thu", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "Ba đường vòng mà tân tạo glucose đi quanh các bước không thuận nghịch của đường phân.", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "Hexokinase, phosphofructokinase-1 và pyruvate kinase: ΔG âm lớn trong tế bào. Chúng định chiều đi và được điều hòa.", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "Các bước còn lại: ΔG gần không, nên cùng các enzyme đó phục vụ tân tạo glucose theo chiều ngược.", facts: () => [] },
  lowATP: { text: "PFK-1 khi ATP thấp: ái lực cao với fructose 6-phosphate, nên đường phân chạy.", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "PFK-1 khi ATP cao: ATP ở vị trí điều hòa làm giảm ái lực của nó, nên đường phân chậm lại.", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "PFK-1 khi mức năng lượng của tế bào tăng và giảm.", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "Con đường NAD⁺ đi qua: bị khử trong đường phân, được oxi hóa lại nhờ lên men.", facts: () => [] },
  gapdh: { text: "Glyceraldehyde 3-phosphate dehydrogenase, bước 6: phản ứng oxi hóa duy nhất trong đường phân.", facts: () => [['makes', "2 NADH mỗi glucose"]] },
  ldh: { text: "Lactate dehydrogenase: pyruvate nhận electron của NADH và thành lactate.", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺ (trắng) và NADH (xanh lam): một chất mang duy nhất, chuyển electron từ GAPDH sang LDH.", facts: () => [] },
};
