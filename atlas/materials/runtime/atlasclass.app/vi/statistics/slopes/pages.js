// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "Chương 9", title: "Suy luận về hệ số góc", sub: "xu hướng này có thật không?",
    body: `
      <p class="lede">Đường bình phương tối thiểu mô tả một mẫu. Suy luận hỏi đường đó cho ta biết điều gì về đường của toàn bộ tổng thể.</p>
      <p>Một giáo viên chọn ngẫu nhiên ${P.n} học sinh và ghi lại số giờ mỗi em học cho một bài kiểm tra cùng điểm số mỗi em đạt được. Nhìn chung, học càng nhiều giờ thì điểm càng cao. Nhưng xu hướng này có thật không, hay một mẫu nhỏ thế này có thể cho thấy nó chỉ do ngẫu nhiên?</p>
      <p>Hình dựng một tổng thể mà đáp án đã biết. Đường đen là <b>đường hồi quy tổng thể</b>: điểm trung bình tại mỗi số giờ học. Tại mỗi giá trị <i>x</i>, điểm số phân bố chuẩn quanh đường này (các đường cong xanh). Điểm của mỗi học sinh được lấy từ đường cong tại số giờ học của em.</p>
      <p>Đường đỏ được khớp với mẫu: hệ số góc <i>b</i> = ${f(O.b, 3)}, trong khi hệ số góc của tổng thể là β = ${P.beta}. Trong thực tế, ta không bao giờ biết β, và chỉ có <i>b</i>.</p>
      <p>Chương này nêu mô hình, cho thấy <i>b</i> thay đổi thế nào từ mẫu này sang mẫu khác, kiểm tra các điều kiện, xây dựng <b>khoảng tin cậy</b> cho β, <b>kiểm định</b> xem β = 0 hay không, đọc tất cả từ kết quả máy tính, và kết thúc bằng việc chọn đúng phương pháp trong tất cả các phương pháp của khóa học.</p>
    `,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "Một đường tổng thể và một mẫu",
  },
  {
    kicker: '9.1', title: "Mô hình hồi quy tổng thể", sub: "y có phân phối chuẩn tại mỗi giá trị x",
    body: `
      <p class="lede">Suy luận về hệ số góc giả định một mô hình: tại mỗi giá trị của <i>x</i>, các đáp ứng <i>y</i> có phân phối chuẩn, tâm nằm trên một đường thẳng, với độ phân tán như nhau.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>, <b>β</b> và <b>σ</b> là các tham số: hệ số chặn và hệ số góc của đường hồi quy tổng thể, và độ lệch chuẩn của <i>y</i> quanh đường đó, giống nhau với mọi <i>x</i>. Một mẫu ước lượng từng tham số bằng một thống kê:</p>
      <table class="data">
        <tr><th>tham số</th><th>thống kê</th><th>trong hình</th></tr>
        <tr><td>α (hệ số chặn)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β (hệ số góc)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ (độ lệch chuẩn quanh đường)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub> (trung bình của <i>y</i> tại <i>x</i>)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β là mức thay đổi của điểm <b>trung bình</b> cho mỗi giờ học thêm, trên toàn bộ học sinh của trường. Ở đây β = ${P.beta}: tại ${M.BELLS[1]} giờ điểm trung bình là ${M.mu(M.BELLS[1])}, tại ${M.BELLS[2]} giờ là ${M.mu(M.BELLS[2])}.</p>
      <p><i>s</i> ước lượng σ từ các phần dư, chia cho <i>n</i> − 2 vì hai số (<i>a</i> và <i>b</i>) đã được ước lượng trước:</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>Câu hỏi đằng sau mọi kiểm định trong chương này: các điểm có thật sự thẳng hàng không, hay một hệ số góc như <i>b</i> vẫn có thể xuất hiện do ngẫu nhiên dù β bằng 0?</p>
    `,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "Chuẩn tại mỗi x, cùng σ",
  },
  {
    kicker: '9.1', title: "Hệ số góc mẫu thay đổi", sub: "phân phối mẫu của b",
    body: `
      <p class="lede">Một mẫu khác của cùng tổng thể cho một đường khác và một hệ số góc khác. Các hệ số góc từ mọi mẫu có thể có tạo thành <b>phân phối mẫu của <i>b</i></b>.</p>
      <p>Trong hình, giữ nguyên ${P.n} giá trị số giờ học và lấy điểm mới, ${M.NFAN} lần. Mỗi đường khớp (đỏ, rồi xám) nghiêng hơi khác quanh đường thật, và mỗi hệ số góc rơi vào biểu đồ chấm.</p>
      <p>Khi mô hình đúng, phân phối mẫu của <i>b</i> là phân phối chuẩn, tâm tại β (<i>b</i> là một ước lượng <b>không chệch</b>), với độ lệch chuẩn</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>trong đó σ<sub><i>x</i></sub> là độ lệch chuẩn của các giá trị <i>x</i> (chia cho <i>n</i>). ${M.NFAN} hệ số góc có trung bình ${f(M.FAN_MEAN, 2)} và độ lệch chuẩn ${f(M.FAN_SD, 2)}, gần với ${P.beta} và ${f(M.SIGMA_B, 2)}.</p>
      <p><b>Điều làm <i>b</i> ít biến động hơn:</b> ít phân tán quanh đường hơn (σ nhỏ hơn), <i>x</i> phân tán rộng hơn (σ<sub><i>x</i></sub> lớn hơn), và cỡ mẫu lớn hơn. Trải các giá trị <i>x</i> ra xa nhau xác định đường tốt hơn so với dồn chúng lại.</p>
      <p>σ chưa biết nên được thay bằng <i>s</i>, và σ<sub><i>x</i></sub>√<i>n</i> bằng <i>s<sub>x</sub></i>√(<i>n</i> − 1). Ta được <b>sai số chuẩn</b> của hệ số góc, và chuẩn hóa với nó cho phân phối <i>t</i> với <i>n</i> − 2 bậc tự do:</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>
    `,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "Mỗi mẫu có một hệ số góc",
  },
  {
    kicker: '9.2', title: "Điều kiện để suy luận", sub: "LINER: tuyến tính, độc lập, chuẩn, độ lệch chuẩn bằng nhau, ngẫu nhiên",
    body: `
      <p class="lede">Khoảng tin cậy và kiểm định chỉ đáng tin khi mô hình phù hợp. Hãy kiểm tra năm điều kiện, mỗi điều kiện dựa trên dữ liệu, trước khi tính toán.</p>
      <table class="data">
        <tr><th>điều kiện</th><th>cách kiểm tra</th></tr>
        <tr><td><b>L</b> – Tuyến tính (Linear)</td><td>biểu đồ phân tán gần như thẳng; biểu đồ phần dư không có dạng đường cong</td></tr>
        <tr><td><b>I</b> – Độc lập (Independent)</td><td>lấy mẫu không hoàn lại: <i>n</i> ≤ 10% tổng thể</td></tr>
        <tr><td><b>N</b> – Chuẩn (Normal)</td><td>biểu đồ tần suất hoặc biểu đồ chấm của phần dư: không lệch mạnh, không có giá trị ngoại lai</td></tr>
        <tr><td><b>E</b> – Độ lệch chuẩn bằng nhau (Equal SD)</td><td>biểu đồ phần dư: không có dạng hình quạt, độ phân tán như nhau ở mọi <i>x</i></td></tr>
        <tr><td><b>R</b> – Ngẫu nhiên (Random)</td><td>mẫu ngẫu nhiên hoặc thí nghiệm ngẫu nhiên hóa</td></tr>
      </table>
      <p>Với ${P.n} học sinh: biểu đồ phần dư (ở giữa) là một dải không có quy luật quanh 0, không cong và không hình quạt, nên điều kiện tuyến tính và điều kiện độ lệch chuẩn bằng nhau được thỏa mãn. Biểu đồ tần suất của phần dư (bên phải) có một đỉnh và không lệch mạnh; phần dư lớn nhất là ${f(maxRes, 1)}, khoảng ${f(maxRes / O.s, 1)} <i>s</i>, không phải giá trị ngoại lai cực đoan. Các học sinh là một mẫu ngẫu nhiên, và ${P.n} ≤ 10% của ${M.SCHOOL} học sinh trong trường.</p>
      <p><b>Lỗi thường gặp.</b> Hãy kiểm tra tính chuẩn trên <b>phần dư</b>, không phải trên <i>x</i> hay <i>y</i>. Ở đây không có quy tắc “<i>n</i> ≥ 30” nào bỏ qua được biểu đồ phần dư bị lệch. Biểu đồ phần dư cong nghĩa là hệ số góc không phải thước đo phù hợp: không khoảng tin cậy nào sửa được điều đó.</p>`,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Phần dư: không cong, không loe",
  },
  {
    kicker: '9.2', title: "Đọc kết quả hồi quy", sub: "Coef, SE Coef, T, P, S và R-Sq",
    body: `
      <p class="lede">Phần mềm in kết quả hồi quy thành một bảng chuẩn. Mọi số liệu chương này cần đều có trong đó.</p>
      ${M.OUTPUT}
      <p><b>Coef.</b> Hàng Constant cho hệ số chặn <i>a</i>; hàng mang tên biến giải thích cho hệ số góc <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p><b>SE Coef</b> của Hours là <i>SE<sub>b</sub></i> = ${f(O.seB, 3)}. <b>T</b> = Coef/SE Coef = ${O.t}: thống kê kiểm định cho H<sub>0</sub>: β = 0. <b>P</b> = ${O.p.toFixed(3)} là giá trị P hai phía của nó.</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}: điểm thực tế thường lệch khỏi điểm dự đoán khoảng ${f(O.s, 1)} điểm. <b>R-Sq</b> = <i>r</i><sup>2</sup>: ${O.r2}% sự biến thiên của điểm số được giải thích bởi mô hình tuyến tính theo số giờ. Khi đó <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)}, dương giống hệ số góc.</p>
      <p><b>Diễn giải hệ số góc:</b> mỗi giờ học thêm, điểm dự đoán tăng khoảng ${f(O.b, 3)} điểm.</p>
      <p><b>Lỗi thường gặp.</b> T và P ở hàng Constant kiểm định α = 0, hiếm khi là câu hỏi đáng quan tâm. S không phải là <i>SE<sub>b</sub></i>. R-Sq(adj) không cần dùng trong khóa học này.</p>`,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "Đường hồi quy từ bảng kết quả",
  },
  {
    kicker: '9.2', title: "Khoảng tin cậy cho hệ số góc", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>, với <i>n</i> − 2 bậc tự do",
    body: `
      <p class="lede">Khoảng tin cậy cho β là hệ số góc mẫu cộng hoặc trừ một sai số biên.</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>Tính.</b> Với <i>n</i> = ${P.n}, df = ${M.DF} và độ tin cậy 95% thì <i>t</i>* = ${ts}. Từ kết quả của phần mềm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>Kết luận.</b> Chúng ta tin tưởng 95% rằng khoảng từ ${f(I95.lo, 3)} đến ${f(I95.hi, 3)} chứa hệ số góc của đường hồi quy tổng thể biểu diễn mối quan hệ giữa điểm kiểm tra và số giờ học của học sinh trường này. Nghĩa là, điểm trung bình tăng từ ${f(I95.lo, 2)} đến ${f(I95.hi, 2)} điểm cho mỗi giờ học thêm.</p>
      <p><b>Độ tin cậy</b> nói về phương pháp: qua nhiều mẫu lặp lại, khoảng 95% các khoảng tạo theo cách này chứa β. Ở bên phải, ${M.NSTACK - M.MISSES} trong ${M.NSTACK} khoảng từ ${M.NSTACK} mẫu chứa β. Một khoảng cụ thể thì hoặc chứa β hoặc không.</p>
      <p>Hình minh họa thay đổi độ tin cậy từ 80% đến 99%: độ tin cậy cao hơn cần <i>t</i>* lớn hơn và cho khoảng rộng hơn. Ở 99%, <i>t</i>* = ${ts99} và khoảng là ${iv(I99)}.</p>
      <p>Một bài làm đầy đủ nêu tên phương pháp (khoảng tin cậy <i>t</i> cho hệ số góc), kiểm tra các điều kiện, tính toán, và kết luận trong ngữ cảnh.</p>`,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "Khoảng tin cậy cho β",
  },
  {
    kicker: '9.3', title: "Biện luận một nhận định bằng khoảng tin cậy", sub: "hệ số góc được khẳng định có nằm trong các giá trị khả dĩ không?",
    body: `
      <p class="lede">Các giá trị nằm trong khoảng tin cậy là những giá trị khả dĩ của β. Một giá trị được khẳng định mà nằm ngoài khoảng là bằng chứng chống lại khẳng định đó.</p>
      <p><b>Có mối quan hệ không?</b> Nếu β = 0, điểm trung bình không thay đổi theo số giờ: không có quan hệ tuyến tính. 0 không nằm trong khoảng tin cậy 95% ${iv(I95)}, và mọi giá trị trong đó đều dương. Vậy dữ liệu cho bằng chứng thuyết phục rằng β > 0: trong tổng thể, học nhiều giờ hơn đi cùng với điểm trung bình cao hơn.</p>
      <p>Ở mức 99%, khoảng là ${iv(I99)}. Khoảng này chứa 0, nên ở mức đó 0 là khả dĩ: bằng chứng chưa đủ mạnh để loại trừ việc không có mối quan hệ.</p>
      <p><b>Một khẳng định.</b> Một công ty gia sư nói mỗi giờ học thêm đáng giá trung bình ${M.CLAIM} điểm. ${M.CLAIM} nằm trên cả hai khoảng, nên dữ liệu cho bằng chứng thuyết phục chống lại khẳng định này: hệ số góc thật dường như nhỏ hơn.</p>
      <p>Khoảng tin cậy <i>C</i>% và kiểm định hai phía ở α = 1 − <i>C</i> cho cùng kết luận: kiểm định bác bỏ β = β<sub>0</sub> đúng khi β<sub>0</sub> nằm ngoài khoảng. Khoảng tin cậy cho biết nhiều hơn: hệ số góc có thể lớn đến mức nào.</p>
      <p><b>Lỗi thường gặp.</b> Giá trị nằm trong khoảng là khả dĩ, chưa được chứng minh: “0 nằm trong khoảng, nên không có mối quan hệ” là sai. Và “có xác suất 95% để β nằm trong khoảng” cũng sai: β là cố định; 95% là tỉ lệ khoảng chứa β của phương pháp.</p>`,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "0 có hợp lí không? Tuyên bố có hợp lí không?",
  },
  {
    kicker: '9.4', title: "Thiết lập kiểm định cho hệ số góc", sub: "H<sub>0</sub>: β = 0, đối lại với giả thuyết đối mà bạn muốn chứng minh",
    body: `
      <p class="lede">Kiểm định ý nghĩa cho hệ số góc hỏi liệu hệ số góc mẫu có lệch quá xa giá trị giả thuyết, thường là 0, để có thể quy cho may rủi hay không.</p>
      <p><b>Các giả thuyết</b> nói về hệ số góc tổng thể β, không bao giờ về <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0 nghĩa là không có quan hệ tuyến tính: trung bình của <i>y</i> như nhau ở mọi <i>x</i>. Hãy định nghĩa β trong ngữ cảnh: “hệ số góc của đường hồi quy tổng thể biểu diễn mối quan hệ giữa điểm kiểm tra và số giờ học của tất cả học sinh trong trường”. Chọn H<sub>a</sub> từ đề bài, trước khi xem dữ liệu.</p>
      <p>Giáo viên hỏi liệu điểm và số giờ học có quan hệ tuyến tính hay không, nên H<sub>a</sub>: β ≠ 0, tại α = 0.05. Phương pháp là <b>kiểm định <i>t</i> cho hệ số góc</b>, với cùng các điều kiện LINER, đã kiểm tra ở 9.2.</p>
      <p><b>Vì sao cần kiểm định.</b> Bên phải là thế giới của H<sub>0</sub>: đường thật nằm ngang, và các mẫu được lấy từ đó với cùng số giờ và cùng độ phân tán như mẫu của chúng ta. Đường hồi quy của chúng vẫn nghiêng do may rủi. Trong ${M.NNULL} mẫu như vậy, có ${M.NULL_STEEP} mẫu có hệ số góc dốc bằng mẫu của chúng ta, ${f(O.b, 3)}, theo cả hai chiều. Hệ số góc của chúng ta sẽ là bất thường nếu H<sub>0</sub> đúng.</p>
      <p>H<sub>0</sub> có thể nêu một giá trị khác, β = β<sub>0</sub>, chẳng hạn một hệ số góc được khẳng định; kiểm định vẫn như vậy với β<sub>0</sub> thay cho 0.</p>`,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "Thế giới mà β = 0",
  },
  {
    kicker: '9.5', title: "Thực hiện kiểm định cho hệ số góc", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>, và <i>P</i> lấy từ phân phối <i>t</i>",
    body: `
      <p class="lede">Thống kê kiểm định đếm xem hệ số góc mẫu cách hệ số góc giả thuyết bao nhiêu sai số chuẩn.</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>với df = <i>n</i> − 2 = ${M.DF}. Kết quả in ra T = ${O.t}, tính từ <i>b</i> và <i>SE<sub>b</sub></i> chưa làm tròn; dùng giá trị nào cũng được.</p>
      <p><b>Giá trị P</b> là xác suất, nếu H<sub>0</sub> đúng, để có một giá trị <i>t</i> ít nhất xa như vậy. H<sub>a</sub> là hai phía, nên tính cả hai đuôi: <i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)}, như kết quả in ra. Trong hình, các mẫu giả thuyết không ở 9.4 thả giá trị <i>t</i> của chúng lên đường cong <i>t</i>; ${M.NULL_EXTREME} trong ${M.NNULL}, tức ${(M.NULL_EXTREME / M.NNULL).toFixed(3)}, rơi vào hai đuôi màu đỏ.</p>
      <p><b>Diễn giải.</b> Giả sử trong tổng thể không có quan hệ tuyến tính giữa số giờ học và điểm, thì có xác suất ${O.p.toFixed(3)} để chỉ do may rủi mà thu được hệ số góc mẫu cách 0 ít nhất bằng ${f(O.b, 3)}.</p>
      <p><b>Kết luận.</b> Vì <i>P</i> = ${O.p.toFixed(3)} < α = 0.05, bác bỏ H<sub>0</sub>. Có bằng chứng thuyết phục về mối quan hệ tuyến tính giữa số giờ học và điểm kiểm tra của học sinh trường này.</p>
      <p><b>Lỗi thường gặp.</b> Không bao giờ “chấp nhận H<sub>0</sub>”: chỉ nói là không bác bỏ được. Giá trị P không phải xác suất để H<sub>0</sub> đúng. Và các học sinh này tự chọn thời gian học: đây là nghiên cứu quan sát, nên nó chỉ cho thấy sự liên hệ, không chứng tỏ học nhiều hơn <i>gây ra</i> điểm cao hơn. Chỉ thí nghiệm ngẫu nhiên hóa mới hỗ trợ quan hệ nhân quả.</p>`,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "t của chúng ta nằm xa đến đâu?",
  },
  {
    kicker: '9.5', title: "Kiểm định một phía, các tuyên bố khác, sai lầm", sub: "khi giá trị P in ra không phải là đáp án",
    body: `      <p class="lede">T và P trong kết quả máy tính trả lời một câu hỏi: kiểm định hai phía cho β = 0. Các câu hỏi khác cần thêm một bước nhỏ.</p>
      <p><b>Một phía.</b> Với H<sub>a</sub>: β > 0, giá trị P là diện tích một đuôi. Khi <i>b</i> nằm ở phía mà H<sub>a</sub> dự đoán, hãy chia đôi giá trị P được in ra: ${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}. Khi <i>b</i> nằm ở phía còn lại, giá trị P bằng 1 trừ đi giá trị đó, và không có bằng chứng ủng hộ H<sub>a</sub>.</p>
      <p><b>β<sub>0</sub> khác.</b> Để kiểm định tuyên bố của công ty gia sư, H<sub>0</sub>: β = ${M.CLAIM} với H<sub>a</sub>: β < ${M.CLAIM}, hãy tính <i>t</i> bằng tay:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>Với df = ${M.DF}: có bằng chứng mạnh cho thấy hệ số góc thực nhỏ hơn ${M.CLAIM}, như khoảng tin cậy ở mục 9.3 đã cho thấy.</p>
      <p><b>Kiểm định và khoảng tin cậy nhất quán.</b> <i>P</i> = ${O.p.toFixed(3)} < 0.05, và khoảng tin cậy 95% không chứa 0. <i>P</i> = ${O.p.toFixed(3)} > 0.01, và khoảng tin cậy 99% chứa 0.</p>
      <p><b>Sai lầm.</b> <b>Sai lầm loại I</b> ở đây là kết luận số giờ học và điểm có quan hệ tuyến tính trong khi ở tổng thể thì không; xác suất của nó là α. <b>Sai lầm loại II</b> là bỏ sót một mối quan hệ có thật. Mẫu lớn hơn, <i>x</i> phân tán rộng hơn và α lớn hơn đều làm sai lầm loại II ít xảy ra hơn.</p>`,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "Phần đuôi vượt quá t",
  },
  {
    kicker: '9.6', title: "Chọn phương pháp suy luận", sub: "chọn phương pháp phù hợp với câu hỏi",
    body: `
      <p class="lede">Mỗi thủ tục trong khóa học trả lời một loại câu hỏi. Ba câu hỏi về dữ liệu giúp chọn ra thủ tục đó.</p>
      <p><b>1. Đo cái gì?</b> Một phạm trù cho mỗi cá thể (tỉ lệ, số đếm), một số (trung bình), hoặc hai số cho mỗi cá thể (hệ số góc). <b>2. Có bao nhiêu mẫu hay nhóm,</b> và chúng có ghép cặp không? <b>3. Ước lượng hay kiểm định?</b> “Lớn bao nhiêu…” hoặc “ước lượng…” cần một khoảng tin cậy; “có bằng chứng thuyết phục không…” cần một kiểm định.</p>
      <table class="data">
        <tr><th>thủ tục</th><th>khi nào</th></tr>
        <tr><td>1-prop <i>z</i></td><td>một biến phân loại, một mẫu: <i>p</i></td></tr>
        <tr><td>2-prop <i>z</i></td><td>một biến phân loại, hai nhóm: <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² độ phù hợp</td><td>một biến phân loại, so cả phân phối của nó với một khẳng định</td></tr>
        <tr><td>1-sample <i>t</i></td><td>một biến định lượng, một mẫu: μ</td></tr>
        <tr><td>paired <i>t</i></td><td>hai phép đo trên mỗi cá thể: μ<sub>diff</sub></td></tr>
        <tr><td>2-sample <i>t</i></td><td>một biến định lượng, hai nhóm độc lập: μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² đồng nhất</td><td>một biến phân loại, nhiều mẫu hay nhiều phương pháp xử lí riêng biệt</td></tr>
        <tr><td>χ² độc lập</td><td>hai biến phân loại trong một mẫu</td></tr>
        <tr><td><i>t</i> cho hệ số góc</td><td>hai biến định lượng, quan hệ tuyến tính: β</td></tr>
      </table>
      <p><b>Manh mối trong cách diễn đạt:</b> “tỉ lệ”, “phần trăm” → <i>z</i>; “trung bình” → <i>t</i>; “mối quan hệ” giữa các biến phân loại → χ²; giữa các biến định lượng → hệ số góc.</p>
      <p><b>Lỗi thường gặp.</b> Phân tích dữ liệu ghép cặp như hai mẫu (những người được đo hai lần là ghép cặp). Nhầm giữa đồng nhất và độc lập: điều này phụ thuộc vào thiết kế, nhiều mẫu hay một mẫu. Câu hỏi về tương quan cần kiểm định hệ số góc, không phải kiểm định χ².</p>`,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "Thủ tục nào?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "Đường hồi quy tổng thể, μ<sub>y</sub> = α + βx: điểm trung bình của tất cả học sinh trong trường học x giờ. Được dựng ở đây để có thể nhìn thấy; trong thực tế thì không biết được.", facts: () => [['α', `${P.alpha}`], ['β', `${P.beta} điểm mỗi giờ`]] },
  bells: { text: "Phân phối điểm ở mỗi số giờ học: phân phối chuẩn, có tâm nằm trên đường thẳng, với cùng độ lệch chuẩn σ tại mọi x. Đó là mô hình mà suy luận về hệ số góc giả định.", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`trung bình tại ${x} giờ`, `${M.mu(x)}`])] },
  sample: { text: `Một mẫu ngẫu nhiên gồm ${P.n} học sinh. Mỗi điểm xuất hiện trên đường thẳng rồi trượt đến điểm số của nó: một giá trị lấy từ đường cong chuẩn tại số giờ học đó.`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄ (giờ)", f(M.FIT.mx, 2)], ["ȳ (điểm)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "Đường bình phương tối thiểu của mẫu này. Hệ số góc b ước lượng β; một mẫu khác sẽ cho một đường khác.", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `Các mẫu mới gồm ${P.n} điểm số tại cùng số giờ học, mỗi mẫu có đường hồi quy riêng (màu đỏ), vài đường gần nhất màu xám. Chúng nghiêng quanh đường thẳng thật.`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["hệ số góc b của nó", f(c.b, 3)], ["SE_b của nó", f(c.se, 3)]]; } },
  dotplot: { text: "Mỗi quả bóng là hệ số góc của một mẫu. Cùng nhau chúng cho thấy phân phối mẫu của b: có tâm tại β, phân phối chuẩn, với độ lệch chuẩn σ_b = σ/(σ_x√n).",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["trung bình của b cho đến nay", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `${P.n} học sinh: số giờ học và điểm kiểm tra.`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "Đường bình phương tối thiểu, như kết quả máy tính in ra: score-hat = a + b(hours).", facts: () => [["a (Coef của Hằng số)", f(O.a, 3)], ["b (Coef của Số giờ)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "Mỗi đoạn màu xanh là một phần dư, y − ŷ: điểm nằm trên (+) hay dưới (−) đường thẳng bao xa.", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "Phần dư theo x. Một dải không có quy luật quanh 0 cho thấy đường thẳng phù hợp (tuyến tính) và độ phân tán như nhau tại mọi x (độ lệch chuẩn bằng nhau). Một đường cong hay hình quạt sẽ vi phạm một điều kiện.", facts: () => [["|phần dư| lớn nhất", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "Biểu đồ tần suất của các phần dư: một đỉnh, gần đối xứng, không có giá trị ngoại lai mạnh. Vì vậy điều kiện chuẩn là hợp lí.", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "Một đường cong t có tâm tại b và độ phân tán SE_b, df = n − 2: nơi β có thể nằm, dựa trên mẫu này. Vùng giữa màu đỏ là mức tin cậy.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b. Mức tin cậy cao hơn cần t* lớn hơn và làm khoảng tin cậy rộng hơn.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `Hai giá trị của β cần đánh giá: 0 (không có quan hệ tuyến tính) và ${M.CLAIM} (tuyên bố của công ty gia sư). Mỗi giá trị chỉ hợp lí khi khoảng tin cậy chứa nó.`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "bên trong: hợp lí" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `Các khoảng tin cậy từ ${M.NSTACK} mẫu khác nhau của cùng một tổng thể. Khoảng 95% các khoảng như vậy chứa β; các khoảng màu đỏ không chứa.`, facts: () => [["chứa β", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `Một tổng thể với β = 0: một đường thẳng nằm ngang tại ȳ, với độ phân tán s. Các mẫu lấy từ đó, tại cùng số giờ học, vẫn cho các đường nghiêng do ngẫu nhiên.`, facts: () => [["mẫu theo giả thuyết không", `${M.NNULL}`], ["hệ số góc dốc như của chúng ta", `${M.NULL_STEEP}`]] },
  ours: { text: "Mẫu của chúng ta và đường hồi quy của nó. Hệ số góc này sẽ bất thường nếu H₀: β = 0 đúng.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `Phân phối t với df = n − 2 = ${M.DF}: phân phối mẫu của t = b/SE_b khi β = 0. Ở đây được co giãn theo ${M.NNULL} mẫu null.`, facts: () => [['df', `${M.DF}`], ["t* cho 95%", ts]] },
  pvalue: { text: "Giá trị P: cả hai đuôi vượt quá ±t, vì Hₐ là β ≠ 0. Giá trị nhỏ: dữ liệu như của chúng ta hiếm khi xảy ra nếu β bằng 0.", facts: () => [['t', `${O.t}`], ["P (hai phía)", O.p.toFixed(3)], ["P (một phía)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "Thống kê t của chúng ta: hệ số góc mẫu lớn hơn 0 bấy nhiêu sai số chuẩn.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T (kết quả)", `${O.t}`]] },
  nullts: { text: "Giá trị t của mỗi mẫu null từ mục 9.4, thả xuống đường cong t. Các điểm đỏ nằm xa ít nhất bằng mẫu của chúng ta: tỉ lệ của chúng ước lượng giá trị P.", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["mẫu theo giả thuyết không", `${k}`], ["cực đoan như vậy", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "Một câu hỏi, như đề thi có thể hỏi. Hãy đọc xem đo cái gì, có bao nhiêu nhóm, và đề yêu cầu ước lượng hay kiểm định.", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "Chín phương pháp của khóa học: tỉ lệ và χ² cho dữ liệu phân loại, t cho trung bình, kiểm định hệ số góc cho hai biến định lượng.", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};
