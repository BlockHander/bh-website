// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Tính chất của các chất và hỗn hợp", sub: "lực giữa các hạt",
    body: `
      <p class="lede">Nước sôi ở 100 °C; hydrogen sulfide, một phân tử nặng hơn có cùng dạng hình học, sôi ở ${f(M.BP[4].bp, 0)} °C. Sự khác biệt không nằm ở các liên kết bên trong phân tử mà ở lực hút giữa các phân tử.</p>
      <p>Hình là nước lỏng. Mỗi phân tử quay tròn; các nét đỏ là <b>liên kết hydrogen</b>, hình thành và đứt gãy khi các hydrogen của phân tử này đung đưa về phía oxygen của phân tử bên cạnh. Những lực hút đó giữ chất lỏng lại với nhau.</p>
      <p>Chương này gọi tên các lực giữa các hạt và xếp hạng chúng, rồi theo dõi chúng qua các tính chất mà chúng quyết định: một chất rắn nóng chảy ở 114 °C hay 3550 °C, chất khí tác dụng áp suất lên bình chứa như thế nào và khi nào nó không còn tuân theo <i>PV</i> = <i>nRT</i>, chất nào hòa tan trong chất nào, và cách tách các hỗn hợp. Chương kết thúc với ánh sáng: phân tử hấp thụ nó ra sao, và độ hấp thụ đo nồng độ như thế nào.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "Nước lỏng",
  },
  {
    kicker: '3.1', title: "Lực liên phân tử", sub: "lực hút giữa các phân tử",
    body: `
      <p class="lede">Một <b>lực liên phân tử</b> là lực hút giữa các hạt riêng rẽ. Mọi lực này đều là lực Coulomb: điện tích riêng phần hoặc toàn phần trên một hạt hút điện tích trái dấu trên hạt khác. Chúng yếu hơn nhiều so với liên kết cộng hóa trị bên trong phân tử, nên đun sôi nước tạo ra hơi nước chứ không tạo ra hydrogen và oxygen.</p>
      <p><b>Lực phân tán London</b> tác dụng giữa mọi phân tử. Các electron dịch chuyển trong chốc lát, tạo ra một lưỡng cực tạm thời và cảm ứng một lưỡng cực ở phân tử bên cạnh. Lực này tăng theo số electron (đám mây electron lớn hơn, dễ <b>phân cực</b> hơn) và theo diện tích tiếp xúc giữa các phân tử.</p>
      <p><b>Lực lưỡng cực–lưỡng cực</b> cộng thêm vào các lực này giữa các phân tử phân cực: đầu δ+ của phân tử này hút đầu δ− của phân tử kế bên. <b>Liên kết hydrogen</b> là trường hợp mạnh nhất: một nguyên tử H liên kết với N, O hoặc F, bị hút bởi cặp electron tự do trên N, O hoặc F của phân tử khác. Một ion hút đầu mang điện trái dấu của phân tử phân cực: đó là lực <b>ion–lưỡng cực</b>.</p>
      <table class="data">
        <tr><th></th><th>electron</th><th>lực mạnh nhất</th><th>nhiệt độ sôi (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>Đi xuống dọc nhóm halogen, chỉ có lực phân tán tác dụng, và nó tăng theo số electron. Nước có ít electron nhất trong bảng, nhưng sôi cao hơn H<sub>2</sub>S tới ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C: nhờ liên kết hydrogen. Hai đồng phân ${M.ISOMERS[0].f} (nhiệt độ sôi ${f(M.ISOMERS[0].bp, 0)} °C) và ${M.ISOMERS[1].f} (${f(M.ISOMERS[1].bp, 1)} °C) có cùng số electron; chỉ ethanol có nhóm O–H để tạo liên kết hydrogen.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "Lưỡng cực và liên kết hiđro",
  },
  {
    kicker: '3.2', title: "Tính chất của chất rắn", sub: "cái giữ các hạt quyết định cách chất rắn ứng xử",
    body: `
      <p class="lede">Tính chất của chất rắn phụ thuộc vào các hạt của nó là gì và cái gì giữ chúng tại chỗ.</p>
      <table class="data">
        <tr><th>chất rắn</th><th>hạt</th><th>được giữ bởi</th><th>ví dụ, nhiệt độ nóng chảy</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>Chất rắn ion</b> cứng và giòn: khi một lớp trượt đi, các điện tích cùng dấu nằm cạnh nhau và đẩy nhau. Chúng chỉ dẫn điện khi nóng chảy hoặc hòa tan, lúc các ion có thể di chuyển.</p>
      <p><b>Chất rắn mạng cộng hóa trị</b> (kim cương, SiO<sub>2</sub>) là một phân tử khổng lồ. Nóng chảy nghĩa là phá vỡ liên kết cộng hóa trị, nên nhiệt độ nóng chảy rất cao. Graphite là ngoại lệ có dẫn điện: các electron của nó được giải tỏa trong mỗi lớp.</p>
      <p><b>Chất rắn phân tử</b> nóng chảy ở nhiệt độ thấp, vì nóng chảy chỉ cần thắng lực liên phân tử. <b>Chất rắn kim loại</b> dẫn điện ở thể rắn và dễ dát mỏng: các electron hóa trị của chúng được giải tỏa, tự do di chuyển, và các cation có thể trượt mà không phá vỡ liên kết.</p>
      <p>Phần lớn các chất này là <b>tinh thể</b>, với các hạt sắp xếp trong mạng lặp lại. Chất rắn <b>vô định hình</b>, như thủy tinh, không có trật tự xa.</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "Bốn loại chất rắn",
  },
  {
    kicker: '3.3', title: "Chất rắn, chất lỏng và chất khí", sub: "cùng các hạt ấy, được giữ chặt hơn hoặc lỏng hơn",
    body: `
      <p class="lede">Ba trạng thái khác nhau ở độ gần nhau của các hạt và mức độ chúng chuyển động tự do. Hình cho thấy cùng các hạt đó ở cả ba trạng thái.</p>
      <p>Ở <b>thể rắn</b>, các hạt chạm nhau và giữ nguyên vị trí, dao động quanh đó. Ở <b>thể lỏng</b>, chúng vẫn chạm nhau, nên chất lỏng có khối lượng riêng gần bằng chất rắn tương ứng, nhưng chúng trượt qua nhau: chất lỏng chảy được và có hình dạng của bình chứa. Ở <b>thể khí</b>, các hạt cách xa nhau và bay thẳng giữa các va chạm, nên chất khí lấp đầy bình chứa và dễ bị nén.</p>
      <p>Một chất ở trạng thái nào tại một nhiệt độ nhất định phụ thuộc vào việc lực liên phân tử so với động năng của các hạt như thế nào. Nóng chảy và sôi cần thêm năng lượng để thắng lực hút; nhiệt độ giữ nguyên trong khi chuyển thể diễn ra.</p>
      <p>Lực càng yếu thì phân tử càng dễ thoát khỏi chất lỏng: <b>áp suất hơi</b> cao hơn và nhiệt độ sôi thấp hơn. Đó chính là bảng ở trang cuối được đọc theo một cách khác.</p>
    `,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "Rắn, lỏng, khí",
  },
  {
    kicker: '3.4', title: "Định luật khí lí tưởng", sub: "áp suất, thể tích, nhiệt độ và lượng chất",
    body: `
      <p class="lede">Áp suất của chất khí là lực do các hạt va vào thành bình, trên một đơn vị diện tích. Với khí lí tưởng, nó phụ thuộc vào lượng chất, nhiệt độ và thể tích trong một phương trình:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> phải tính bằng kelvin. Trong hình, ${G.n.toFixed(4)} mol khí nằm dưới một pit-tông. Giảm một nửa thể tích ở nhiệt độ không đổi thì các hạt va vào thành nhiều gấp đôi: áp suất tăng gấp đôi. Nung nóng khí ở thể tích không đổi thì chúng va mạnh hơn và thường xuyên hơn: <i>P</i> tăng tỉ lệ với <i>T</i>.</p>
      <p><b>Ví dụ.</b> ${E4.n.toFixed(3)} mol khí ở ${E4.t} °C trong ${E4.V.toFixed(2)} L:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>Trong hỗn hợp, mỗi khí ứng xử như thể chỉ có một mình nó. <b>Định luật Dalton</b>: áp suất tổng bằng tổng các <b>áp suất riêng phần</b>, và mỗi áp suất riêng phần bằng phần mol của khí đó nhân với áp suất tổng, <i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>. Với ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')} ở áp suất tổng ${D.P.toFixed(2)} atm, <i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)} và <i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm.</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "Chất khí dưới pit-tông",
  },
  {
    kicker: '3.5', title: "Thuyết động học phân tử", sub: "nhiệt độ là động năng trung bình",
    body: `
      <p class="lede"><b>Thuyết động học phân tử</b> giải thích các định luật chất khí bằng một mô hình: các hạt có kích thước không đáng kể, chuyển động hỗn loạn liên tục, va chạm đàn hồi và không có lực hút giữa chúng.</p>
      <p>Các hạt của chất khí không có cùng một tốc độ. <b>Phân bố Maxwell–Boltzmann</b> cho biết phần nào của các hạt có mỗi tốc độ. Điều cốt lõi: động năng trung bình của các hạt tỉ lệ với nhiệt độ kelvin.</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>Nung nóng khí thì đường cong dãn sang phải và thấp xuống: có nhiều phân tử nhanh hơn, tốc độ có khả năng nhất cao hơn (màu đỏ: N<sub>2</sub> từ 300 K đến ${M.MB.T[1]} K, đỉnh dịch từ ${M.vPeak(M.MB.M, 300).toFixed(0)} đến ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s). Diện tích dưới mỗi đường cong không đổi: đó là tất cả các phân tử.</p>
      <p>Ở cùng một nhiệt độ, mọi chất khí có cùng động năng trung bình. Vì vậy các hạt nhẹ hơn phải chuyển động nhanh hơn: He ở 300 K (màu xanh) có đỉnh ở ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s, N<sub>2</sub> ở ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s, với độ trải rộng hơn.</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "Tốc độ của các phân tử khí",
  },
  {
    kicker: '3.6', title: "Sự sai lệch so với hành vi lí tưởng", sub: "khi kích thước hạt và lực hút thể hiện rõ",
    body: `
      <p class="lede">Các hạt thật có chiếm thể tích và hút nhau. Định luật khí lí tưởng bỏ qua cả hai, và đúng tốt khi cả hai đều không đáng kể: ở áp suất thấp và nhiệt độ cao.</p>
      <p>Hình vẽ đồ thị <i>PV</i>/<i>nRT</i>, đúng bằng 1 với khí lí tưởng. Hai hiệu ứng kéo giá trị này lệch đi:</p>
      <p><b>Lực hút</b>, ở áp suất vừa phải và nhiệt độ thấp, khi các hạt đủ gần và đủ chậm để kéo nhau. Chúng làm va chạm với thành bình nhẹ đi, nên áp suất thực <i>nhỏ hơn</i> lí tưởng và <i>PV</i>/<i>nRT</i> thấp hơn 1. CO<sub>2</sub> ở ${M.REAL.T} K đạt ${f(zmin[0])} gần ${zmin[1]} atm.</p>
      <p><b>Thể tích của hạt</b>, ở áp suất cao, khi các hạt chiếm một phần đáng kể của bình. Khoảng không gian còn lại để chuyển động nhỏ hơn <i>V</i>, nên thể tích thực <i>lớn hơn</i> lí tưởng và <i>PV</i>/<i>nRT</i> cao hơn 1.</p>
      <p>Các khí có lực liên phân tử mạnh hơn (phân tử lớn hơn, dễ phân cực hơn, hoặc phân cực) lệch nhiều hơn. He, hầu như không có lực hút, chỉ cho thấy hiệu ứng thể tích.</p>
      <p>Các đường cong xuất phát từ phương trình van der Waals; kì thi AP yêu cầu lập luận, không yêu cầu phép tính đó.</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "Khí thực: PV/nRT theo P",
  },
  {
    kicker: '3.7–3.8', title: "Dung dịch và các hạt trong dung dịch", sub: "nồng độ mol, và dung dịch trông ra sao ở quy mô nhỏ",
    body: `
      <p class="lede">Một <b>dung dịch</b> là hỗn hợp đồng nhất: thành phần như nhau ở mọi nơi, các hạt quá nhỏ để lắng xuống hoặc lọc ra được. Chất có lượng nhiều hơn là <b>dung môi</b>; chất hòa tan trong đó là <b>chất tan</b>.</p>
      <p><b>Nồng độ mol</b> là số mol chất tan trong mỗi lít dung dịch:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl tách thành các ion khi tan, nên dung dịch này có nồng độ ${M.EX7M.toFixed(3)} <i>M</i> với Na<sup>+</sup> và ${M.EX7M.toFixed(3)} <i>M</i> với Cl<sup>−</sup>. Pha loãng ${M.DIL.V1.toFixed(1)} mL dung dịch này thành ${M.DIL.V2.toFixed(1)} mL thì số mol chất tan không đổi: <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> cho ${M.DILM.toFixed(3)} <i>M</i>.</p>
      <p>Hình vẽ hạt của một dung dịch phải đúng ở hai điểm. <b>Tỉ lệ</b>: CaCl<sub>2</sub>(<i>aq</i>) có hai Cl<sup>−</sup> cho mỗi Ca<sup>2+</sup>, và không có đơn vị CaCl<sub>2</sub> nào. <b>Hướng</b>: nước quay oxygen mang điện âm một phần về phía cation và hydrogen mang điện dương một phần về phía anion. Các lực hút ion–lưỡng cực đó giữ mỗi ion trong lớp vỏ nước của nó, như trong hình.</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "NaCl trong nước",
  },
  {
    kicker: '3.9', title: "Tách các hỗn hợp", sub: "sắc kí và chưng cất",
    body: `
      <p class="lede">Các thành phần của một hỗn hợp có thể được tách ra nhờ sự khác nhau về lực liên phân tử của chúng.</p>
      <p>Trong <b>sắc kí giấy</b>, một dung môi, gọi là <b>pha động</b>, dâng lên theo tờ giấy, tức <b>pha tĩnh</b>, và mang theo hỗn hợp được chấm trên đường xuất phát. Mỗi thành phần có lúc bị giữ lại trên giấy và có lúc di chuyển cùng dung môi; chất bị giấy hút mạnh hơn thì di chuyển ít hơn. Mỗi chất được đo bằng <b>hệ số lưu giữ</b>:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>Ở đây, front dung môi đã di chuyển ${CHR.front.toFixed(1)} cm, vết A đi được ${pA.toFixed(1)} cm và vết B đi được ${pB.toFixed(1)} cm: <i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} và ${(pB / CHR.front).toFixed(2)}. B bị giấy giữ mạnh hơn. A tinh khiết, chạy song song, dâng lên cùng độ cao với A trong hỗn hợp, nhờ đó xác định được A. Sắc kí cột hoạt động theo cách tương tự, dùng cột nhồi thay cho giấy.</p>
      <p><b>Chưng cất</b> tách các chất lỏng dựa vào nhiệt độ sôi. Khi được đun nóng, hỗn hợp ${M.DISTIL[0][0]} (nhiệt độ sôi ${M.DISTIL[0][1]} °C) và ${M.DISTIL[1][0]} (nhiệt độ sôi ${M.DISTIL[1][1].toFixed(0)} °C) cho hơi giàu ethanol hơn, vì ethanol là thành phần có lực liên phân tử yếu hơn; hơi được ngưng tụ và thu riêng.</p>
      <p>Lọc không thể tách một dung dịch: các hạt chất tan đi qua mọi bộ lọc.</p>`,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "Sắc kí đồ đang phát triển",
  },
  {
    kicker: '3.10', title: "Độ tan", sub: "chất tan trong dung môi tương tự",
    body: `
      <p class="lede">Một chất tan tốt trong dung môi khi các lực hút nó có thể tạo ra với dung môi tương đương với các lực hút nó phải phá vỡ.</p>
      <p>Sự hòa tan phá vỡ các lực hút chất tan–chất tan và dung môi–dung môi, đồng thời tạo ra các lực hút chất tan–dung môi. Nếu các lực mới yếu hơn nhiều, chất tan sẽ không tan.</p>
      <p>Trong hình, nước và hexane được lắc với iodine và muối rồi để yên cho tách lớp. Nước và hexane không trộn lẫn: các phân tử nước giữ nhau bằng liên kết hydrogen, và hexane không thể thay thế các liên kết đó. Hexane, nhẹ hơn, nổi lên trên.</p>
      <p>I<sub>2</sub>, không phân cực, đi vào hexane, nơi lực phân tán với hexane thay thế những lực nó có với các phân tử I<sub>2</sub> khác. Na<sup>+</sup> và Cl<sup>−</sup> ở lại trong nước, nơi lực ion–lưỡng cực có thể bù đắp cho việc phá vỡ mạng tinh thể; hexane không có lưỡng cực nào để cung cấp cho chúng.</p>
      <p>Quy tắc: <b>các chất giống nhau thì hòa tan nhau</b>. Chất tan phân cực và ion tan trong dung môi phân cực, chất tan không phân cực tan trong dung môi không phân cực. Ethanol trộn lẫn với nước theo mọi tỉ lệ vì nó có thể tạo liên kết hydrogen với nước.</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "Lắc rồi để yên",
  },
  {
    kicker: '3.11–3.12', title: "Ánh sáng, quang phổ và photon", sub: "mỗi loại ánh sáng tác động lên phân tử như thế nào",
    body: `
      <p class="lede">Ánh sáng gồm các <b>photon</b>, mỗi photon mang một năng lượng được quy định bởi tần số của nó. Một phân tử chỉ hấp thụ photon khi năng lượng đó khớp với một thay đổi mà nó có thể thực hiện.</p>
      <table class="data">
        <tr><th>vùng</th><th>bước sóng</th><th>kích thích</th></tr>
        <tr><td>vi sóng</td><td>1 mm–1 m</td><td>chuyển động quay của phân tử</td></tr>
        <tr><td>hồng ngoại</td><td>700 nm–1 mm</td><td>dao động của phân tử</td></tr>
        <tr><td>khả kiến, tử ngoại</td><td>10–700 nm</td><td>chuyển mức electron</td></tr>
      </table>
      <p>Bước sóng và tần số liên hệ với nhau qua tốc độ ánh sáng, và năng lượng tỉ lệ với tần số:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>Ví dụ.</b> Ánh sáng lục, λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>Tính cho mỗi mol photon, ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol, cùng cỡ với năng lượng liên kết: đó là lí do tia UV có thể phá vỡ liên kết.</p>
      <p>Bước sóng càng ngắn thì tần số càng cao và năng lượng mỗi photon càng lớn. Ánh sáng truyền năng lượng theo từng gói, một photon cho một electron, được chứng minh bởi <b>hiệu ứng quang điện</b>: dưới một tần số ngưỡng, không có electron nào thoát ra khỏi kim loại, dù ánh sáng sáng đến đâu.</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "Quang phổ và những gì nó kích thích",
  },
  {
    kicker: '3.13', title: "Định luật Beer–Lambert", sub: "độ hấp thụ đo nồng độ",
    body: `
      <p class="lede">Chiếu ánh sáng một bước sóng qua một dung dịch thì một phần ánh sáng bị hấp thụ. <b>Độ hấp thụ</b> <i>A</i> tỉ lệ với nồng độ của chất hấp thụ:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> là độ dài đường đi của ánh sáng qua cuvette (cm), <i>c</i> là nồng độ mol, và ε là <b>hệ số hấp thụ mol</b> (M<sup>−1</sup> cm<sup>−1</sup>), một tính chất của chất tại bước sóng đó. Bước sóng được chọn thường là bước sóng có độ hấp thụ cực đại, λ<sub>max</sub>, nơi một thay đổi của <i>c</i> làm <i>A</i> thay đổi nhiều nhất.</p>
      <p>Để tìm nồng độ chưa biết, đo các dung dịch chuẩn có nồng độ đã biết rồi vẽ đồ thị <i>A</i> theo <i>c</i>: một đường thẳng đi qua gốc tọa độ, có hệ số góc ε<i>b</i>. Ở đây ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup> và <i>b</i> = ${BE.b.toFixed(2)} cm.</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Một mẫu chưa biết cho <i>A</i> = ${BE.unk.toFixed(3)}, nên <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M.</p>
      <p>Bất cứ thứ gì khác hấp thụ hoặc tán xạ ánh sáng, chẳng hạn dấu vân tay trên cuvette, đều làm tăng <i>A</i> và do đó làm tăng nồng độ tính được từ nó.</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "Độ hấp thụ theo nồng độ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "Các phân tử nước: có dạng gấp khúc, với một nguyên tử oxygen mang δ− và hai nguyên tử hydrogen mang δ+. Trong chất lỏng, chúng lăn và trượt nhưng vẫn tiếp xúc với nhau.", facts: () => [["liên kết O–H", `${M.WATER.oh} Å`], ["góc H–O–H", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "Một phân tử nước. Oxygen có độ âm điện lớn hơn nên mật độ electron dịch chuyển về phía nó: δ− trên O, δ+ trên mỗi H. Dạng gấp khúc khiến các lưỡng cực không triệt tiêu nhau: phân tử phân cực.", facts: () => [['δ−', "O, với hai cặp electron tự do"], ['δ+', "mỗi nguyên tử H"]] },
  hbond: { text: "Một liên kết hydrogen: nguyên tử H liên kết với O bị hút bởi một cặp electron tự do trên O của phân tử khác. Mỗi liên kết chỉ tồn tại trong chốc lát trong chất lỏng; nhưng luôn có rất nhiều liên kết.", facts: s => [["số liên kết hiđro hiện tại", `${M.hbonds(s.c).length / 3}`], ["được vẽ khi H···O <", `${M.WATER.cut} Å`]] },
  ionic: { text: "Sodium chloride: Na⁺ (xanh lam) và Cl⁻ (trắng) xen kẽ nhau trong mạng lập phương, mỗi ion được bao quanh bởi sáu ion trái dấu. Lực hút Coulomb mạnh: nhiệt độ nóng chảy cao, giòn.", facts: () => [['m.p.', "801 °C"], ['conducts', "chỉ khi nóng chảy hoặc hòa tan"]] },
  network: { text: "Kim cương: mỗi nguyên tử carbon liên kết cộng hóa trị với bốn nguyên tử khác, trong toàn bộ tinh thể. Nóng chảy sẽ phải phá vỡ các liên kết cộng hóa trị.", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "Iodine rắn: các phân tử I₂ chỉ được giữ tại chỗ bởi lực phân tán. Các liên kết I–I vẫn nguyên vẹn khi nó nóng chảy.", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "Đồng: một mạng các cation. Các lớp có thể trượt lên nhau mà không phá vỡ liên kết, nên kim loại dễ dát mỏng và dễ kéo dài.", facts: () => [['m.p.', "1085 °C"], ['conducts', "có, ở thể rắn"]] },
  electrons: { text: "Các electron hóa trị không thuộc về nguyên tử nào. Chúng được phân bố khắp mạng và linh động, mang dòng điện và giữ các cation lại với nhau.", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "Chất rắn: các hạt tiếp xúc với nhau và giữ nguyên vị trí, dao động quanh đó. Hình dạng cố định, thể tích cố định.", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "Chất lỏng: các hạt vẫn tiếp xúc, gần nhau như trong chất rắn, nhưng chuyển động trượt qua nhau. Thể tích cố định, hình dạng không cố định.", facts: () => [['spacing', 'touching'], ['motion', "trượt, lăn"]] },
  gasbox: { text: "Chất khí: các hạt ở xa nhau, chuyển động thẳng cho đến khi va vào nhau hoặc vào thành bình. Nó lấp đầy hộp và dễ bị nén.", facts: () => [['spacing', "cách xa nhau"], ['motion', "chuyển động tự do"]] },
  cylinder: { text: `Xi lanh chứa ${G.n.toFixed(4)} mol khí: n cố định, nên P chỉ phụ thuộc vào T và V.`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "Pit-tông quyết định thể tích. Đẩy nó vào ở T không đổi làm các hạt chen chúc hơn: mỗi centimet vuông chịu nhiều va chạm hơn trong mỗi giây.", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "Chất khí. Mỗi va chạm vào thành bình là một cú đẩy nhỏ; áp suất là tổng lực của chúng trên một đơn vị diện tích. Các hạt chuyển động nhanh hơn khi T tăng.", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "Nitrogen ở 300 K. Đỉnh là tốc độ có xác suất lớn nhất; phần đuôi dài bên phải là một số ít phân tử chuyển động rất nhanh.", facts: () => [["tốc độ có xác suất lớn nhất", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["động năng trung bình", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "Cũng lượng nitrogen đó, khi được đun nóng. Đường cong dẹt đi và dịch sang phải: nhiều phân tử có tốc độ cao hơn, động năng trung bình tỉ lệ với T.", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["tốc độ có xác suất lớn nhất", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["động năng trung bình", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "Helium ở 300 K: động năng trung bình bằng của nitrogen, nhưng được mang bởi các hạt nhẹ hơn bảy lần, nên chuyển động nhanh hơn.", facts: () => [["khối lượng mol", `${M.MB.He} g/mol`], ["tốc độ có xác suất lớn nhất", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "Một khí lí tưởng: PV/nRT = 1 ở mọi áp suất.", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂: dễ phân cực hóa, có lực phân tán mạnh. Lực hút thắng trước nên Z giảm; ở áp suất cao, thể tích riêng của các phân tử thắng và Z tăng.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "Helium: hai electron, gần như không có lực hút. Chỉ thể tích của các nguyên tử thể hiện ra, và Z tăng đều đặn trên 1.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "Một ion sodium trong nước, với các nguyên tử oxygen quay về phía nó: đầu δ− của mỗi phân tử nước hướng về ion dương. Lực hút ion–lưỡng cực.", facts: () => [['ion', 'Na⁺'], ["nước hướng về phía nó bằng", "O (δ−)"]] },
  anion: { text: "Một ion chloride trong nước, mỗi phân tử lân cận hướng một nguyên tử hydrogen về phía nó: đầu δ+ hướng về ion âm.", facts: () => [['ion', 'Cl⁻'], ["nước hướng về phía nó bằng", "H (δ+)"]] },
  solvent: { text: `Dung môi. Trong ${E7.mL.toFixed(1)} mL dung dịch chứa ${M.EX7mol.toFixed(4)} mol NaCl, nồng độ là ${M.EX7M.toFixed(3)} M.`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "Pha động, dâng lên nhờ hiện tượng mao dẫn. Mép dung môi đánh dấu quãng đường nó đã đi được.", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "Pha tĩnh: giấy sắc kí, cellulose phân cực. Đường xuất phát vẽ bằng bút chì đánh dấu nơi hỗn hợp được chấm.", facts: () => [['baseline', "phía trên mực dung môi"]] },
  spotA: { text: "Thành phần A: bị giấy giữ yếu hơn, nó theo kịp dung môi.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "Thành phần B: bị giấy hút mạnh hơn, nó tụt lại phía sau.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "A tinh khiết trên làn chạy riêng: có cùng R_f với vết A của hỗn hợp, nên A có trong hỗn hợp.", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "Nước: phân cực, có liên kết hydrogen, khối lượng riêng 1.00 g/mL. Nó tách riêng khỏi hexane.", facts: () => [['IMFs', "liên kết hiđro, lưỡng cực, tán xạ"]] },
  hexane: { text: "Hexane, C₆H₁₄: không phân cực, khối lượng riêng 0.66 g/mL, nên nổi trên nước.", facts: () => [['IMFs', "chỉ có lực tán xạ"]] },
  iodine: { text: "I₂: không phân cực. Lực phân tán với hexane giống như lực nó có trong chất rắn; với nước thì chúng không thể thay thế các liên kết hydrogen của nước.", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ và Cl⁻: được giữ trong nước bởi lực ion–lưỡng cực. Hexane, không có lưỡng cực, không thể bù đắp cho việc kéo chúng ra khỏi mạng tinh thể.", facts: () => [['solvent', 'water']] },
  spectrum: { text: "Phổ điện từ trên thang logarit của bước sóng. Mỗi bước sang trái có tần số gấp mười lần và năng lượng mỗi photon gấp mười lần.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "Ánh sáng, với bước sóng quét qua phổ (vẽ theo thang nén). E = hc/λ.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["E trên mỗi photon", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "HCl đáp ứng với ánh sáng: vi sóng làm nó quay, hồng ngoại làm liên kết dao động, ánh sáng khả kiến và UV đưa một electron lên mức cao hơn.", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `Dung dịch trong cuvette, độ dài đường đi ${BE.b.toFixed(2)} cm. Màu càng đậm nghĩa là nồng độ càng cao, hấp thụ càng nhiều ánh sáng.`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "Ánh sáng từ đèn đi vào, ánh sáng truyền qua đi ra. Phần ánh sáng truyền qua là 10^(−A).", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["% truyền qua", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "Năm dung dịch chuẩn và đường thẳng đi qua chúng: A = εbc, một đường thẳng đi qua gốc tọa độ với hệ số góc εb.", facts: () => [["hệ số góc εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "Ẩn số: đọc độ hấp thụ của nó theo đường ngang đến đường chuẩn rồi xuống nồng độ, hoặc chia cho εb.", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
