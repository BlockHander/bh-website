// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "Chương 5", title: "Chu trình acid citric", sub: "2 carbon vào, 2 CO₂ ra",
    body: `
<p class="lede">Đường phân để lại phần lớn năng lượng của glucose trong pyruvate. Chu trình acid citric, trong chất nền ti thể, hoàn tất công việc: nó oxi hóa nhóm acetyl 2 carbon thành 2 CO<sub>2</sub> và nạp các electron lên các chất mang.</p>
<p>Hình vẽ là chu trình. Một nhóm acetyl (các carbon đỏ) kết hợp với <b>oxaloacetate</b> 4 carbon để tạo citrate 6 carbon. Sau 8 bước, hai carbon đã rời đi dưới dạng CO<sub>2</sub> và oxaloacetate được tạo lại, sẵn sàng cho nhóm acetyl kế tiếp. Trên đường đi, chu trình tạo ${Y.nadh} NADH, ${Y.fadh2} FADH<sub>2</sub> và ${Y.gtp} GTP.</p>
<p>Nó được gọi là <b>chu trình Krebs</b> theo tên Hans Krebs, người tìm ra nó năm 1937, và <b>chu trình tricarboxylic acid (TCA)</b> theo ba nhóm carboxyl của citrate.</p>
<p>Chương này đi từ pyruvate đến acetyl-CoA, qua 8 bước, qua các tính toán năng lượng và các cơ chế điều hòa của chu trình, và kết thúc với chất béo: nhiên liệu khác nạp vào chu trình, mỗi lần 2 carbon.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Chu trình, một vòng",
  },
  {
    kicker: '5.1', title: "Từ pyruvate đến acetyl-CoA", sub: "phức hợp pyruvate dehydrogenase",
    body: `
<p class="lede">Pyruvate đi vào ti thể và bị oxi hóa: nhóm carboxyl của nó rời đi dưới dạng CO<sub>2</sub>, và hai carbon còn lại được gắn vào coenzyme A.</p>
<div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
<p><b>Phức hợp pyruvate dehydrogenase</b> gồm ba enzyme, mỗi loại có nhiều bản sao, lắp ráp thành một hạt: E1 loại bỏ CO<sub>2</sub>, E2 chuyển nhóm acetyl lên CoA, E3 chuyển các electron cho NAD<sup>+</sup>. Chất trung gian không bao giờ rời phức hợp; một cánh tay lipoyl dài và linh hoạt trên E2 đưa nó từ trung tâm hoạt động này sang trung tâm kế tiếp.</p>
<table class="data">
<tr><th>đồng yếu tố</th><th>từ vitamin</th><th>được dùng bởi</th></tr>
${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
</table>
<p>Thiếu thiamine (vitamin B<sub>1</sub>) làm tê liệt bước này. Căn bệnh do đó, <b>beriberi</b> (bệnh tê phù), tấn công thần kinh và tim trước, vì não hoạt động gần như hoàn toàn bằng glucose.</p>
<p>Bước này không thuận nghịch. Động vật không thể biến acetyl-CoA trở lại thành pyruvate, nên chúng không thể tạo glucose từ acid béo, vì tất cả carbon của acid béo đều đến dưới dạng acetyl-CoA.</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "Pyruvate mất một carbon",
  },
  {
    kicker: '5.2', title: "Tám bước", sub: "ngưng tụ, sắp xếp lại, oxi hóa, tái tạo",
    body: `
<p class="lede">Chu trình có một kế hoạch đơn giản: xây một acid 6 carbon, lấy đi hai carbon dưới dạng CO<sub>2</sub> bằng hai phản ứng oxi hóa, rồi xây lại oxaloacetate từ phần còn lại 4 carbon bằng hai phản ứng nữa.</p>
<table class="data">
<tr><th>bước</th><th>enzyme</th><th>sản phẩm</th><th>giải phóng</th></tr>
${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
</table>
<ul>
<li><b>Bước 1</b> ngưng tụ acetyl-CoA với oxaloacetate; sự thủy phân thioester làm bước này rất thuận lợi.</li>
<li><b>Bước 2</b> chuyển nhóm hydroxyl đến một carbon có thể bị oxi hóa.</li>
<li><b>Bước 3 và 4</b> là các <b>phản ứng khử carboxyl oxi hóa</b>: mỗi phản ứng giải phóng CO<sub>2</sub> và NADH. α-Ketoglutarate dehydrogenase hoạt động giống hệt phức hợp pyruvate dehydrogenase, với cùng các đồng yếu tố.</li>
<li><b>Bước 5</b> dùng năng lượng của thioester ở succinyl-CoA để tạo GTP (hoặc ATP), tức phosphoryl hóa ở mức cơ chất.</li>
<li><b>Bước 6 đến 8</b> biến succinate trở lại thành oxaloacetate: một phản ứng oxi hóa tạo FADH<sub>2</sub>, một phản ứng hydrat hóa, và một phản ứng oxi hóa tạo NADH. Succinate dehydrogenase là enzyme duy nhất của chu trình gắn vào màng trong; nó cũng là Phức hợp II của chuỗi hô hấp.</li>
</ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "Qua tám bước",
  },
  {
    kicker: '5.3', title: "Một vòng cho ra gì", sub: "và các carbon đi đâu",
    body: `
<p class="lede">Bản thân chu trình hầu như không tạo ATP. Sản phẩm của nó là các electron, được NADH và FADH<sub>2</sub> mang đến chuỗi hô hấp, nơi chúng có giá trị bằng phần lớn ATP mà tế bào tạo ra.</p>
<div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
<p><b>Ví dụ có lời giải.</b> Mỗi NADH có giá trị khoảng ${P.nadh} ATP trong phosphoryl hóa oxi hóa, mỗi FADH<sub>2</sub> khoảng ${P.fadh2} (Chương 6). Một vòng có giá trị ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP. Một glucose tạo 2 acetyl-CoA, nên chu trình có giá trị ${2 * M.atpPerAcetyl} ATP trên mỗi glucose, so với 2 của đường phân.</p>
<p><b>Theo dõi các carbon.</b> Hai carbon rời đi dưới dạng CO<sub>2</sub> ở bước 3 và 4 không phải là hai carbon vừa đi vào. Trong hình, các carbon acetyl (đỏ) vẫn còn sau vòng này; CO<sub>2</sub> đến từ các carbon của oxaloacetate (màu mực). Các carbon acetyl chỉ mất đi ở những vòng sau. Qua nhiều vòng, mọi carbon của acetyl-CoA đều bị oxi hóa, nhưng không có vòng đơn lẻ nào tạo oxaloacetate từ acetyl-CoA.</p>
<p>Vì chu trình trả lại oxaloacetate của nó, một lượng nhỏ oxaloacetate có thể xử lí bất kì lượng acetyl-CoA nào: nó có tính <b>xúc tác</b>. Các chất trung gian bị rút ra cho sinh tổng hợp (α-ketoglutarate thành glutamate, oxaloacetate thành aspartate, succinyl-CoA thành heme) phải được bổ sung, xem trang 5.5.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Các carbon acetyl vẫn còn sau vòng này",
  },
  {
    kicker: '5.4', title: "Tính toán năng lượng của chu trình", sub: "một bước đi lên dốc, được bước kế tiếp kéo theo",
    body: `
<p class="lede">Hầu hết các bước chạy xuống dốc, nhưng bước cuối, từ malate thành oxaloacetate, lại dốc lên mạnh trong điều kiện chuẩn. Dù vậy chu trình vẫn tiếp tục quay.</p>
<table class="data">
<tr><th>bước</th><th>enzyme</th><th>Δ<i>G</i>′° (kJ/mol)</th></tr>
${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
</table>
<p>Bước 8, malate dehydrogenase, có Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol. Trong tế bào nó vẫn đi theo chiều thuận vì citrate synthase, bước 1, lấy oxaloacetate đi nhanh như nó được tạo ra, với Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol. Nồng độ oxaloacetate trong ti thể luôn dưới một micromol, làm <i>RT</i> ln <i>Q</i> của bước 8 lớn và âm.</p>
<p>Đó là quy tắc chung: các bước của một con đường chuyển hóa không cần mỗi bước đều thuận lợi, chỉ cần Δ<i>G</i> thực tế của mỗi bước trong tế bào thuận lợi, và điều đó có thể đạt được bằng cách kéo sản phẩm đi.</p>
<p>Với một vòng, các giá trị Δ<i>G</i>′° cộng lại thành ${f1(M.sumDG0)} kJ/mol (hai bước thành phần của aconitase được tính chung là bước 2). Những lượng giải phóng lớn xảy ra ở ba bước thực tế không thuận nghịch, và đó là nơi chu trình được điều hòa.</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "ΔG°′ của mỗi bước",
  },
  {
    kicker: '5.5', title: "Điều hòa và bổ sung", sub: "các bước được điều hòa và các phản ứng bổ sung (anaplerotic)",
    body: `
<p class="lede">Chu trình chỉ chạy nhanh bằng tốc độ chuỗi hô hấp nhận NADH của nó. Nó bị kìm lại ở các bước không thuận nghịch, và được bổ sung khi các chất trung gian bị lấy đi.</p>
<ul>
<li><b>Pyruvate dehydrogenase</b> (cánh cổng vào chu trình) bị ức chế bởi các sản phẩm của nó, acetyl-CoA và NADH, và bởi ATP. Nó cũng bị tắt bằng phosphoryl hóa bởi PDH kinase, chất được chính các tín hiệu đó hoạt hóa; PDH phosphatase, được hoạt hóa bởi Ca<sup>2+</sup> trong cơ đang hoạt động, bật nó trở lại.</li>
<li><b>Citrate synthase</b> bị ức chế bởi NADH, succinyl-CoA và chính citrate.</li>
<li><b>Isocitrate dehydrogenase</b> được hoạt hóa bởi ADP và Ca<sup>2+</sup>, bị ức chế bởi ATP.</li>
<li><b>α-Ketoglutarate dehydrogenase</b> bị ức chế bởi các sản phẩm của nó, succinyl-CoA và NADH, và được hoạt hóa bởi Ca<sup>2+</sup>.</li>
</ul>
<p>Logic ở đây: tỉ lệ NADH/NAD<sup>+</sup> hoặc ATP/ADP cao nghĩa là tế bào đủ năng lượng, và chu trình chậm lại; Ca<sup>2+</sup>, tín hiệu cho sự co cơ, làm chu trình nhanh lên trước khi ATP kịp giảm.</p>
<p><b>Anaplerosis</b> (“làm đầy lại”). Phản ứng bổ sung quan trọng nhất là <b>pyruvate carboxylase</b>: pyruvate + CO<sub>2</sub> + ATP → oxaloacetate. Acetyl-CoA hoạt hóa nó, nên khi các nhóm acetyl chất đống vì thiếu oxaloacetate để kết hợp, tế bào tạo thêm oxaloacetate.</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "Các bước được điều hòa",
  },
  {
    kicker: '5.6', title: "Chất béo nạp vào chu trình", sub: "β-oxi hóa, mỗi lần 2 carbon",
    body: `
<p class="lede">Acid béo là nhiên liệu giàu năng lượng nhất của cơ thể. Trong ti thể chúng bị cắt thành acetyl-CoA, mỗi lần 2 carbon, và mỗi vòng cũng tạo 1 FADH<sub>2</sub> và 1 NADH.</p>
<p>Đầu tiên một acid béo được <b>hoạt hóa</b> thành thioester CoA của nó trong tế bào chất, với cái giá là 2 liên kết phosphoanhydride (ATP → AMP + PP<sub>i</sub>), và được đưa vào chất nền bằng con thoi carnitine. Sau đó mỗi vòng <b>β-oxi hóa</b> gồm 4 bước: một phản ứng oxi hóa (FADH<sub>2</sub>), một phản ứng hydrat hóa, một phản ứng oxi hóa thứ hai (NADH), và sự phân cắt thiol bởi CoA, cắt ra acetyl-CoA và để lại chuỗi ngắn đi 2 carbon.</p>
<p><b>Ví dụ có lời giải: palmitate</b> (${M.PALM.n} carbon). ${M.rounds} vòng cắt nó thành ${M.rounds + 1} acetyl-CoA (vòng cuối để lại hai):</p>
<table class="data">
<tr><th></th><th>số lượng</th><th>ATP mỗi cái</th><th>ATP</th></tr>
<tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
<tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
<tr><td>acetyl-CoA, qua chu trình</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
<tr><td>hoạt hóa</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
<tr><th>tổng</th><td></td><td></td><th>${M.palmATP}</th></tr>
</table>
<p>Palmitate (khối lượng mol 256 g/mol) cho ${M.palmATP} ATP; glucose (180 g/mol) cho khoảng 32. Tính theo gram, chất béo cho lượng ATP gấp khoảng ${f1((M.palmATP / 256) / (32 / 180))} lần đường, và nó được dự trữ mà không có nước.</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "Palmitate, bị cắt thành 8 phần",
  },
];

export const PLATES = {
  pyruvate: { text: "Pyruvate, từ đường phân. Carbon carboxyl của nó rời đi dưới dạng CO₂; hai carbon còn lại trở thành nhóm acetyl (đỏ).", facts: () => [['carbons', '3']] },
  coa: { text: "Coenzyme A: một chất mang dài kết thúc bằng một thiol. Nhóm acetyl đi trên nó dưới dạng một thioester giàu năng lượng.", facts: () => [["từ vitamin", "pantothenate (B₅)"]] },
  complex: { text: "Phức hợp pyruvate dehydrogenase: E1, E2 và E3, với 5 đồng yếu tố, chuyển chất trung gian từ vị trí này sang vị trí khác.", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "NAD⁺ nhận hai electron lấy ra từ pyruvate và trở thành NADH.", facts: () => [] },
  co2: { text: "Carbon đầu tiên trong quá trình phân giải glucose bị oxi hóa hoàn toàn.", facts: () => [] },
  stations: { text: "8 chất trung gian. Oxaloacetate, được dùng ở bước 1, được tạo lại ở bước 8.", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "Khung carbon đi quanh vòng. Đỏ: hai carbon từ acetyl-CoA của vòng này. Màu mực: bốn carbon của oxaloacetate, hai trong số đó rời đi dưới dạng CO₂.", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["bước tiếp theo", M.CYCLE[k][2]]]; } },
  outputs: { text: "Mỗi vòng: 2 CO₂ (bước 3, 4), 3 NADH (bước 3, 4, 8), 1 FADH₂ (bước 6), 1 GTP (bước 5).", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "Ba bước xa trạng thái cân bằng trong chu trình, mỗi bước được điều hòa theo trạng thái năng lượng của tế bào.", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "Citrate synthase (bước 1) và malate dehydrogenase (bước 8). Độ giảm lớn của bước đầu kéo bước thứ hai đi lên dốc.", facts: () => [["bước 1", `${M.CYCLE[0][3]} kJ/mol`], ["bước 8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "Các bước còn lại, với biến thiên năng lượng tự do chuẩn của chúng.", facts: () => [["tổng của cả tám bit", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "Palmitoyl-CoA, ngắn đi 2 carbon mỗi vòng từ đầu CoA của nó.", facts: s => [["số vòng đã xong", `${M.palmDone(s.c)} of ${M.rounds}`], ["carbon còn lại", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "Acetyl-CoA được cắt ra, mỗi cái sẽ đi quanh chu trình acid citric.", facts: () => [["từ palmitate", `${M.rounds + 1}`]] },
  carriers: { text: "Một FADH₂ và một NADH mỗi vòng, cho chuỗi hô hấp.", facts: () => [["mỗi palmitate", `${M.rounds} each`], ["tổng ATP", `${M.palmATP}`]] },
};
