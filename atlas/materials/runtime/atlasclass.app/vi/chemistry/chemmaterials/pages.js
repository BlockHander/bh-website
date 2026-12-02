// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Chương 10", title: "Từ mô hình đến vật liệu", sub: "liên kết trên một tam giác, và những gì nó tạo ra",
    body: `
      <p class="lede">Liên kết ion, cộng hóa trị và kim loại là các mô hình, các giới hạn lý tưởng hóa. Các chất thật nằm ở đâu đó giữa chúng, và vị trí của một chất giải thích cách nó hoạt động như một vật liệu.</p>
      <p>Hình là một bản đồ của vùng trung gian đó: <b>tam giác liên kết</b>. Vị trí của mỗi chất được tìm từ hai số, trung bình độ âm điện của các nguyên tố của nó và hiệu giữa chúng. Dấu chấm đỏ đi từ muối đến đồng thau.</p>
      <p>Chương này, cho IB Chemistry, đọc tam giác, liên hệ liên kết với tính chất, rồi chuyển sang hai loại vật liệu được chế tạo có chủ đích: hợp kim, trộn các kim loại, và polymer, các chuỗi dài được tạo từ các phân tử nhỏ, bằng cộng và (HL) bằng ngưng tụ.</p>
`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Tam giác liên kết",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học", title: "Tam giác liên kết", sub: "một dải liên tục, không phải ba ô riêng",
    body: `
      <p class="lede">Liên kết được mô tả tốt nhất như một chuỗi liên tục. Liên kết ion, cộng hóa trị và kim loại là ba giới hạn của nó, và phần lớn các chất nằm giữa chúng.</p>
      <ul><li><b>Ion:</b> electron được chuyển; một mạng tinh thể gồm các ion. Các nguyên tố có độ âm điện rất khác nhau: một kim loại và một phi kim.</li>
      <li><b>Cộng hóa trị:</b> electron được dùng chung theo cặp giữa các nguyên tử. Các phi kim, có độ âm điện cao và tương tự nhau.</li>
      <li><b>Kim loại:</b> electron không định chỗ trên một mạng tinh thể các cation. Các kim loại, có độ âm điện thấp và tương tự nhau.</li></ul>
      <p><b>Tam giác liên kết</b> (tam giác van Arkel–Ketelaar) đặt một chất hai thành phần theo hai tọa độ, cả hai đều từ độ âm điện χ của hai nguyên tố của nó:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>Các đỉnh của nó là các cực trị. Dưới bên trái: caesium, nguyên tố có độ âm điện thấp nhất (${f(M.TRI.lo, 1)}), liên kết kim loại thuần túy. Dưới bên phải: fluorine, cao nhất (${f(M.TRI.hi, 1)}), liên kết cộng hóa trị thuần túy trong F<sub>2</sub>. Ở trên cùng, caesium fluoride, hiệu lớn nhất có thể (${f(M.TOP[1], 1)}), mang tính ion nhất.</p>
      <p>Đi lên, liên kết càng mang tính ion; dọc theo đáy, nó đi từ kim loại đến cộng hóa trị. Các vùng chuyển dần sang nhau: liên kết cộng hóa trị phân cực lấp đầy dải giữa. Các đường trong hình (ion ở trên Δχ ≈ ${f(M.ZONE.ionic, 1)}) chỉ là một công cụ hỗ trợ đọc.</p>
`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "Ba giới hạn, một bản đồ",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học", title: "Xác định vị trí của một chất", sub: "hai độ âm điện, một điểm",
    body: `
      <p class="lede">Để đặt một hợp chất hai thành phần, tra độ âm điện của mỗi nguyên tố (sổ tay dữ liệu cho chúng đến một chữ số thập phân), rồi tìm trung bình và hiệu của chúng.</p>
      <p><b>Ví dụ.</b> Sodium chloride: χ(Na) = ${f(M.EN.Na, 1)}, χ(Cl) = ${f(M.EN.Cl, 1)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>Ở vị trí cao trong tam giác: ion.</p>
      <p><b>Ví dụ.</b> Aluminium chloride: trung bình (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}, Δχ = ${f(AlCl.d, 1)}. Một kim loại và một phi kim, nhưng nó nằm trong dải cộng hóa trị phân cực, và quả thực AlCl<sub>3</sub> thăng hoa ở nhiệt độ thấp và tạo thành các phân tử Al<sub>2</sub>Cl<sub>6</sub>: nó hoạt động như một chất cộng hóa trị, không phải chất ion.</p>
      <table class="data">
        <tr><th>chất</th><th>χ trung bình</th><th>Δχ</th><th>vùng</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>Với một nguyên tố, hiệu bằng 0 và nó nằm trên cạnh đáy. Một hợp kim như đồng thau (${CuZn.f}) nằm thấp ở bên trái: trung bình ${f(CuZn.avg, 2)}, Δχ ${f(CuZn.d, 1)}, kim loại.</p>
`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Trung bình theo chiều ngang, hiệu số theo chiều dọc",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học", title: "Tính chất từ liên kết", sub: "vì sao muối nóng chảy và đồng dẫn điện",
    body: `
      <p class="lede">Tính chất của một vật liệu xuất phát từ liên kết và cấu trúc của nó: cái gì giữ các hạt của nó lại với nhau, và có thứ gì trong nó tự do mang điện tích hay không.</p>
      <table class="data">
        <tr><th>chất</th><th>liên kết và cấu trúc</th><th>nhiệt độ nóng chảy (°C)</th><th>dẫn điện ở thể rắn</th><th>ở thể lỏng</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Cộng hóa trị phân tử</b> (I<sub>2</sub>): liên kết mạnh bên trong mỗi phân tử, lực liên phân tử yếu giữa chúng. Nhiệt độ nóng chảy thấp, dễ bay hơi; không có ion hay electron tự do, nên không dẫn điện.</li>
      <li><b>Ion</b> (NaCl): lực hút tĩnh điện mạnh qua toàn bộ mạng tinh thể. Nhiệt độ nóng chảy cao; giòn. Các ion không thể di chuyển ở thể rắn, nên nó chỉ dẫn điện khi nóng chảy hoặc hòa tan.</li>
      <li><b>Kim loại</b> (Cu): các cation trong một biển electron không định chỗ. Dẫn điện ở thể rắn và thể lỏng; dễ dát mỏng và dễ kéo sợi.</li>
      <li><b>Mạng cộng hóa trị</b> (SiO<sub>2</sub>): mỗi nguyên tử được giữ bằng các liên kết cộng hóa trị mạnh trong một cấu trúc khổng lồ. Nhiệt độ nóng chảy rất cao, cứng, không tan, không dẫn điện.</li></ul>
      <p>Trong hình, cả bốn được nung cùng nhau. Iodine nóng chảy đầu tiên ở ${sol('iodine').mp} °C, sodium chloride ở ${sol('salt').mp} °C (và bóng đèn của nó sáng: các ion giờ tự do di chuyển), đồng ở ${sol('copper').mp} °C (bóng đèn của nó sáng suốt từ đầu), và silicon dioxide chỉ ở ${sol('silica').mp} °C.</p>
      <p>Vật liệu thường được chọn theo cách này: một vị trí trong tam giác dự đoán các tính chất mà một ứng dụng cần.</p>
`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "Bốn chất rắn được nung cùng nhau",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học", title: "Hợp kim", sub: "trộn các kim loại để thay đổi tính chất của chúng",
    body: `
      <p class="lede">Một <b>hợp kim</b> là một hỗn hợp của một kim loại với các kim loại khác hoặc với các phi kim. Liên kết kim loại giữ nó lại với nhau, cùng các electron không định chỗ, nên nó vẫn dẫn điện; nhưng tính chất của nó khác với kim loại tinh khiết.</p>
      <p>Trong một kim loại tinh khiết, các cation đều cùng kích thước, xếp thành các lớp đều đặn. Một lực có thể làm một lớp trượt qua lớp khác mà không phá vỡ liên kết kim loại: kim loại dễ dát mỏng và dễ kéo sợi, nhưng mềm.</p>
      <p>Các nguyên tử có kích thước khác, trong một hợp kim, làm biến dạng các lớp. Một lớp không còn trượt mượt mà qua lớp kế tiếp: cùng một lực đẩy chỉ làm nó di chuyển một chút. Vì vậy hợp kim thường <b>cứng hơn và bền hơn</b> kim loại chính của chúng. Một số cũng chống ăn mòn tốt hơn, và nhiều hợp kim nóng chảy trong một khoảng nhiệt độ, thường thấp hơn kim loại tinh khiết.</p>
      <table class="data">
        <tr><th>hợp kim</th><th>làm từ</th><th>dùng để</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>Các nguyên tử thêm vào có thể thay thế một số nguyên tử của chính kim loại (zinc, bán kính ${M.RAD.Zn} pm, cho đồng, ${M.RAD.Cu} pm, trong đồng thau) hoặc, nếu chúng nhỏ hơn nhiều, nằm vừa trong các khe giữa chúng (carbon, ${M.RAD.C} pm, giữa các nguyên tử sắt, ${M.RAD.Fe} pm, trong thép). Dù cách nào các lớp cũng mất đi sự đều đặn.</p>
`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "Các lớp trượt, các lớp bị kẹt",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học", title: "Polymer", sub: "những chuỗi dài gồm các đơn vị lặp lại",
    body: `
      <p class="lede">Một <b>polymer</b> là một phân tử rất lớn, một đại phân tử, được tạo từ nhiều phân tử nhỏ gọi là <b>monomer</b> nối với nhau bằng các liên kết cộng hóa trị. Phần của chuỗi lặp lại là <b>đơn vị lặp lại</b>.</p>
      <p>Các polymer tự nhiên gồm protein (từ amino acid), tinh bột và cellulose (từ glucose) và DNA. Các polymer tổng hợp, tức chất dẻo, gồm poly(ethene), PVC, nylon và polyester.</p>
      <p>Một mẫu polymer là hỗn hợp các chuỗi có độ dài khác nhau, nên khối lượng phân tử tương đối của nó là một giá trị trung bình.</p>
      <p><b>Ví dụ.</b> Poly(ethene) được tạo từ ethene, C<sub>2</sub>H<sub>4</sub>, <i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}. Một chuỗi có <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} chứa khoảng</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>Các chuỗi dài, rối được giữ với nhau bằng lực liên phân tử cho chất dẻo những tính chất hữu ích: khối lượng riêng thấp, độ bền, tính dẻo, khả năng chống hóa chất và ăn mòn, và cách điện.</p>
      <p>Cũng sự ổn định đó là một vấn đề: phần lớn polymer tổng hợp không phân hủy sinh học. Chúng tồn tại hàng thế kỷ trong bãi chôn lấp và đại dương, và đốt chúng có thể giải phóng khí độc. Giảm sử dụng, tái sử dụng và tái chế chúng (phân loại theo các mã nhận dạng nhựa) đều có ích.</p>
`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "Các monomer nối thành một chuỗi",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học", title: "Polymer cộng hợp", sub: "các alkene mở liên kết đôi của chúng",
    body: `
      <p class="lede">Các monomer có liên kết đôi carbon–carbon có thể nối với nhau mà không mất nguyên tử nào. Liên kết π của mỗi C=C mở ra, và các electron của nó tạo các liên kết σ mới với các monomer lân cận: <b>trùng hợp cộng</b>.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>Polymer không chứa liên kết đôi C=C nào: chuỗi được giữ bằng các liên kết đơn C–C, và mọi nguyên tử của các monomer vẫn còn đó. Vì vậy đơn vị lặp lại có cùng các nguyên tử, và cùng <i>M</i><sub>r</sub>, với monomer.</p>
      <table class="data">
        <tr><th>monomer</th><th>nhóm thế X trên CH<sub>2</sub>=CHX</th><th>polymer</th><th>công dụng</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>Trong hình, ba phân tử ethene (ở trên) và ba phân tử chloroethene (ở dưới) trùng hợp: mỗi liên kết π (màu đỏ) mở ra, liên kết C–C dài ra từ ${f(1.34, 2)} Å đến ${f(1.54, 2)} Å, và các liên kết mới nối các monomer.</p>
`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "Ethene trùng hợp",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học", title: "Đơn vị lặp lại và monomer", sub: "đọc một polymer theo chiều ngược lại",
    body: `
      <p class="lede">Đơn vị lặp lại của một polymer cộng dài hai nguyên tử carbon, hai nguyên tử đã nối đôi trong monomer, cùng với mọi nhóm thế của chúng. Nó được vẽ trong ngoặc với các liên kết với phần còn lại của chuỗi cắt ngang ngoặc, và chỉ số dưới <i>n</i>.</p>
      <p><b>Từ monomer đến polymer.</b> Vẽ monomer với C=C nằm ngang và các nhóm thế ở trên và dưới. Biến liên kết đôi thành liên kết đơn, thêm một liên kết ra ở mỗi đầu, và đặt trong ngoặc.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>Từ polymer đến monomer.</b> Tìm một đoạn hai carbon của mạch chính lặp lại, lấy nó ra cùng các nhóm thế của nó, và đặt lại liên kết đôi giữa hai carbon. Một chuỗi –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– đến từ propene, CH<sub>2</sub>=CHCH<sub>3</sub>.</p>
      <p><b>Ví dụ.</b> Một mẫu PVC có <i>M</i><sub>r</sub> trung bình là ${M.PVC_MR.toLocaleString('en-US')}. Chloroethene, C<sub>2</sub>H<sub>3</sub>Cl, có <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}, nên mỗi chuỗi chứa trung bình ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} đơn vị lặp lại.</p>
      <p>Các nhóm thế khác nhau cho tính chất khác nhau: các liên kết C–Cl phân cực của PVC hút các chuỗi lân cận mạnh hơn các chuỗi của poly(ethene) hút nhau, nên PVC cứng hơn và cứng vững hơn.</p>
`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "Chloroethene trùng hợp",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học HL", title: "Polymer ngưng tụ: polyester", sub: "mỗi mắt xích tách ra một phân tử nhỏ",
    body: `
      <p class="lede">Trong <b>trùng ngưng</b>, các monomer có hai nhóm chức mỗi monomer nối đầu với đầu, và mỗi mắt xích mới giải phóng một phân tử nhỏ, thường là nước (hoặc HCl, từ một acyl chloride).</p>
      <p>Mỗi monomer phải có một nhóm chức ở <i>cả hai</i> đầu, để chuỗi có thể tiếp tục phát triển theo cả hai hướng.</p>
      <p>Một <b>polyester</b> được tạo từ một <b>acid dicarboxylic</b> và một <b>diol</b>. Nhóm –COOH của acid và nhóm –OH của alcohol phản ứng: acid mất OH, alcohol mất H, và chúng cùng rời đi dưới dạng nước, trong khi một <b>liên kết ester</b> –COO– nối các monomer.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Ví dụ.</b> PET, dùng cho chai nước uống và sợi polyester, được tạo từ benzene-1,4-dicarboxylic acid (<i>M</i><sub>r</sub> ${f(M.TPA, 2)}) và ethane-1,2-diol (<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}). Mỗi đơn vị lặp lại được tạo ra cùng với sự mất hai phân tử nước:</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>Không như polymer cộng, đơn vị lặp lại có ít nguyên tử hơn các monomer đã tạo ra nó.</p>
`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "Một liên kết ester, và nước",
  },
  {
    kicker: "Cấu trúc 2.4 · IB Hóa học HL", title: "Polyamide và sự thủy phân", sub: "các liên kết amide, được tạo ra và bị phá vỡ",
    body: `
      <p class="lede">Một <b>polyamide</b> được tạo từ một acid dicarboxylic và một <b>diamine</b>. Nhóm –COOH và nhóm –NH<sub>2</sub> phản ứng, mất nước, tạo thành một <b>liên kết amide</b> –CONH–.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Ví dụ.</b> Nylon-6,6 được tạo từ hexanedioic acid (<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}) và hexane-1,6-diamine (<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}); mỗi chất có sáu nguyên tử carbon, do đó có tên như vậy. Đơn vị lặp lại của nó có <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}, nên một chuỗi có <i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')} chứa khoảng ${f(M.NYLON_N, 0)} đơn vị như vậy.</p>
      <p>Các liên kết hydrogen giữa N–H của một chuỗi và C=O của chuỗi kế tiếp làm polyamide bền: nylon cho dây thừng và vải, Kevlar (với các vòng benzene trong chuỗi) cho áo giáp bảo hộ.</p>
      <p>Protein là các polyamide tự nhiên: các amino acid nối với nhau bằng các liên kết amide (peptide). Tinh bột và cellulose là các polymer trùng ngưng của glucose.</p>
      <p>Trùng ngưng có thể đảo ngược. <b>Thủy phân</b>, thêm nước vào mỗi mắt xích, thường với một acid hoặc kiềm hoặc một enzyme, bẻ một polyester hoặc polyamide trở lại thành các monomer của nó. Hình chạy quá trình này ở cuối mỗi vòng lặp. Đó là cách protein được tiêu hóa, và là lý do các polymer trùng ngưng có thể bị phân hủy dễ hơn các polymer cộng.</p>
`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "Một liên kết amide, được tạo ra và bị thủy phân",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "Tam giác liên kết van Arkel–Ketelaar. Ngang: độ âm điện trung bình của hai nguyên tố. Dọc: hiệu của chúng.", facts: () => [["dưới cùng bên trái", `Cs (χ ${f(M.TRI.lo, 1)}): kim loại`], ["dưới cùng bên phải", `F (χ ${f(M.TRI.hi, 1)}): cộng hóa trị`], ['top', `CsF (Δχ ${f(M.TOP[1], 1)}): ion`]] },
  ionicZone: { text: "Hiệu độ âm điện lớn: electron được chuyển, tạo ra các ion trong một mạng tinh thể.", facts: () => [['roughly', `Δχ trên ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: "Trung bình thấp và hiệu nhỏ: hai kim loại, hoặc một. Các electron không định chỗ trên một mạng tinh thể các cation.", facts: () => [['roughly', `trung bình dưới ${f(M.ZONE.split, 1)}, Δχ dưới ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: "Trung bình cao và hiệu nhỏ: các phi kim dùng chung cặp electron.", facts: () => [['roughly', `trung bình trên ${f(M.ZONE.split, 1)}, Δχ dưới ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: "Bảy chất, mỗi chất được đặt theo hai nguyên tố của nó.", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "Chất mà dấu đánh dấu đang nằm ở đó.", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["χ trung bình", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "Giới hạn ion: các cation và anion trong một mạng tinh thể, được giữ bằng lực hút tĩnh điện theo mọi hướng.", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "Giới hạn kim loại: các cation trong một biển electron không định chỗ không thuộc về nguyên tử nào.", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "Giới hạn cộng hóa trị: một cặp electron được dùng chung đều giữa hai nguyên tử giống hệt nhau.", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "Một bếp điện dưới cả bốn mẫu, nhiệt độ của nó tăng và giảm.", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}: ${S.type}. Bóng đèn sáng khi nó dẫn điện.`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["nhiệt độ nóng chảy", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["hiện đang dẫn điện", yes(M.conducts(S, T))]]; } }])),
  force: { text: "Cùng một lực lên các lớp trên cùng của cả hai mẫu.", facts: () => [] },
  pure: { text: "Một kim loại tinh khiết: các cation giống hệt nhau trong các lớp đều đặn. Khi bị đẩy, các lớp trượt lên nhau và liên kết kim loại tái tạo: dễ dát mỏng và dễ kéo sợi.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "Một hợp kim: các nguyên tử có kích thước khác (màu xanh lam) làm biến dạng các lớp, nên chúng không dễ trượt qua nhau. Cứng hơn và bền hơn.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "Một polymer: các monomer nối thành một chuỗi dài bằng các liên kết cộng hóa trị.", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["số monomer đã nối", `${n}`], ["Mr (dưới dạng poli(eten))", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "Các monomer: những phân tử nhỏ (ở đây là ethene, CH₂=CH₂) chờ nối vào một chuỗi.", facts: () => [["Mr của eten", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "Liên kết π của mỗi liên kết đôi C=C. Trong trùng hợp cộng nó bị phá vỡ, và các electron của nó tạo các liên kết mới giữa các monomer.", facts: s => [["liên kết π còn lại", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "Các liên kết σ C–C mới nối mỗi monomer với monomer kế tiếp.", facts: () => [["độ dài C–C", "1.54 Å"], ["độ dài C=C", "1.34 Å"]] },
  repeat: { text: "Đơn vị lặp lại: hai carbon của một monomer cùng các nhóm thế của chúng, đặt trong ngoặc, với các liên kết với chuỗi cắt ngang ngoặc.", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "Eten trùng hợp thành poli(eten).", facts: () => [["Mr của monomer", f(M.M_ETHENE, 2)], ["Mr của đơn vị lặp lại", f(M.M_ETHENE, 2)]] },
  pvc: { text: "Chloroethene (vinyl chloride) trùng hợp thành PVC.", facts: () => [["Mr của monomer", f(M.M_VC, 2)], ["Mr của đơn vị lặp lại", f(M.M_VC, 2)]] },
  water: { text: "OH của acid và một H từ alcohol hoặc amine cùng rời đi dưới dạng một phân tử nước: một phản ứng ngưng tụ.", facts: s => [["nước tách ra", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "chưa"], ["Mr của nước", f(M.M_WATER, 2)]] },
  links: { text: "Các mắt xích mà sự ngưng tụ tạo ra: liên kết ester –COO– trong polyester, liên kết amide –CONH– trong polyamide. Thủy phân bẻ chúng ra lần nữa.", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "không được tạo thành"]] },
  ester: { text: "Một acid dicarboxylic (màu xám) và một diol (màu trắng) tạo thành một liên kết ester.", facts: () => [["Mr của đơn vị lặp lại của PET", f(M.PET_UNIT, 2)]] },
  amide: { text: "Một acid dicarboxylic (màu xám) và một diamine (màu trắng) tạo thành một liên kết amide.", facts: () => [["Mr của đơn vị lặp lại của nylon-6,6", f(M.NYLON_UNIT, 2)]] },
};
