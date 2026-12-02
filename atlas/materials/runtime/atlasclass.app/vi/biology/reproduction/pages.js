// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "Chương 12", title: "Tái hiện", sub: "tạo ra sinh vật mới, bằng hữu tính và vô tính",
    body: `
      <p class="lede">Mọi sinh vật đang sống đều là hậu duệ của một dòng tổ tiên không đứt đoạn, mỗi thế hệ đều đã sinh sản được. Chương này nói về cách thức đó.</p>
      <p>Trong hình, tinh trùng (màu xanh lam) bơi về phía một trứng (màu đỏ). Chỉ một tinh trùng sẽ thụ tinh cho nó, và tế bào thu được mang một bộ nhiễm sắc thể từ mỗi bố mẹ.</p>
      <p>Chương bắt đầu với lý do sinh sản hữu tính cần <b>giảm phân</b>, rồi đến các hệ sinh sản ở người, trứng và tinh trùng, và các hormone điều khiển <b>chu kỳ kinh nguyệt</b>. Sau đó là thụ tinh và IVF, và câu chuyện tương tự ở thực vật có hoa: thụ phấn, thụ tinh, hạt và nảy mầm. Hai trang HL kết thúc chương: các hormone của thai kỳ, và phản hồi dương thúc đẩy sự sinh nở.</p>
`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "Tinh trùng bơi đến một tế bào trứng",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Sinh sản hữu tính và vô tính", sub: "một bố mẹ hay hai",
    body: `
      <p class="lede">Trong sinh sản <b>vô tính</b>, một bố hoặc mẹ tạo ra con bằng nguyên phân, nên chúng giống hệt nó và giống hệt nhau về mặt di truyền: <b>các dòng vô tính</b>. Trong sinh sản <b>hữu tính</b>, hai giao tử hợp nhất, và con cái khác cả bố mẹ lẫn nhau.</p>
      <table class="data">
        <tr><th></th><th>vô tính</th><th>hữu tính</th></tr>
        <tr><td>bố mẹ</td><td>một</td><td>thường là hai</td></tr>
        <tr><td>phân bào</td><td>nguyên phân</td><td>giảm phân để tạo giao tử</td></tr>
        <tr><td>con cái</td><td>giống hệt</td><td>đa dạng về di truyền</td></tr>
        <tr><td>tốc độ</td><td>nhanh: mọi cá thể đều có thể sinh sản</td><td>chậm hơn: cần bạn tình, và chỉ một nửa trực tiếp sinh con</td></tr>
      </table>
      <p>Sinh sản vô tính nhanh và không cần bạn tình, và một sinh vật thích nghi tốt với một nơi ổn định truyền sự thích nghi đó đi không thay đổi. Ví dụ: vi khuẩn phân chia, nấm men nảy chồi, thân bò của dâu tây, rệp vào mùa hè.</p>
      <p>Sinh sản hữu tính chậm hơn và tốn kém hơn, nhưng <b>biến dị</b> nó tạo ra có nghĩa là một số con cái có thể sống sót qua một thay đổi của môi trường, như một dịch bệnh mới, vốn sẽ giết chết một quần thể các dòng vô tính. Đó là lời giải thích thông thường cho việc vì sao nó phổ biến đến vậy.</p>
`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "Các bản sao và một sự pha trộn mới",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Giảm phân trong sinh sản hữu tính", sub: "giảm một nửa số nhiễm sắc thể",
    body: `
      <p class="lede">Nếu hai tế bào lưỡng bội chỉ đơn giản hợp nhất, số nhiễm sắc thể sẽ tăng gấp đôi mỗi thế hệ. <b>Giảm phân</b> ngăn điều đó: nó giảm một nửa số lượng, nên giao tử là <b>đơn bội</b> và thụ tinh khôi phục số lưỡng bội.</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>Trong hình, một tế bào có ${M.MEI.pairs} cặp <b>nhiễm sắc thể tương đồng</b> (đỏ từ mẹ, xanh lam từ bố) phân chia hai lần:</p>
      <ul>
        <li><b>Giảm phân I</b>: các nhiễm sắc thể tương đồng bắt cặp và trao đổi các đoạn (<b>trao đổi chéo</b>), rồi các cặp tách ra. Mỗi cặp xếp hàng độc lập với các cặp khác, nên nhiễm sắc thể tương đồng nào đi về tế bào nào là ngẫu nhiên: <b>phân li độc lập</b>.</li>
        <li><b>Giảm phân II</b>: các chromatid chị em của mỗi nhiễm sắc thể tách ra, cho bốn tế bào đơn bội.</li>
      </ul>
      <p>Chỉ riêng phân li độc lập đã cho 2<sup>n</sup> loại giao tử. Với người:</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>và hai bố mẹ có thể tạo ra khoảng ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> hợp tử khác nhau, trước khi trao đổi chéo thêm vào nhiều hơn nữa. Thụ tinh ngẫu nhiên, tức là tinh trùng nào gặp trứng nào, lại nhân thêm sự đa dạng.</p>
`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Giảm phân: hai cặp nhiễm sắc thể tương đồng",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Hệ sinh sản nam", sub: "tạo tinh trùng và đưa chúng ra ngoài",
    body: `
      <p class="lede">Hệ sinh sản nam tạo tinh trùng với số lượng rất lớn, giữ chúng, thêm dịch vào chúng và đưa chúng vào hệ sinh sản nữ.</p>
      <table class="data">
        <tr><th>bộ phận</th><th>chức năng</th></tr>
        <tr><td>tinh hoàn</td><td>tạo tinh trùng bằng giảm phân trong các ống của nó, và tiết testosterone</td></tr>
        <tr><td>bìu</td><td>giữ tinh hoàn bên ngoài cơ thể, mát hơn khoảng ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C, điều mà sự tạo tinh trùng cần</td></tr>
        <tr><td>mào tinh</td><td>một ống cuộn nơi tinh trùng trưởng thành và được dự trữ</td></tr>
        <tr><td>ống dẫn tinh</td><td>đưa tinh trùng đến niệu đạo khi xuất tinh</td></tr>
        <tr><td>túi tinh và tuyến tiền liệt</td><td>thêm dịch: fructose để cung cấp năng lượng, chất nhầy, và chất kiềm trung hòa acid âm đạo; tinh trùng cộng với dịch là <b>tinh dịch</b></td></tr>
        <tr><td>niệu đạo và dương vật</td><td>đưa tinh dịch (và, vào những lúc khác, nước tiểu) ra khỏi cơ thể</td></tr>
      </table>
      <p>Trong hình, tinh trùng rời một tinh hoàn, đi qua mào tinh và ống dẫn tinh, nhận dịch ở nơi ống dẫn gặp niệu đạo, và ra ngoài qua dương vật.</p>
      <p><b>Testosterone</b>, từ tinh hoàn, bắt đầu sự phát triển của hệ nam trước khi sinh, gây ra các thay đổi ở tuổi dậy thì và duy trì sự tạo tinh trùng.</p>
`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "Hệ sinh sản nam",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Hệ sinh sản nữ", sub: "tạo trứng và nơi để phôi phát triển",
    body: `
      <p class="lede">Hệ sinh sản nữ giải phóng trứng, nhận tinh trùng, và nếu một trứng được thụ tinh thì nó che chở và nuôi dưỡng phôi trong chín tháng.</p>
      <table class="data">
        <tr><th>bộ phận</th><th>chức năng</th></tr>
        <tr><td>buồng trứng</td><td>các nang trứng trưởng thành ở đó; mỗi chu kỳ một nang giải phóng một trứng; tiết estradiol và progesterone</td></tr>
        <tr><td>vòi trứng</td><td>đón trứng và đưa nó đến tử cung bằng lông chuyển và cơ; thụ tinh xảy ra ở đây</td></tr>
        <tr><td>tử cung</td><td>một thành cơ dày quanh một lớp lót, là <b>nội mạc tử cung</b>, nơi phôi làm tổ</td></tr>
        <tr><td>cổ tử cung</td><td>cổ của tử cung; giữ thai nhi lại cho đến khi sinh</td></tr>
        <tr><td>âm đạo</td><td>tiếp nhận dương vật và tinh trùng; là ống sinh</td></tr>
      </table>
      <p>Trong hình, một nang trứng ở buồng trứng phải phồng lên và vỡ ra (<b>rụng trứng</b>), trứng được cuốn vào vòi trứng, và phần còn lại của nang trứng trở thành <b>thể vàng</b>.</p>
      <p>Một bé gái sinh ra đã có toàn bộ số trứng mà cô sẽ có trong đời, khoảng một triệu, là các tế bào đang ở giữa chừng của giảm phân. Rụng trứng từ khoảng ${M.OVULATIONS.from} đến ${M.OVULATIONS.to} tuổi, cứ khoảng ${M.CYCLE_DAYS} ngày một lần, giải phóng tối đa:</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>
`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "Hệ sinh sản nữ",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Trứng và tinh trùng", sub: "hai loại giao tử rất khác nhau",
    body: `
      <p class="lede">Cả hai giao tử đều đơn bội, nhưng chúng được tạo ra cho những việc trái ngược: trứng mang thức ăn và đứng yên, tinh trùng hầu như không mang gì và bơi.</p>
      <table class="data">
        <tr><th></th><th>trứng</th><th>tinh trùng</th></tr>
        <tr><td>kích thước</td><td>đường kính khoảng ${M.EGG.d} µm</td><td>dài khoảng ${M.SPERM.length} µm, đầu ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>số lượng</td><td>thường là một trứng mỗi chu kỳ</td><td>hàng chục triệu trong mỗi lần xuất tinh</td></tr>
        <tr><td>di chuyển</td><td>được vòi trứng đưa đi</td><td>bơi bằng roi của nó</td></tr>
        <tr><td>đặc điểm đặc biệt</td><td>tế bào chất có dự trữ thức ăn, các hạt vỏ, màng trong suốt, các tế bào nang</td><td>acrosome chứa enzyme, đoạn giữa chứa ti thể, ít tế bào chất</td></tr>
      </table>
      <p>Coi trứng là một hình cầu và đầu tinh trùng là một hình elipxoit ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm:</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>Vì vậy, gần như toàn bộ tế bào chất và bào quan của hợp tử, kể cả ti thể, đều đến từ trứng. Tinh trùng đóng góp nhân của nó và trung thể tổ chức lần phân chia đầu tiên.</p>
`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "Một trứng, và một tinh trùng theo tỉ lệ và được phóng to",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Chu kì kinh nguyệt", sub: "bốn hormone, một chu kì",
    body: `
      <p class="lede">Cứ khoảng ${M.CYCLE_DAYS} ngày, buồng trứng trưởng thành và giải phóng một trứng, và tử cung chuẩn bị lớp lót để đón một phôi. Bốn hormone phối hợp hai việc này.</p>
      <table class="data">
        <tr><th>hormone</th><th>từ</th><th>tác dụng</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Hành kinh</b> (ngày 0–5): nội mạc tử cung bị bong ra. FSH đang tăng.</li>
        <li><b>Pha nang trứng</b>: FSH làm một nang trứng lớn lên; nang trứng tiết estradiol, hormone tái tạo nội mạc tử cung.</li>
        <li><b>Rụng trứng</b> (khoảng ngày ${M.OVULATION_DAY}): estradiol cao kích hoạt một đợt tăng vọt LH (và FSH), và nang trứng giải phóng trứng của nó.</li>
        <li><b>Pha hoàng thể</b>: thể vàng tiết progesterone, giữ cho nội mạc tử cung dày. Nếu không có phôi làm tổ, thể vàng thoái hóa, progesterone giảm, và hành kinh lại bắt đầu.</li>
      </ul>
      <p>Các đường cong trong hình là mức tương đối, vẽ để minh họa; mức thực tế khác nhau giữa người này với người khác và giữa chu kỳ này với chu kỳ khác.</p>
`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "Các hormone và nội mạc tử cung qua một chu kỳ",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Phản hồi trong chu kì kinh nguyệt", sub: "âm, rồi dương, rồi lại âm",
    body: `
      <p class="lede">Chu kỳ tự vận hành vì các hormone của buồng trứng phản hồi lên tuyến yên điều khiển buồng trứng.</p>
      <p>Vùng dưới đồi tiết GnRH, khiến thùy trước tuyến yên giải phóng FSH và LH. Chúng đến buồng trứng theo đường máu.</p>
      <table class="data">
        <tr><th>ngày</th><th>hormone</th><th>phản hồi</th><th>kết quả</th></tr>
        <tr><td>0–11</td><td>estradiol (thấp)</td><td>âm</td><td>FSH bị giữ ở mức thấp, nên thường chỉ một nang trứng trưởng thành</td></tr>
        <tr><td>11–14</td><td>estradiol (cao)</td><td>dương</td><td>đợt tăng vọt LH, rồi rụng trứng</td></tr>
        <tr><td>14–28</td><td>progesterone</td><td>âm</td><td>FSH và LH ở mức thấp: không có nang trứng mới trong khi lớp lót chờ một phôi</td></tr>
      </table>
      <p><b>Phản hồi âm</b> giữ một mức ổn định: sự tăng gây ra một đáp ứng làm nó giảm xuống. <b>Phản hồi dương</b> khuếch đại một thay đổi, nên nó tạo ra các sự kiện đột ngột, như đợt tăng vọt LH, và phải được kết thúc bởi một thứ khác; ở đây là chính sự rụng trứng.</p>
      <p>Khi thể vàng chết đi, progesterone giảm, sự ức chế được gỡ bỏ, FSH tăng, và chu kỳ tiếp theo bắt đầu.</p>
`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "Phản hồi hormone trong suốt chu kì",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Thụ tinh", sub: "một tinh trùng, một tế bào trứng",
    body: `
      <p class="lede">Thụ tinh là sự hợp nhất của một tinh trùng và một trứng. Ở người nó xảy ra trong vòi trứng, thường trong vòng một ngày sau khi rụng trứng.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Tinh trùng tụ quanh trứng. Khi một tinh trùng bám vào màng trong suốt, <b>acrosome</b> của nó giải phóng các enzyme tiêu hóa một lối đi xuyên qua. Màng của tinh trùng sau đó hợp nhất với màng của trứng, và nhân của nó đi vào.</p>
      <p><b>Đa thụ tinh</b>, sự xâm nhập của tinh trùng thứ hai, sẽ cho một hợp tử có ba bộ nhiễm sắc thể, không thể phát triển bình thường. <b>Phản ứng vỏ</b> ngăn điều đó: các hạt vỏ giải phóng chất chứa của chúng bằng xuất bào, và các enzyme từ chúng làm thay đổi màng trong suốt để không tinh trùng nào khác có thể bám vào hay đi qua.</p>
      <p>Sau đó trứng hoàn tất giảm phân II. Ở người, hai nhân không hợp nhất trực tiếp: màng của chúng tan ra và cả hai bộ nhiễm sắc thể cùng xếp trên thoi của lần nguyên phân đầu tiên, tạo thành một hợp tử lưỡng bội.</p>
`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "Thụ tinh và phản ứng vỏ",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Thụ tinh trong ống nghiệm", sub: "thụ tinh bên ngoài cơ thể",
    body: `
      <p class="lede"><b>IVF</b> điều trị vô sinh bằng cách đưa trứng và tinh trùng lại với nhau trong một đĩa ("in vitro", trong thủy tinh) và đặt một phôi vào tử cung.</p>
      <ol>
        <li><b>Hạ điều hòa</b>: một loại thuốc làm dừng chu kỳ tự nhiên của người phụ nữ, để có thể kiểm soát thời điểm.</li>
        <li><b>Kích thích đa rụng trứng</b>: các mũi tiêm FSH làm nhiều nang trứng trưởng thành cùng lúc; một mũi tiêm hCG (tác dụng giống LH) hoàn tất sự trưởng thành của chúng.</li>
        <li>Trứng được lấy từ các nang trứng bằng một cây kim nhỏ.</li>
        <li>Trứng được trộn với tinh trùng, hoặc một tinh trùng được tiêm vào mỗi trứng (ICSI).</li>
        <li>Phôi phát triển trong môi trường nuôi cấy vài ngày; một phôi, đôi khi hai, được đặt vào tử cung, cùng progesterone để hỗ trợ lớp lót.</li>
      </ol>
      <p>Không phải trứng nào cũng thành công. Trong một chu kỳ minh họa:</p>
      <table class="data">
        <tr><th>giai đoạn</th><th>số lượng</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Vậy ${M.IVF.fertilized} trong ${M.IVF.mature} trứng trưởng thành, ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%, đã được thụ tinh, và một nửa trong số đó đạt đến ngày 5. Các phôi dư có thể được đông lạnh cho các lần thử sau.</p>
`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "Từ trứng đến phôi trong một chu kì IVF",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Hoa và sự thụ phấn", sub: "sinh sản hữu tính ở thực vật có hoa",
    body: `
      <p class="lede">Hoa là cơ quan sinh sản của thực vật. Hầu hết có cả hai phần: <b>nhị</b> (đực), mỗi nhị là một bao phấn trên một chỉ nhị, và một <b>lá noãn</b> (cái): đầu nhụy, vòi nhụy và bầu nhụy với các noãn của nó.</p>
      <p><b>Thụ phấn</b> là sự chuyển phấn hoa từ bao phấn sang đầu nhụy, thường nhờ côn trùng hoặc gió. Hoa thụ phấn nhờ côn trùng có cánh hoa sặc sỡ, mùi thơm và mật; hoa thụ phấn nhờ gió nhỏ và xỉn màu, với đầu nhụy dạng lông vũ và phấn hoa nhẹ được tạo ra với số lượng khổng lồ.</p>
      <p>Trong hình, một hạt phấn (màu xanh lam) từ một cây khác rơi xuống đầu nhụy (màu đỏ) và mọc một <b>ống phấn</b> xuống vòi nhụy. Ống mang nhân giao tử đực đến một noãn, nơi nó thụ tinh cho giao tử cái. Noãn sau đó trở thành hạt và bầu nhụy trở thành quả.</p>
      <p><b>Tự thụ phấn</b> (phấn hoa lên đầu nhụy của cùng một cây) đáng tin cậy nhưng cho con cái cận huyết, ít biến dị. <b>Thụ phấn chéo</b> (phấn hoa từ một cây khác) trộn lẫn các gene. Nhiều cây ngăn tự thụ phấn: bao phấn và đầu nhụy chín vào các thời điểm khác nhau, hoa đực và hoa cái nằm trên các cây riêng, hoặc các gene <b>tự bất hợp</b> ngăn ống phấn mọc trên đầu nhụy của cùng một cây.</p>
`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "Sự thụ phấn và ống phấn",
  },
  {
    kicker: "D3.1 · IB Sinh học", title: "Hạt: sự phát tán và nảy mầm", sub: "từ noãn đến cây con",
    body: `
      <p class="lede">Hạt là một cây phôi có kho thức ăn, bên trong một lớp vỏ cứng, là <b>vỏ hạt</b>. Nó có thể chờ, ở trạng thái ngủ, cho đến khi điều kiện thích hợp cho sinh trưởng.</p>
      <p><b>Phát tán</b> đưa hạt ra xa cây mẹ, để cây con không cạnh tranh với nó hay với nhau, và loài có thể đến những nơi mới. Quả được thích nghi cho việc đó: cánh hoặc dù cho gió (như trong hình), móc bám vào lông, quả thịt mà động vật ăn và hạt đi ra theo phân, quả nang nổ tung ra.</p>
      <p><b>Nảy mầm</b> cần nước, oxygen và nhiệt độ thích hợp (một số hạt còn cần ánh sáng, hoặc cần một đợt lạnh trước). Nước được hấp thụ trước; nó hoạt hóa phôi, phôi tạo hormone gibberellin, hormone này kích hoạt việc tạo amylase. Amylase tiêu hóa tinh bột trong lá mầm thành maltose, nuôi dưỡng hô hấp hiếu khí và sinh trưởng. <b>Rễ mầm</b> mọc trước, xuống dưới; rồi <b>chồi mầm</b> mọc lên phía ánh sáng và những chiếc lá đầu tiên mở ra.</p>
      <p>Ví dụ có lời giải: trong một thử nghiệm ở lớp, ${M.GERM.germinated} trong ${M.GERM.sown} hạt đã nảy mầm.</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>
`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "Một hạt đang nảy mầm; một quả có cánh",
  },
  {
    kicker: "D3.1 · IB Sinh học HL", title: "Hormone trong thai kì", sub: "hCG, rồi đến nhau thai",
    body: `
      <p class="lede">Nếu một phôi làm tổ, thể vàng không được chết đi, nếu không progesterone sẽ giảm và nội mạc tử cung, cùng với phôi, sẽ bị bong ra.</p>
      <p>Phôi ngăn điều này: các tế bào ngoài của nó tiết <b>hCG</b> (gonadotropin màng đệm người) từ khoảng một tuần sau khi thụ tinh. hCG tác dụng giống LH và giữ cho thể vàng tiếp tục tiết progesterone và estrogen. hCG đi vào nước tiểu, đó là thứ que thử thai phát hiện.</p>
      <p>hCG đạt đỉnh vào khoảng tuần ${M.PREG.hcgPeak} (tính từ kỳ kinh cuối) rồi giảm. Đến tuần ${M.PREG.shift[0]}–${M.PREG.shift[1]}, <b>nhau thai</b> đã đảm nhiệm việc tạo progesterone và estrogen, và thể vàng không còn cần thiết nữa.</p>
      <ul>
        <li><b>Progesterone</b> giữ nội mạc tử cung tại chỗ, ngăn cơ tử cung co bóp, và cùng với estrogen, ức chế FSH và LH, nên không có thêm trứng nào được giải phóng.</li>
        <li><b>Estrogen</b> kích thích sự phát triển của cơ tử cung và của các tuyến sữa trong vú, và gần cuối làm cho tử cung nhạy cảm hơn với oxytocin.</li>
      </ul>
      <p>Các mức trong hình là tương đối và mang tính minh họa.</p>
`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "Mức hormone trong 40 tuần",
  },
  {
    kicker: "D3.1 · IB Sinh học HL", title: "Sinh nở và phản hồi dương", sub: "oxytocin",
    body: `
      <p class="lede">Sự sinh nở được thúc đẩy bởi <b>phản hồi dương</b>: mỗi cơn co của tử cung gây ra một cơn co mạnh hơn, cho đến khi em bé ra đời.</p>
      <ol>
        <li>Gần ngày sinh, sự kiềm chế của progesterone lên tử cung yếu đi và estrogen đã làm nó nhạy cảm với oxytocin.</li>
        <li>Đầu của thai nhi ép lên cổ tử cung, kéo giãn nó. Các thụ thể căng ở đó gửi xung thần kinh đến vùng dưới đồi.</li>
        <li><b>Thùy sau tuyến yên</b> giải phóng <b>oxytocin</b> vào máu.</li>
        <li>Oxytocin làm cơ trơn của thành tử cung co lại, đẩy đầu mạnh hơn vào cổ tử cung.</li>
        <li>Giãn nhiều hơn cho nhiều oxytocin hơn, và các cơn co mạnh hơn, thường xuyên hơn.</li>
      </ol>
      <p>Trong hình, mỗi vòng làm cơn co mạnh hơn ${M.BIRTH.gain} lần (một số minh họa), nên sau k vòng nó bằng ${M.BIRTH.gain}<sup>k</sup> lần cơn đầu tiên:</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>Phản hồi dương không thể giữ cái gì ổn định; nó chạy cho đến khi có thứ gì đó chấm dứt nó. Ở đây đó là chính sự sinh nở: khi em bé ra ngoài, cổ tử cung không còn bị kéo giãn, các xung dừng lại và oxytocin giảm.</p>
`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "Vòng phản hồi oxytocin",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "Trứng: một tế bào đơn bội lớn có dự trữ thức ăn, bên trong màng trong suốt.", facts: () => [['diameter', `khoảng ${M.EGG.d} µm`]] },
  sperm: { text: "Tinh trùng: các tế bào đơn bội nhỏ bơi bằng một roi đang đập. Nhiều tinh trùng đến được trứng; một tinh trùng thụ tinh cho nó.", facts: () => [['length', `khoảng ${M.SPERM.length} µm`]] },
  asexual: { text: "Sinh sản vô tính: một bố hoặc mẹ phân chia bằng nguyên phân. Con cái mang đúng các nhiễm sắc thể của nó: các dòng vô tính.", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "Sinh sản hữu tính: hai bố mẹ, mỗi bên cho một bộ nhiễm sắc thể qua một giao tử.", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "Giao tử: các tế bào đơn bội được tạo ra bằng giảm phân, mỗi tế bào một bộ nhiễm sắc thể.", facts: () => [] },
  offspring: { text: "Con cái: một bộ từ mỗi bố mẹ, nên nó không giống bên nào.", facts: () => [] },
  meicell: { text: "Tế bào đang phân chia: một tế bào lưỡng bội, rồi hai tế bào sau giảm phân I, rồi bốn tế bào đơn bội sau giảm phân II.", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "Nhiễm sắc thể: hai cặp tương đồng, một dài và một ngắn, mỗi cặp có một chiếc từ mỗi bố mẹ. Mỗi chiếc gồm hai chromatid chị em.", facts: s => [['now', M.meiStep(s.c)], ["số loại giao tử (n = 2)", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "Bàng quang chứa nước tiểu. Niệu đạo đi ra từ nó được dùng chung với hệ sinh sản.", facts: () => [] },
  scrotum: { text: "Bìu giữ tinh hoàn bên ngoài khoang cơ thể, mát hơn cơ thể một chút.", facts: () => [['testes', `khoảng ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "Một tinh hoàn: tinh trùng được tạo ra bằng giảm phân trong các ống của nó; các tế bào giữa các ống tiết testosterone.", facts: () => [] },
  epididymis: { text: "Mào tinh: một ống cuộn dài nơi tinh trùng trưởng thành, có khả năng bơi, và được dự trữ.", facts: () => [] },
  spermduct: { text: "Ống dẫn tinh: một ống cơ đưa tinh trùng đến niệu đạo khi xuất tinh.", facts: () => [] },
  vesicle: { text: "Một túi tinh: tiết dịch giàu fructose, mà tinh trùng dùng cho hô hấp.", facts: () => [] },
  prostate: { text: "Tuyến tiền liệt: thêm một dịch kiềm giúp trung hòa acid của âm đạo.", facts: () => [] },
  urethra: { text: "Niệu đạo chạy qua dương vật, đưa tinh dịch ra khỏi cơ thể.", facts: () => [] },
  msperm: { text: "Tinh trùng trên đường đi: tinh hoàn, mào tinh, ống dẫn tinh, niệu đạo.", facts: () => [] },
  uterus: { text: "Tử cung: một thành dày bằng cơ trơn quanh một lớp lót, là nội mạc tử cung.", facts: () => [] },
  endometrium: { text: "Nội mạc tử cung: một lớp lót giàu mạch máu. Nó dày lên mỗi chu kỳ và bong ra lúc hành kinh nếu không có phôi làm tổ.", facts: () => [['thickness', `khoảng ${M.ENDO.low}–${M.ENDO.high} mm (minh họa)`]] },
  cervix: { text: "Cổ tử cung: một vòng cơ ở cổ của tử cung.", facts: () => [] },
  vagina: { text: "Âm đạo: một ống cơ từ cổ tử cung ra bên ngoài.", facts: () => [] },
  oviduct: { text: "Một vòi trứng: các tua của nó đón trứng; lông chuyển và cơ đưa nó về phía tử cung. Thụ tinh xảy ra ở đây.", facts: () => [] },
  ovary: { text: "Một buồng trứng: một nang trứng trưởng thành và giải phóng trứng của nó; nang trứng sau đó trở thành thể vàng.", facts: () => [["số trứng được phóng ra trong một đời", `tối đa khoảng ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "Trứng, được giải phóng lúc rụng trứng, di chuyển xuống vòi trứng.", facts: () => [] },
  egg2: { text: "Trứng: tế bào chất của nó chứa dự trữ thức ăn và phần lớn các bào quan mà phôi bắt đầu có.", facts: () => [['diameter', `khoảng ${M.EGG.d} µm`], ["thể tích so với đầu tinh trùng", `khoảng ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: "Nhân đơn bội của trứng: 23 nhiễm sắc thể, một trong số đó là X.", facts: () => [] },
  cortical: { text: "Hạt vỏ: các túi dưới màng. Khi thụ tinh chúng giải phóng các enzyme làm cứng màng trong suốt.", facts: () => [] },
  zona: { text: "Màng trong suốt: một lớp glycoprotein mà tinh trùng phải bám vào và tiêu hóa để đi xuyên qua.", facts: () => [] },
  corona: { text: "Màng tia: các tế bào nang ở lại quanh trứng sau khi rụng trứng.", facts: () => [] },
  scalesperm: { text: "Một tinh trùng được vẽ cùng tỉ lệ với trứng.", facts: () => [['length', `khoảng ${M.SPERM.length} µm`]] },
  spermhead: { text: "Đầu tinh trùng: một nhân đơn bội với rất ít tế bào chất. 23 nhiễm sắc thể, có X hoặc Y.", facts: () => [['head', `khoảng ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "Acrosome: một túi lớn chứa các enzyme thủy phân phủ trên nhân, được giải phóng để tiêu hóa màng trong suốt.", facts: () => [] },
  midpiece: { text: "Đoạn giữa: một vòng xoắn ti thể tạo ATP cho roi bằng hô hấp hiếu khí.", facts: () => [] },
  flagellum: { text: "Đuôi (roi): các vi ống trượt qua nhau, làm nó đập và tinh trùng bơi.", facts: () => [] },
  fshc: { text: "FSH: làm các nang trứng lớn lên. Estradiol thấp giữ nó ở mức thấp; nó tăng lại khi progesterone giảm vào cuối chu kỳ.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH: thấp trong phần lớn chu kỳ; một đợt tăng vọt, do estradiol cao gây ra, kích hoạt rụng trứng và sự hình thành thể vàng.", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "Estradiol: do nang trứng đang lớn tiết ra. Nó tái tạo nội mạc tử cung và, ở đỉnh của nó, gây ra đợt tăng vọt LH.", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "Progesterone: do thể vàng tiết ra. Nó giữ cho nội mạc tử cung dày và giữ FSH và LH ở mức thấp.", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "Nội mạc tử cung: bong ra lúc hành kinh, được tái tạo dưới tác dụng của estradiol, được giữ dày nhờ progesterone.", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "Ngày của chu kỳ được hiển thị, tính từ ngày đầu tiên của hành kinh.", facts: cyc },
  hypothalamus: { text: "Vùng dưới đồi: tiết GnRH, kích thích tuyến yên giải phóng FSH và LH.", facts: () => [] },
  pituitary: { text: "Thùy trước tuyến yên: tiết FSH và LH. Lượng của chúng được đặt bởi phản hồi từ buồng trứng.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "Buồng trứng: một nang trứng ở nửa đầu của chu kỳ, thể vàng ở nửa sau.", facts: cyc },
  uterus2: { text: "Tử cung: lớp lót của nó theo estradiol và progesterone.", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "GnRH từ vùng dưới đồi; FSH và LH từ tuyến yên đến buồng trứng. Độ mạnh của mũi tên theo mức hormone.", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "Phản hồi: các hormone của buồng trứng tác động ngược lại lên tuyến yên, âm trong phần lớn chu kỳ, dương ngay trước khi rụng trứng.", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "Trứng: một noãn bào cấp hai, dừng ở giảm phân II cho đến khi một tinh trùng đi vào.", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "Màng trong suốt: được các enzyme acrosome tiêu hóa để cho một tinh trùng đi qua, rồi được làm cứng bởi phản ứng vỏ.", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "Tinh trùng ở trứng. Tinh trùng đầu tiên hợp nhất sẽ vào được; những tinh trùng khác bị giữ ở ngoài.", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "Phản ứng acrosome: acrosome giải phóng các enzyme của nó lên màng trong suốt.", facts: () => [] },
  cgran: { text: "Phản ứng vỏ: các hạt vỏ giải phóng enzyme bằng xuất bào làm thay đổi màng trong suốt, ngăn đa thụ tinh.", facts: () => [] },
  pronuclei: { text: "Hai bộ nhiễm sắc thể đơn bội, mỗi giao tử một bộ, kết hợp lại: hợp tử là lưỡng bội.", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "Một đĩa nuôi cấy: trứng và tinh trùng được đưa lại với nhau bên ngoài cơ thể.", facts: () => [] },
  ivfeggs: { text: "Trứng, rồi phôi. Ở mỗi giai đoạn một số bị loại.", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "Có bao nhiêu đạt đến mỗi giai đoạn trong một chu kỳ IVF minh họa.", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "Cánh hoa: ở hoa thụ phấn nhờ côn trùng, lớn và có màu để thu hút côn trùng.", facts: () => [] },
  sepals: { text: "Đài hoa: chúng bảo vệ hoa khi nó còn là nụ.", facts: () => [] },
  fovary: { text: "Bầu nhụy: chứa các noãn. Sau thụ tinh nó phát triển thành quả.", facts: () => [] },
  ovules: { text: "Noãn: mỗi noãn chứa một giao tử cái. Một noãn đã thụ tinh trở thành hạt.", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "Vòi nhụy: nâng đầu nhụy lên; ống phấn mọc xuống qua nó.", facts: () => [] },
  stigma: { text: "Đầu nhụy: một bề mặt dính nơi phấn hoa rơi xuống và nảy mầm.", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "Nhị: mỗi nhị là một bao phấn, tạo phấn hoa, trên một chỉ nhị.", facts: () => [] },
  other: { text: "Một nhị của cây khác: phấn hoa từ nó cho sự thụ phấn chéo.", facts: () => [] },
  pollen: { text: "Một hạt phấn: nó chứa nhân giao tử đực.", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "Ống phấn: mọc từ hạt phấn xuống vòi nhụy và vào một noãn, mang giao tử đực.", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "Đất: cung cấp nước và không khí (oxygen) cho sự nảy mầm.", facts: () => [] },
  testa: { text: "Vỏ hạt: lớp vỏ của hạt. Nó bảo vệ phôi và nứt ra khi hạt hấp thụ nước.", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "Lá mầm: các lá của hạt dự trữ tinh bột, được amylase tiêu hóa để nuôi cây con cho đến khi nó quang hợp được.", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "Rễ mầm: rễ của phôi. Nó nhú ra trước và mọc xuống, neo cây con và hấp thụ nước.", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "Chồi mầm: chồi của phôi. Nó mọc lên phía ánh sáng, nơi những chiếc lá đầu tiên mở ra.", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "Nước được hấp thụ trước: nó làm các tế bào hút nước trở lại và hoạt hóa các enzyme của phôi.", facts: () => [] },
  winged: { text: "Một quả có cánh, bị gió xoay đi xa khỏi cây mẹ: phát tán nhờ gió.", facts: () => [] },
  shift: { text: "Nhau thai tiếp quản từ thể vàng làm nguồn progesterone và estrogen.", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG: do phôi, về sau là nhau thai, tiết ra. Nó giữ cho thể vàng sống trong giai đoạn đầu thai kỳ. Que thử thai phát hiện nó.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG (tương đối)", f(M.hcg(w))]]; } },
  progpc: { text: "Progesterone: cao suốt thai kỳ. Nó duy trì nội mạc tử cung và ngăn tử cung co bóp.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["progesterone (tương đối)", f(M.progP(w))]]; } },
  estpc: { text: "Estrogen: tăng qua thai kỳ. Nó làm cơ tử cung và vú phát triển và chuẩn bị tử cung cho oxytocin.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["estrogen (tương đối)", f(M.estrogenP(w))]]; } },
  brain: { text: "Vùng dưới đồi: nhận xung thần kinh từ cổ tử cung và báo hiệu cho thùy sau tuyến yên.", facts: () => [] },
  pituitary2: { text: "Thùy sau tuyến yên: giải phóng oxytocin, được tạo ra ở vùng dưới đồi, vào máu.", facts: () => [] },
  uterus3: { text: "Thành tử cung: cơ trơn co lại để đáp ứng với oxytocin.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "Thai nhi, đầu hướng xuống. Mỗi cơn co đẩy đầu nó vào cổ tử cung.", facts: () => [] },
  cervix2: { text: "Cổ tử cung: các thụ thể căng ở đây phát hiện áp lực của đầu.", facts: () => [] },
  nerve: { text: "Xung thần kinh từ các thụ thể căng đến vùng dưới đồi: giãn nhiều hơn, nhiều xung hơn.", facts: () => [] },
  oxyt: { text: "Oxytocin: được máu mang đến tử cung, nơi nó làm cơ co lại. Các cơn co mạnh hơn gây giải phóng nhiều hơn: phản hồi dương.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["cường độ co bóp", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `Cường độ cơn co theo vòng, ×${M.BIRTH.gain} mỗi lần (minh họa).`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
