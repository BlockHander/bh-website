// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Cấu trúc và chức năng của tế bào", sub: "các ngăn và màng",
    body: `
      <p class="lede">Mọi sinh vật đều được cấu tạo từ tế bào, và mỗi tế bào là một túi nước và các chất hóa học, được màng ngăn cách với thế giới bên ngoài.</p>
      <p>Hình là một tế bào động vật được cắt mở. Bên trong <b>màng sinh chất</b> là <b>tế bào chất</b>, và trong tế bào nhân thực như thế này có các <b>bào quan</b>: những ngăn có màng riêng, mỗi ngăn đảm nhiệm một việc.</p>
      <p>Các túi màu xanh lam mang protein mới tổng hợp từ lưới nội chất đến bộ máy Golgi rồi đến màng, nơi nó rời khỏi tế bào.</p>
      <p>Chương này gọi tên các bào quan và chức năng của chúng, giải thích vì sao tế bào luôn nhỏ, rồi theo dõi màng: nó được cấu tạo từ gì, cái gì đi qua nó và bằng cách nào, nước di chuyển ra sao, và chính các bào quan có nguồn gốc từ đâu.</p>
    `,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: "Một tế bào động vật, cắt bỏ một phần",
  },
  {
    kicker: '2.1', title: "Các thành phần của tế bào", sub: "ribosome và hệ thống nội màng",
    body: `
      <p class="lede">Các bào quan phân chia công việc của tế bào nhân thực. Sinh vật nhân sơ, gồm vi khuẩn và vi khuẩn cổ, không có nhân và không có bào quan có màng bao bọc, nhưng mọi tế bào đều có màng sinh chất, tế bào chất, DNA và ribosome.</p>
      <p><b>Ribosome</b> tổng hợp protein. Mỗi ribosome gồm rRNA và protein, không có màng. Chúng có ở mọi dạng sống, một dấu hiệu của nguồn gốc chung. <b>Ribosome tự do</b> tổng hợp protein cho dịch bào; ribosome gắn trên lưới nội chất tổng hợp protein cho màng, cho bào quan và để xuất ra ngoài.</p>
      <p><b>Hệ thống nội màng</b> là tập hợp các màng được liên kết với nhau bằng túi vận chuyển: màng nhân, lưới nội chất, bộ máy Golgi, lysosome, không bào và màng sinh chất.</p>
      <table class="data">
        <tr><th>bào quan</th><th>chức năng</th></tr>
        <tr><td>nhân</td><td>chứa DNA; có màng kép, gọi là màng nhân</td></tr>
        <tr><td>lưới nội chất hạt</td><td>hệ màng có ribosome gắn trên đó: tổng hợp, cuộn gấp và vận chuyển protein</td></tr>
        <tr><td>lưới nội chất trơn</td><td>không có ribosome: tổng hợp lipid, khử độc</td></tr>
        <tr><td>bộ máy Golgi</td><td>biến đổi hóa học protein (chẳng hạn gắn thêm carbohydrate), phân loại và đóng gói chúng</td></tr>
      </table>
      <p>Vậy một protein để xuất ra ngoài đi theo con đường ${M.ROUTE.join(' → ')}, được vận chuyển giữa các bào quan bằng túi vận chuyển.</p>
      <table class="data">
        <tr><th></th><th>kích thước điển hình</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
    `,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: "Con đường nội màng",
  },
  {
    kicker: '2.1', title: "Ti thể, lục lạp, lysosome và không bào", sub: "năng lượng, dự trữ và tái chế",
    body: `
      <p class="lede">Tế bào thực vật có đủ các bào quan của tế bào động vật, trừ lysosome (phần lớn), và có thêm lục lạp, một không bào trung tâm lớn và thành tế bào.</p>
      <p><b>Ti thể</b> có màng kép: màng ngoài nhẵn và màng trong gấp nếp, các nếp gấp đó là <b>mào</b>. Chúng tạo ra phần lớn ATP của tế bào nhờ hô hấp tế bào (chương 3).</p>
      <p><b>Lục lạp</b>, có ở thực vật và tảo, cũng có màng kép. Bên trong là các chồng túi màng, gọi là <b>thylakoid</b>, nằm trong một chất lỏng gọi là <b>chất nền</b> (stroma). Chúng thu năng lượng ánh sáng trong quang hợp.</p>
      <p><b>Lysosome</b> là các túi màng chứa enzyme thủy phân. Chúng tiêu hóa những gì tế bào đưa vào, tái chế các bộ phận đã hỏng, và tham gia vào <b>quá trình chết theo chương trình của tế bào</b> (apoptosis).</p>
      <p><b>Không bào</b> dự trữ và giải phóng nước, ion, đại phân tử và chất thải.</p>
      <table class="data">
        <tr><th></th><th>tế bào thực vật</th><th>tế bào động vật</th></tr>
        <tr><td>số lượng</td><td>thường một, ở giữa</td><td>nhiều, nhỏ</td></tr>
        <tr><td>kích thước</td><td>lớn: thường chiếm phần lớn tế bào</td><td>nhỏ</td></tr>
        <tr><td>chức năng chính</td><td>chứa nước: áp suất của nó giữ cho tế bào căng (sức trương)</td><td>dự trữ, vận chuyển, tiêu hóa</td></tr>
      </table>
      <p>Trong hình, không bào chiếm ${pct(M.VAC_SHARE)} tế bào, còn lục lạp và ti thể di chuyển theo dòng tế bào chất quanh nó: đó là <b>dòng chảy tế bào chất</b>.</p>
    `,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: "Một tế bào thực vật",
  },
  {
    kicker: '2.2', title: "Vì sao tế bào nhỏ", sub: "diện tích bề mặt so với thể tích",
    body: `
      <p class="lede">Tế bào trao đổi thức ăn, oxygen, chất thải và nhiệt qua bề mặt, nhưng nhu cầu về chúng lại tăng theo thể tích. Khi tế bào lớn lên, thể tích tăng nhanh hơn diện tích bề mặt.</p>
      <p>Với một hình lập phương cạnh <i>s</i>:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>cạnh (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>diện tích bề mặt (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>thể tích (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>S:V (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>Tăng gấp đôi cạnh thì diện tích bề mặt tăng 4 lần nhưng thể tích tăng 8 lần, nên tỉ số giảm một nửa.</p>
      <p><b>Hình cầu.</b> ${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}. Một tế bào có bán kính ${M.SPH.r1} µm có S:V = ${num(M.sphRatio(M.SPH.r1))} µm⁻¹; ở ${M.SPH.r2} µm, tỉ số là ${num(M.sphRatio(M.SPH.r2))} µm⁻¹, tức là mỗi đơn vị thể tích chỉ có một nửa diện tích bề mặt.</p>
      <p>Cắt một hình lập phương cạnh ${M.SPLIT.big} thành ${M.SPLIT_N} hình lập phương cạnh ${M.SPLIT.small}: thể tích không đổi, diện tích bề mặt tăng ${M.SPLIT_GAIN} lần. Tế bào phân chia, dẹt ra hoặc gấp màng của mình (vi nhung mao, lông hút) để giữ tỉ số này cao; các sinh vật lớn tạo ra những bề mặt trao đổi như phế nang và nhung mao ruột.</p>
      <p>Tỉ số này còn quyết định sự mất nhiệt. Một động vật nhỏ có nhiều bề mặt hơn trên mỗi gam, mất nhiệt nhanh hơn, nên có tốc độ trao đổi chất trên mỗi gam cao hơn động vật lớn.</p>
    `,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: "Diện tích bề mặt và thể tích",
  },
  {
    kicker: '2.3', title: "Mô hình khảm động", sub: "một lớp lipid với các protein trôi nổi",
    body: `      <p class="lede">Màng sinh chất là một <b>lớp kép phospholipid</b> có các protein gắn xen vào và các carbohydrate gắn ở mặt ngoài.</p>
      <p>Phospholipid có tính <b>lưỡng cực</b> (amphipathic): một đầu phosphate ưa nước và hai đuôi acid béo kị nước. Trong nước, chúng tạo thành hai lớp, đầu hướng ra nước ở mỗi bên, đuôi giấu ở giữa.</p>
      <p>Protein màng cũng sắp xếp theo quy tắc đó. <b>Protein xuyên màng</b> nằm xuyên qua lớp kép: các amino acid không phân cực (kị nước) của chúng hướng về đuôi lipid, còn các amino acid phân cực và mang điện (ưa nước) hướng về phía nước. <b>Protein ngoại vi</b> bám lỏng lẻo vào một bề mặt.</p>
      <p>Màng có tính <b>lỏng</b>: lipid và hầu hết protein trôi theo chiều ngang, như hình cho thấy. Việc một lipid lật từ lớp này sang lớp kia là hiếm. Các protein nằm rải rác giữa lipid tạo nên tính <b>khảm</b>.</p>
      <p><b>Cholesterol</b>, nằm trong số các lipid của tế bào động vật có xương sống, điều hòa độ lỏng: nó giữ màng ổn định khi ấm và ngăn màng xếp chặt đặc lại khi lạnh.</p>
      <p><b>Glycoprotein</b> và <b>glycolipid</b> mang các chuỗi carbohydrate ngắn ở mặt ngoài, dùng để nhận diện tế bào.</p>`,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: "Mô hình khảm động",
  },
  {
    kicker: '2.4', title: "Tính thấm chọn lọc", sub: "lõi kỵ nước quyết định",
    body: `      <p class="lede">Màng cho một số chất đi qua mà không cho các chất khác. Rào cản là phần giữa kị nước của lớp kép.</p>
      <table class="data">
        <tr><th>phân tử</th><th>loại</th><th>qua được lớp kép</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>Các phân tử nhỏ không phân cực (O<sub>2</sub>, CO<sub>2</sub>, N<sub>2</sub>) hòa tan trong các đuôi và đi thẳng qua. Nước đủ nhỏ để thấm qua, nhưng phần lớn đi qua kênh protein. Các phân tử phân cực lớn và ion, được bao quanh bởi lớp vỏ nước, không thể vào phần lõi không phân cực: chúng cần <b>protein vận chuyển</b>.</p>
      <p>Vì vậy tế bào kiểm soát chất đi qua bằng các protein mà nó đặt vào màng, và có thể giữ bên trong khác với bên ngoài.</p>
      <p><b>Thành tế bào.</b> Thực vật, nấm và hầu hết sinh vật nhân sơ có thành bên ngoài màng sinh chất: cellulose ở thực vật, chitin ở nấm, peptidoglycan ở vi khuẩn. Thành tạo hình dạng và nâng đỡ, là một rào cản bổ sung với một số chất, và chống lại áp suất của nước đi vào, nhờ đó tế bào không bị vỡ (ly giải do thẩm thấu).</p>`,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: "Những gì đi qua lớp kép trần",
  },
  {
    kicker: '2.5', title: "Vận chuyển qua màng", sub: "thụ động, chủ động và theo khối",
    body: `      <p class="lede">Một chất đi qua màng hoặc theo chiều gradient nồng độ, không tốn năng lượng, hoặc ngược chiều gradient, phải tốn năng lượng.</p>
      <p><b>Vận chuyển thụ động</b> là sự di chuyển thực của phân tử từ nơi nồng độ cao đến nơi nồng độ thấp, không cần năng lượng trao đổi chất. Phân tử đi qua cả hai chiều (đỏ, bên trái), nhưng nhiều phân tử đi từ phía đông hơn, nên dòng thực đi xuống theo gradient cho đến khi nồng độ cân bằng. Sự khuếch tán qua lớp kép và khuếch tán tăng cường qua protein (2.6) đều là thụ động.</p>
      <p><b>Vận chuyển chủ động</b> đưa phân tử từ nơi nồng độ thấp đến nơi nồng độ cao. Nó cần năng lượng cung cấp trực tiếp, thường từ ATP, và một protein vận chuyển: bơm (xanh lam, ở giữa). Bơm sodium–potassium (2.8) là ví dụ cần nhớ.</p>
      <p>Tính thấm chọn lọc cùng với vận chuyển chủ động là cách tế bào tạo và duy trì các <b>gradient nồng độ</b> qua màng.</p>
      <p>Các phân tử và hạt lớn đi theo khối, trong túi, và việc đó cũng tốn năng lượng. Trong <b>xuất bào</b>, túi hòa vào màng sinh chất và giải phóng nội dung ra ngoài: đây là cách tế bào tiết các protein như hormone. Trong <b>nhập bào</b>, màng gấp vào quanh vật chất và thắt lại thành túi: <b>thực bào</b> (hạt, cả tế bào), <b>ẩm bào</b> (chất lỏng), <b>nhập bào qua trung gian thụ thể</b> (các phân tử đặc hiệu gắn vào thụ thể).</p>`,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: "Xuôi dốc, ngược dốc và theo khối",
  },
  {
    kicker: '2.6', title: "Khuếch tán có hỗ trợ", sub: "xuôi dốc, qua protein",
    body: `      <p class="lede">Ion và các phân tử phân cực lớn cần một protein màng để đi qua. Khi chúng di chuyển xuôi gradient qua protein đó, đó là <b>khuếch tán tăng cường</b>: thụ động, không cần ATP.</p>
      <p><b>Protein kênh</b> tạo thành các lỗ. Các ion mang điện, gồm Na<sup>+</sup> và K<sup>+</sup>, cần kênh để đi qua. Nhiều kênh chỉ cho một loại ion đi qua: trong hình, kênh K<sup>+</sup> cho K<sup>+</sup> (xanh lam) đi ra, xuôi gradient, nhưng không cho Na<sup>+</sup> (đỏ). Nhiều kênh có <b>cổng</b>, chỉ mở khi có tín hiệu.</p>
      <p><b>Aquaporin</b> là kênh dành cho nước. Một lượng lớn nước đi qua màng qua chúng, từng phân tử một, theo cơ chế thẩm thấu.</p>
      <p><b>Protein mang</b> gắn một phân tử như glucose ở một phía, đổi hình dạng và nhả nó ở phía bên kia. Di chuyển xuôi gradient theo cách này vẫn là thụ động.</p>
      <p>Vì ion mang điện tích, sự di chuyển của chúng qua kênh có thể làm một phía màng dương hơn phía kia: màng trở nên <b>phân cực</b>.</p>`,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: "Kênh K⁺ và aquaporin",
  },
  {
    kicker: '2.7', title: "Tính trương và thế nước", sub: "nước di chuyển theo hướng nào",
    body: `      <p class="lede"><b>Thẩm thấu</b> là sự khuếch tán của nước qua màng thấm chọn lọc. Nước di chuyển về phía có nhiều chất tan hơn.</p>
      <p>So với tế bào, một dung dịch là <b>nhược trương</b> (ít chất tan hơn: nước đi vào), <b>đẳng trương</b> (bằng nhau: không có dịch chuyển thực) hoặc <b>ưu trương</b> (nhiều chất tan hơn: nước đi ra). Trong hình, dung dịch bên ngoài thay đổi từ ${M.TON.lo} M đến ${M.TON.hi} M quanh mức ${M.TON.C0} M của tế bào.</p>
      <p><b>Thế nước</b>, Ψ, biểu diễn điều này bằng số. Nước di chuyển từ Ψ cao hơn đến Ψ thấp hơn.</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> là hằng số ion hóa (1 với sucrose, 2 với NaCl), <i>C</i> là nồng độ mol, <i>R</i> = ${R} L·bar/(mol·K), <i>T</i> tính bằng kelvin. Nước tinh khiết trong cốc hở có Ψ = 0; chất tan làm Ψ<sub>s</sub> âm; áp suất Ψ<sub>p</sub> làm Ψ tăng.</p>
      <p><b>Ví dụ.</b> Một dung dịch sucrose ${M.BATH.C} M, hở với không khí, ở ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>Một tế bào thực vật có Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar và Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar thì có Ψ = ${f(M.PCELL_PSI, 1)} bar. Đặt vào dung dịch này, nó mất nước: ${f(M.PCELL_PSI, 1)} cao hơn ${f(M.BATH_PSI)}.</p>
      <p>Tế bào động vật không có thành: trong dung dịch nhược trương nó trương lên và có thể vỡ; trong dung dịch ưu trương nó co lại. Tế bào thực vật trong dung dịch nhược trương ép màng vào thành và trở nên <b>trương nước</b>, trạng thái khỏe mạnh của nó; trong dung dịch ưu trương, tế bào chất tách khỏi thành: <b>co nguyên sinh</b>.</p>
      <p><b>Điều hòa thẩm thấu</b> giữ cân bằng nước và chất tan: sinh vật nguyên sinh nước ngọt bơm nước ra bằng không bào co bóp; động vật điều hòa các chất tan trong máu.</p>`,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: "Tế bào trong dung dịch thay đổi",
  },
  {
    kicker: '2.8', title: "Bơm natri–kali", sub: "vận chuyển chủ động, mỗi lần một ATP",
    body: `      <p class="lede">Na<sup>+</sup>/K<sup>+</sup> ATPase đưa ${M.PUMP.na} Na<sup>+</sup> ra khỏi tế bào và ${M.PUMP.k} K<sup>+</sup> vào trong cho mỗi ATP nó dùng, cả hai đều ngược gradient.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Năng lượng chuyển thành hình dạng của bơm: ATP chuyển phosphate cuối cùng cho bơm, làm bơm đổi hình dạng và mở ra phía ngoài; khi phosphate rời đi, bơm trở lại hình dạng cũ.</p>
      <table class="data">
        <tr><th>điển hình</th><th>bên ngoài</th><th>bên trong</th></tr>
        <tr><td>Na<sup>+</sup> (mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup> (mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>Mỗi chu kì đưa ra ngoài nhiều hơn vào trong ${M.NET_CHARGE} điện tích dương. Cùng với K<sup>+</sup> rò rỉ ra ngoài qua các kênh, điều này giữ phía trong tế bào mang điện âm: một <b>điện thế màng</b>, khoảng ${M.PUMP.rest} mV ở một neuron khi nghỉ.</p>
      <p>Không có ATP, bơm dừng lại và các gradient dần mất đi do khuếch tán.</p>`,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Bơm Na⁺/K⁺",
  },
  {
    kicker: '2.9', title: "Các ngăn", sub: "màng giữ các phản ứng tách biệt nhau",
    body: `      <p class="lede">Các màng trong chia tế bào nhân thực thành các ngăn, mỗi ngăn có điều kiện và enzyme riêng.</p>
      <p><b>Ít phản ứng cạnh tranh hơn.</b> Lysosome giữ các enzyme thủy phân, vốn sẽ tiêu hóa tế bào, sau một lớp màng, ở pH ${M.LYSO.pH} so với ${M.LYSO.cyto} của dịch bào. Đó là nồng độ H<sup>+</sup> gấp ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} lần. Các enzyme hoạt động tốt nhất ở pH acid, nên enzyme nào rò vào dịch bào cũng ít gây hại.</p>
      <p><b>Nhiều bề mặt hơn.</b> Nhiều phản ứng diễn ra trên màng, nên diện tích màng giới hạn chúng. Màng trong của ti thể gấp thành các mào; trong hình, các nếp gấp làm diện tích lớn gấp ${f(M.FOLD_GAIN, 1)} lần màng ngoài nhẵn. Lục lạp xếp chồng các thylakoid theo cách tương tự.</p>
      <p>Hai lớp màng cũng tạo ra hai khoảng không gian: ti thể có <b>khoang gian màng</b> và <b>chất nền</b> bên trong, và chương 3 dùng sự khác biệt giữa chúng.</p>`,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: "Các nếp gấp và các ngăn",
  },
  {
    kicker: '2.10', title: "Các bào quan đến từ đâu", sub: "nội cộng sinh",
    body: `      <p class="lede">Ti thể và lục lạp từng là những sinh vật nhân sơ sống tự do, được một tế bào chủ tổ tiên nhận vào và giữ lại: đó là <b>thuyết nội cộng sinh</b>.</p>
      <p>Trong hình, một tế bào chủ nuốt một vi khuẩn hiếu khí. Vi khuẩn không bị tiêu hóa; nó sống tiếp bên trong một lớp màng của tế bào chủ và phân chia. Các thế hệ sau của nó là ti thể. Về sau, ở nhánh dẫn đến thực vật và tảo, một tế bào đã có ti thể nuốt một vi khuẩn quang hợp (vi khuẩn lam): tổ tiên của lục lạp.</p>
      <table class="data">
        <tr><th>bằng chứng</th><th>ti thể và lục lạp</th></tr>
        <tr><td>màng</td><td>hai lớp: màng trong từ vi khuẩn, màng ngoài từ tế bào chủ</td></tr>
        <tr><td>DNA</td><td>của riêng chúng, dạng vòng, giống DNA của vi khuẩn</td></tr>
        <tr><td>ribosome</td><td>của riêng chúng, giống ribosome của vi khuẩn</td></tr>
        <tr><td>sinh sản</td><td>phân đôi như vi khuẩn, tách biệt với sự phân chia của tế bào</td></tr>
        <tr><td>kích thước</td><td>xấp xỉ một vi khuẩn</td></tr>
      </table>
      <p>Sinh vật nhân sơ không có bào quan có màng bao bọc bên trong, nhưng có những vùng bên trong với cấu trúc và chức năng đặc biệt, chẳng hạn vùng nhân chứa DNA. Tế bào nhân thực giữ DNA trong nhân và thực hiện các phản ứng trong các bào quan có màng bao bọc.</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: "Nội cộng sinh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: "Màng sinh chất: lớp kép phospholipid có protein, bao quanh tế bào chất. Nó quyết định chất nào được vào và ra.", facts: () => [["cấu tạo từ", "phospholipid, protein, cholesterol, carbohydrate"], ['in', "mọi tế bào"]] },
  nucleus: { text: "Nhân chứa DNA của tế bào. Màng nhân là màng kép có các lỗ; hạch nhân sẫm màu là nơi lắp ráp ribosome.", facts: () => [['membranes', '2'], ["ở sinh vật nhân sơ", "không có: DNA nằm trong vùng nhân"]] },
  rer: { text: "Lưới nội chất hạt: các lớp màng liên tục với màng nhân, có ribosome bám trên đó. Protein tạo ra ở đây đi vào lưới nội chất, được gấp cuộn rồi chuyển đi trong các túi.", facts: () => [['ribosomes', 'bound'], ['makes', "protein tiết và protein màng"]] },
  ser: { text: "Lưới nội chất trơn: các ống không có ribosome. Nó tạo lipid và khử độc thuốc và chất độc.", facts: () => [['ribosomes', 'none']] },
  golgi: { text: "Bộ Golgi: một chồng túi dẹt. Các túi từ lưới nội chất đến mặt cis; protein được biến đổi khi đi qua và rời khỏi mặt trans trong các túi mới.", facts: s => [["túi 1", stageName(M.vesU(s.c, 0))], ["túi 2", stageName(M.vesU(s.c, 1))], ["túi 3", stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: "Các túi vận chuyển tách ra từ một màng và hợp nhất với màng kế tiếp, mang protein dọc theo hệ thống nội màng. Tại màng sinh chất, chúng đổ nội dung ra ngoài: xuất bào.", facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: "Ti thể: màng ngoài nhẵn và màng trong gấp nếp. Chúng tạo phần lớn ATP của tế bào.", facts: () => [['membranes', '2'], ["DNA riêng", "có, dạng vòng"]] },
  lyso: { text: "Lysosome: các túi màng chứa enzyme thủy phân, tiêu hóa thức ăn, tái chế các bào quan cũ và tham gia quá trình chết theo chương trình.", facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: "Ribosome tự do, trong dịch bào: rRNA và protein, không có màng. Chúng tạo các protein ở lại trong dịch bào.", facts: () => [['size', "25 nm"], ['in', "mọi tế bào"]] },
  wall: { text: "Thành tế bào, nằm ngoài màng sinh chất: ở thực vật là cellulose. Nó tạo hình dạng cho tế bào và chống lại áp suất của nước bên trong.", facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: "Không bào trung tâm, được bao bởi màng gọi là tonoplast. Nó chứa nước, ion và chất thải; nước ép ra ngoài tạo độ trương cho tế bào.", facts: () => [["tỉ lệ trong tế bào (hình)", pct(M.VAC_SHARE)], ["ở tế bào động vật", "nhỏ, nhiều"]] },
  pnucleus: { text: "Nhân của tế bào thực vật, bị không bào đẩy về phía rìa.", facts: () => [] },
  chloro: { text: "Lục lạp: màng kép, bên trong có các thylakoid xếp chồng. Quang hợp diễn ra ở đây. Chúng di chuyển theo dòng tế bào chất quanh không bào.", facts: s => [["một vòng", `${M.PLANT.stream} s`], ['membranes', "2 (cùng với thylakoid)"]] },
  pmito: { text: "Tế bào thực vật có cả ti thể lẫn lục lạp: chúng cũng hô hấp.", facts: () => [] },
  cube: { text: "Một tế bào hình lập phương cạnh s. Diện tích bề mặt tăng theo s², thể tích tăng theo s³.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ["diện tích bề mặt 6s²", `${f(M.sa(x), 1)} µm²`], ["thể tích s³", `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: "SA:V = 6/s đối với hình lập phương: mỗi lần cạnh tăng gấp đôi, tỉ số giảm một nửa.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: "Phospholipid: đầu ưa nước hướng về phía nước ở cả hai bên; đuôi kị nước gặp nhau ở giữa. Chúng trôi ngang trong lớp của mình.", facts: () => [['heads', "ưa nước (phosphate)"], ['tails', "kỵ nước (acid béo)"]] },
  proteins: { text: "Protein xuyên màng bắc qua lớp kép: amino acid kị nước ở chỗ tiếp xúc với đuôi, amino acid ưa nước ở chỗ tiếp xúc với nước. Chúng trôi trong lớp lipid.", facts: () => [['jobs', "vận chuyển, thụ thể, enzyme, gắn kết"]] },
  glyco: { text: "Glycoprotein: protein có chuỗi carbohydrate, luôn ở mặt ngoài. Các tế bào nhận biết nhau nhờ chúng.", facts: () => [] },
  peripheral: { text: "Protein ngoại vi nằm trên một bề mặt của màng, gắn với đầu lipid hoặc protein xuyên màng, không nằm trong lõi kị nước.", facts: () => [] },
  pbilayer: { text: "Lõi không phân cực của lớp kép là hàng rào: nó cho các phân tử nhỏ không phân cực đi qua và chặn ion cùng các phân tử phân cực lớn.", facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: "O₂ và CO₂: nhỏ và không phân cực, chúng hòa tan trong đuôi lipid và khuếch tán thẳng qua.", facts: () => [['crosses', 'freely']] },
  water: { text: "Nước nhỏ nhưng phân cực. Một ít qua được chính lớp kép (một trong ba phân tử ở đây); phần lớn đi qua aquaporin.", facts: () => [['crosses', 'slowly']] },
  polar: { text: "Glucose lớn và phân cực: lõi kị nước chặn nó lại. Nó qua màng nhờ protein mang.", facts: () => [['crosses', "chỉ khi có protein"]] },
  ions: { text: "Ion mang điện và có lớp vỏ nước; chúng không thể vào lõi không phân cực. Chúng qua màng nhờ kênh và bơm.", facts: () => [['crosses', "chỉ khi có protein"]] },
  diffuse: { text: "Khuếch tán: các phân tử di chuyển ngẫu nhiên và qua màng cả hai chiều, nhưng từ phía đông đúc qua nhiều hơn, nên chuyển động thuần đi xuống theo gradient.", facts: () => [["bên ngoài (hiển thị)", `${M.TRANS.top}`], ["bên trong (hiển thị)", `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: "Bơm đưa phân tử từ nồng độ thấp đến nồng độ cao, ngược gradient. Nó cần ATP.", facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: "Xuất bào: một túi hợp nhất với màng sinh chất và giải phóng nội dung ra ngoài. Tế bào tiết protein theo cách này.", facts: () => [["cần năng lượng", 'yes']] },
  endocyt: { text: "Nhập bào: màng gấp quanh vật chất và thắt lại thành một túi. Thực bào, ẩm bào và nhập bào qua trung gian thụ thể là các dạng của nó.", facts: () => [["cần năng lượng", 'yes']] },
  channel: { text: "Kênh K⁺: một lỗ được lót bằng protein. K⁺, nhiều ở bên trong, chảy ra qua đó theo hàng một. Kênh có tính chọn lọc: Na⁺ không đi qua.", facts: s => [["K⁺ đã đi qua (từ lúc bắt đầu)", `${M.kThrough(s.c)}`], ['energy', "không: thụ động"]] },
  aqua: { text: "Aquaporin: một kênh dành cho nước. Ở đây tế bào ở trong dung dịch nhược trương nên nước đi vào.", facts: () => [["mỗi chu trình (hiển thị)", `${M.FACIL.wPer} H₂O`]] },
  kions: { text: "Ion K⁺: nhiều bên trong, ít bên ngoài. Qua kênh mở, chúng đi ra, xuống theo gradient của mình.", facts: () => [] },
  naions: { text: "Ion Na⁺: nhiều bên ngoài, ít bên trong. Kênh này không cho chúng đi qua.", facts: () => [] },
  wfile: { text: "Các phân tử nước đi qua aquaporin theo hàng một, từ thế nước cao hơn (bên ngoài) đến thấp hơn (bên trong).", facts: () => [] },
  bath: { text: "Dung dịch bao quanh: nồng độ chất tan của nó dao động lên xuống quanh nồng độ của chính tế bào.", facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ["Ψ = −CRT", `${f(M.psiOut(s.c))} bar`], ["đến tế bào động vật hiện tại", M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: "Tế bào động vật không có thành. Nước đi vào khi dung dịch nhược trương (tế bào trương lên), đi ra khi ưu trương (tế bào co lại). Chất tan của nó giữ nguyên, nên nồng độ thay đổi theo thể tích.", facts: s => [["nồng độ trong tế bào", `${f(M.cIn(s.c))} M`], ["Ψ tế bào", `${f(M.psiCell(s.c))} bar`], ["Ψ dung dịch ngoài", `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × bình thường`]] },
  pcell: { text: "Tế bào thực vật. Trong dung dịch nhược trương, nó căng đầy thành và áp suất tăng (trương); trong dung dịch ưu trương, khối nguyên sinh chất co lại khỏi thành (co nguyên sinh).", facts: s => [["Ψp (áp suất)", `${f(M.plantPsiP(s.c))} bar`], ["thể tích chất nguyên sinh", `${f(M.plantVol(s.c))} × đầy`]] },
  pump: { text: "Bơm Na⁺/K⁺: một protein luân phiên mở ra phía tế bào chất và phía bên ngoài, được cung cấp năng lượng nhờ sự phosphoryl hóa từ ATP.", facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: "Na⁺: 3 ion được bơm ra mỗi chu kì, ngược gradient (bên ngoài nhiều hơn).", facts: s => [["bơm ra", `${M.PUMP.na * M.pumpCycles(s.c)}`], ["ngoài / trong", `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: "K⁺: 2 ion được bơm vào mỗi chu kì, ngược gradient (bên trong nhiều hơn).", facts: s => [["bơm vào", `${M.PUMP.k * M.pumpCycles(s.c)}`], ["trong / ngoài", `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: "ATP trao nhóm phosphate cuối cho bơm; ADP rời đi. Một ATP mỗi chu kì.", facts: s => [["ATP đã dùng", `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: "Một ti thể, cắt mở: màng ngoài, màng trong gấp nếp và DNA vòng riêng của nó trong chất nền.", facts: () => [["diện tích ngoài (hình)", `${f(M.OUTER_AREA, 1)}`], ["diện tích trong (hình)", `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: "Các mào: những nếp gấp của màng trong. Các enzyme tạo ATP nằm trên đó, nên càng nhiều nếp gấp thì càng có nhiều enzyme.", facts: () => [["các nếp gấp (hình)", `${M.MITO.n}`], ["diện tích trong ÷ ngoài", `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: "Một lysosome: các enzyme thủy phân (màu đỏ) trong một ngăn có tính acid, được ngăn cách với phần còn lại của tế bào.", facts: () => [["pH bên trong", `${M.LYSO.pH}`], ["pH của tế bào chất", `${M.LYSO.cyto}`], ["tỉ lệ H⁺", `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: "Một không bào thức ăn hợp nhất với lysosome; polymer của nó được thủy phân thành các monomer mà tế bào dùng được.", facts: () => [] },
  host: { text: "Tế bào chủ: một tế bào tổ tiên, lớn hơn vi khuẩn, đã nhận vi khuẩn vào bằng cách nuốt nó.", facts: () => [] },
  bact: { text: "Vi khuẩn hiếu khí: được giữ lại, không bị tiêu hóa. Nó nằm trong hai lớp màng, màng của chính nó và một lớp từ tế bào chủ, và giữ DNA riêng cùng cách phân chia riêng.", facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: "Ti thể: hậu duệ của các vi khuẩn bị nuốt. Hai lớp màng, DNA vòng và ribosome riêng; chúng phân chia bằng cách phân đôi.", facts: () => [] },
};
