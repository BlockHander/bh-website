// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Suy luận về trung bình", sub: "Các thủ tục t cho μ",
    body: `
      <p class="lede">Trung bình mẫu là một ước lượng tốt cho trung bình tổng thể, nhưng chỉ là ước lượng. Suy luận về trung bình cho biết ước lượng đó tốt đến mức nào, chỉ dựa vào mẫu.</p>
      <p>Hình là một mô phỏng, nên lần này ta biết giá trị thật: một tổng thể có trung bình <i>μ</i> = ${M.CAP.mu} và độ lệch chuẩn ${M.CAP.sigma}. Hết lần này đến lần khác, một mẫu ngẫu nhiên cỡ ${M.CAP.n} được lấy, và chỉ từ mẫu đó ta dựng một khoảng, <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>.</p>
      <p>Các khoảng dịch chuyển theo mẫu của chúng. ${M.CAP_HITS} trong ${M.CAP.reps} khoảng này chứa <i>μ</i>; khoảng bị trượt có màu đỏ. Về lâu dài, ${M.CAP.C * 100}% các khoảng chứa được giá trị đó, và đó chính là ý nghĩa của “tin cậy 95%”.</p>
      <p>Chương này: vì sao dùng <i>t</i> chứ không phải <i>z</i> (7.1); khoảng tin cậy và kiểm định ý nghĩa cho một trung bình (7.2–7.5), kể cả dữ liệu ghép cặp; tương tự cho hiệu của hai trung bình (7.6–7.9); và cách chọn một thủ tục (7.10).</p>`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "Hai mươi mẫu, hai mươi khoảng tin cậy",
  },
  {
    kicker: '7.1', title: "Các phân phối t", sub: "có cần lo về sai số không?",
    body: `
      <p class="lede">Để chuẩn hóa <i>x̄</i> ta cần <i>σ</i>, nhưng hầu như không bao giờ biết nó. Thay <i>s</i> của mẫu vào chỗ đó cho ta một thống kê biến thiên nhiều hơn <i>z</i>: nó có <b>phân phối <i>t</i></b>.</p>
      <p>Với một mẫu ngẫu nhiên, <i>x̄</i> có trung bình <i>μ</i> và độ lệch chuẩn <i>σ</i>/√<i>n</i>. Dùng <i>s</i> thay cho <i>σ</i>, <b>sai số chuẩn</b> của <i>x̄</i> là <i>s</i>/√<i>n</i>, và</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> cũng thay đổi từ mẫu này sang mẫu khác, và trong mẫu nhỏ nó thường quá nhỏ, nên <i>t</i> rơi xa 0 thường xuyên hơn <i>z</i>. Phân phối <i>t</i> có tâm ở 0, đối xứng và hình chuông, với <b>đuôi nặng hơn</b> phân phối chuẩn tắc. <b>Bậc tự do</b> quyết định hình dạng của nó: khi <i>df</i> tăng, <i>s</i> xác định <i>σ</i> tốt hơn và đường cong tiến gần đến phân phối chuẩn.</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th><i>t</i>* cho 95%</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>Trong hình: với <i>df</i> = 4, P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)}, so với ${M.normBeyond(M.TD.beyond).toFixed(3)} của <i>z</i>. Nếu dùng <i>z</i>* = ${M.Z95.toFixed(2)} với mẫu nhỏ, các khoảng sẽ quá hẹp: chúng chứa <i>μ</i> ít thường xuyên hơn mức chúng tuyên bố. <i>t</i>* sửa lại điều đó.</p>
      <p><b>Sai sót luôn có thể xảy ra.</b> Một khoảng tin cậy có thể trượt <i>μ</i>; một kiểm định có thể bác bỏ một giả thuyết không đúng (sai lầm loại I) hoặc không bác bỏ một giả thuyết không sai (loại II). Các phương pháp cho biết tần suất sai, chứ không cho biết lần này có sai hay không.</p>`,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "Đuôi dày hơn phân phối chuẩn",
  },
  {
    kicker: '7.2', title: "Khoảng tin cậy cho μ", sub: "thống kê ± (giá trị tới hạn)(sai số chuẩn)",
    body: `
      <p class="lede"><b>Khoảng tin cậy <i>t</i> một mẫu</b> ước lượng trung bình tổng thể <i>μ</i> từ một mẫu ngẫu nhiên.</p>
      <p>Một máy pha cà phê được cài đặt để rót ${F.mu0} mL. Một mẫu ngẫu nhiên gồm ${F.n} cốc (mL):</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL, <i>s</i> = ${f(O.s)} mL. Với <i>df</i> = ${O.df}, <i>t</i>* = ${O.ts.toFixed(3)} cho độ tin cậy 95%.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>Trong hình, quả cầu xanh là <i>x̄</i>, thanh sẫm dài một sai số chuẩn về mỗi phía, thanh đỏ là cả khoảng tin cậy: <i>t</i>* sai số chuẩn về mỗi phía.</p>
      <p><b>Diễn giải trong ngữ cảnh:</b> ta tin cậy 95% rằng khoảng từ ${f(O.lo)} đến ${f(O.hi)} mL chứa thể tích trung bình thật của tất cả các cốc mà máy này rót.</p>
      <p><b>Sai số biên</b>, <i>t</i>*·<i>s</i>/√<i>n</i>, tăng theo mức tin cậy (90%: ±${f(M.ONE90.me)}; 99%: ±${f(M.ONE99.me)}) và giảm khi <i>n</i> tăng, theo tỉ lệ 1/√<i>n</i>: mẫu lớn gấp bốn thì sai số biên giảm một nửa.</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* lần sai số chuẩn",
  },
  {
    kicker: '7.2', title: "Kiểm tra các điều kiện", sub: "ngẫu nhiên, 10%, và phân phối chuẩn hoặc mẫu lớn",
    body: `
      <p class="lede">Khoảng tin cậy hoặc kiểm định <i>t</i> chỉ đáng tin khi ba điều kiện được thỏa mãn. Hãy nêu từng điều kiện, trong ngữ cảnh, trước khi tính.</p>
      <p><b>Ngẫu nhiên.</b> Dữ liệu đến từ một mẫu ngẫu nhiên hoặc một thí nghiệm có phân nhóm ngẫu nhiên.</p>
      <p><b>10%.</b> Khi lấy mẫu không hoàn lại, <i>n</i> ≤ 10% tổng thể, để các quan sát gần như độc lập.</p>
      <p><b>Chuẩn/Mẫu lớn.</b> Tổng thể xấp xỉ phân phối chuẩn, hoặc <i>n</i> ≥ 30. Nếu <i>n</i> < 30 và không biết dạng của tổng thể, hãy vẽ đồ thị mẫu: không được lệch mạnh và không có giá trị ngoại lai.</p>
      <p>Hình có ba mẫu trên cùng một thang đo.</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>mẫu</th><th>Chuẩn/Mẫu lớn?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>gần đối xứng, không có giá trị ngoại lai</td><td>có</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>lệch phải mạnh, ${nOut} giá trị ngoại lai</td><td>không</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>lệch phải</td><td>có, <i>n</i> ≥ 30</td></tr>
      </table>
      <p>Ở B, <i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)} và <i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)}, nên mọi giá trị lớn hơn ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)} là ngoại lai: ${M.COND_OUT.map(v => f(v, 1)).join(', ')} là một giá trị như vậy. Chỉ với ${M.COND.B.length} giá trị, <i>x̄</i> và <i>s</i> bị nó kéo lệch, và thủ tục <i>t</i> không an toàn. C cũng lệch, nhưng với ${M.COND.C.length} giá trị, định lí giới hạn trung tâm làm cho phân phối mẫu của <i>x̄</i> gần với phân phối chuẩn.</p>
      <p>Với các cốc cà phê, ${F.n} < 30, nhưng biểu đồ chấm cho thấy không lệch mạnh và không có giá trị ngoại lai, nên khoảng tin cậy ở 7.2 vẫn hợp lệ.</p>`,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "Mẫu nào dùng được phân phối t?",
  },
  {
    kicker: '7.3', title: "Biện luận một nhận định bằng khoảng tin cậy", sub: "các giá trị hợp lí của μ",
    body: `
      <p class="lede">Khoảng tin cậy cho các giá trị hợp lí của <i>μ</i>. Giá trị được tuyên bố nằm ngoài khoảng là không hợp lí; giá trị nằm trong khoảng là hợp lí, nhưng chưa được chứng minh.</p>
      <p>Nhà sản xuất máy tuyên bố máy rót trung bình ${F.mu0} mL. Khoảng tin cậy 95%, từ ${f(O.lo)} đến ${f(O.hi)} mL, không chứa ${F.mu0} (đường xanh). Mọi giá trị hợp lí đều nhỏ hơn giá trị này: khoảng tin cậy cho bằng chứng thuyết phục rằng máy rót trung bình ít hơn ${F.mu0} mL.</p>
      <p>Ở độ tin cậy 99%, khoảng là từ ${f(M.ONE99.lo)} đến ${f(M.ONE99.hi)} mL. Khoảng này chứa ${F.mu0}, nên ở mức này tuyên bố đó là hợp lí. Độ tin cậy cao hơn nghĩa là khoảng rộng hơn và loại bỏ được ít giá trị hơn.</p>
      <p><b>“Tin cậy 95%” nghĩa là gì.</b> Phương pháp này chứa <i>μ</i> trong 95% tất cả các mẫu ngẫu nhiên có thể có, như trong hình mở đầu. Một khoảng cụ thể này hoặc chứa <i>μ</i> hoặc không; ta không biết là trường hợp nào.</p>
      <p><b>Những sai lầm thường gặp.</b></p>
      <ul>
        <li>“Có xác suất 95% để <i>μ</i> nằm giữa ${f(O.lo)} và ${f(O.hi)}.” Sai: <i>μ</i> là cố định; xác suất thuộc về phương pháp.</li>
        <li>“95% số cốc chứa từ ${f(O.lo)} đến ${f(O.hi)} mL.” Sai: khoảng này dành cho <i>trung bình</i>, không phải cho từng cốc, vốn biến thiên nhiều hơn nhiều.</li>
        <li>“250 nằm trong khoảng tin cậy 99%, nên trung bình là 250.” Sai: đó chỉ là một trong nhiều giá trị hợp lí.</li>
      </ul>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "250 có phải là một giá trị trung bình hợp lí không?",
  },
  {
    kicker: '7.4', title: "Thiết lập kiểm định cho μ", sub: "các giả thuyết về trung bình tổng thể",
    body: `      <p class="lede">Một <b>kiểm định <i>t</i> một mẫu</b> cho biết mẫu có đưa ra bằng chứng thuyết phục chống lại giá trị <i>μ</i><sub>0</sub> được khẳng định của trung bình tổng thể hay không.</p>
      <p>Một người kiểm tra chất lượng xem máy có bị lệch khỏi mức chuẩn hay không, theo cả hai hướng:</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>trong đó <i>μ</i> là thể tích trung bình thực, tính bằng mL, của tất cả các cốc mà máy rót. Các giả thuyết là về tham số <i>μ</i>, không bao giờ về <i>x̄</i>, và được chọn trước khi xem dữ liệu. Nếu chỉ quan tâm đến việc rót thiếu, thì <i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0} sẽ là giả thuyết một phía.</p>
      <p>Mức ý nghĩa, <i>α</i> = 0.05, cũng được chọn trước: đó là xác suất mắc sai lầm loại I, tức bác bỏ <i>H</i><sub>0</sub> khi nó đúng.</p>
      <p>Các điều kiện giống như với khoảng tin cậy: mẫu ngẫu nhiên; ${F.n} cốc ít hơn 10% tổng số cốc được rót; không có độ lệch mạnh hay giá trị ngoại lai trong mẫu, vì ${F.n} < 30.</p>
      <p>Câu hỏi mà kiểm định trả lời: trung bình mẫu, ${f(O.xbar)} mL (màu xanh), thấp hơn ${F.mu0}. Nó có thấp hơn đủ xa, tính theo số sai số chuẩn, để ngẫu nhiên khó có thể là lời giải thích không?</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "x̄ cách 250 bao xa?",
  },
  {
    kicker: '7.5', title: "Thực hiện kiểm định cho μ", sub: "thống kê t và giá trị p",
    body: `      <p class="lede">Thống kê kiểm định đếm xem <i>x̄</i> cách <i>μ</i><sub>0</sub> bao nhiêu sai số chuẩn. <b>Giá trị p</b> là xác suất thu được kết quả ít nhất cực đoan như vậy nếu <i>H</i><sub>0</sub> đúng.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p>Với <i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0}, cả hai phía đều được tính (màu đỏ): giá trị p = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}.</p>
      <p><b>Kết luận trong ngữ cảnh.</b> Vì ${p3(M.P1)} < <i>α</i> = 0.05, ta bác bỏ <i>H</i><sub>0</sub>. Có bằng chứng thuyết phục rằng thể tích trung bình thực của tất cả các cốc mà máy này rót không phải là ${F.mu0} mL.</p>
      <p><b>Diễn giải giá trị p:</b> giả sử trung bình thực là ${F.mu0} mL, thì có xác suất ${p3(M.P1)} thu được một trung bình mẫu cách ${F.mu0} ít nhất ${f(O.xbar)} mL, theo cả hai hướng, chỉ do ngẫu nhiên trong một mẫu ngẫu nhiên gồm ${F.n} cốc.</p>
      <p>Kiểm định này phù hợp với khoảng tin cậy 95% của 7.3, khoảng đó loại ${F.mu0} ra: một kiểm định hai phía ở mức <i>α</i> = 0.05 bác bỏ đúng những giá trị mà khoảng tin cậy 95% loại ra. Ở mức <i>α</i> = 0.01 ta sẽ không bác bỏ, vì ${F.mu0} nằm trong khoảng tin cậy 99%.</p>
      <p>Không bác bỏ không bao giờ chứng tỏ <i>H</i><sub>0</sub> đúng; nó chỉ cho biết bằng chứng chưa đủ thuyết phục.</p>`,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "Giá trị p: cả hai phía",
  },
  {
    kicker: '7.5', title: "Dữ liệu ghép cặp", sub: "một mẫu gồm các hiệu",
    body: `      <p class="lede">Khi mỗi cá thể được đo hai lần, hoặc các cá thể đi theo cặp ghép, hãy phân tích các <b>hiệu</b>: chúng tạo thành một mẫu, và các phương pháp <i>t</i> một mẫu áp dụng cho chúng.</p>
      <p>${M.PAIR.n} học sinh được chọn ngẫu nhiên làm bài kiểm tra tốc độ đọc (từ mỗi phút) trước và sau một khóa học ngắn. Trên hình, mỗi học sinh là một thanh nối giá trị trước (màu xám) với giá trị sau (màu đen). Các thanh trượt về để bắt đầu từ 0, và độ dài của chúng là các hiệu <i>d</i> = sau − trước:</p>
      <table class="data">
        <tr><th>trước</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>sau</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)}, <i>s</i><sub><i>d</i></sub> = ${f(PD.s)}. Kiểm định <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0 với <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0, trong đó <i>μ</i><sub><i>d</i></sub> là mức tăng trung bình thực của những học sinh như thế này.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>giá trị p = ${p3(M.P_PAIR)}: có bằng chứng thuyết phục rằng khóa học làm tăng tốc độ đọc trung bình. Khoảng tin cậy 95% cho <i>μ</i><sub><i>d</i></sub> là từ ${f(PD.lo)} đến ${f(PD.hi)} từ mỗi phút (màu đỏ).</p>
      <p>Các điều kiện được kiểm tra trên các hiệu: mẫu ngẫu nhiên, ${PD.n} < 10% tổng số học sinh như vậy, và vì ${PD.n} < 30, biểu đồ chấm của các hiệu không có độ lệch mạnh hay giá trị ngoại lai.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "Các cặp trở thành các hiệu",
  },
  {
    kicker: '7.6', title: "Khoảng tin cậy cho μ₁ − μ₂", sub: "hai mẫu độc lập",
    body: `      <p class="lede">Để so sánh trung bình của hai tổng thể (hoặc hai phương pháp xử lí), dùng <b>khoảng tin cậy <i>t</i> hai mẫu</b> cho <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub>.</p>
      <p>Một người đánh giá thử các mẫu ngẫu nhiên của hai nhãn hiệu pin trong cùng một chiếc đèn pin (số giờ phát sáng):</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i> (h)</th><th><i>s</i> (h)</th></tr>
        <tr><td>nhãn hiệu A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>nhãn hiệu B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>Bậc tự do.</b> Công nghệ dùng một công thức cho <i>df</i> = ${TT.df.toFixed(1)} ở đây, nên <i>t</i>* = ${TT.ts.toFixed(3)}. Nếu không có công nghệ, lựa chọn thận trọng là giá trị nhỏ hơn của <i>n</i> − 1 = ${TT.dfc}, <i>t</i>* = ${TT.tsc.toFixed(3)}: khoảng rộng hơn một chút, (${f(M.CI_C[0])}, ${f(M.CI_C[1])}). Hãy nêu rõ bạn dùng cách nào.</p>
      <p><b>Điều kiện:</b> hai mẫu ngẫu nhiên độc lập (hoặc hai nhóm được lập bằng phân công ngẫu nhiên); mỗi <i>n</i> ≤ 10% tổng thể của nó; mỗi <i>n</i> ≥ 30, hoặc cả hai mẫu đều không có độ lệch mạnh hay giá trị ngoại lai.</p>
      <p><b>Diễn giải:</b> chúng ta tin tưởng 95% rằng khoảng từ ${f(TT.lo)} đến ${f(TT.hi)} giờ chứa hiệu thật của thời lượng pin trung bình, nhãn hiệu A trừ nhãn hiệu B.</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "Hai mẫu, một hiệu",
  },
  {
    kicker: '7.7', title: "Biện luận một nhận định về μ₁ − μ₂", sub: "số 0 nằm ở đâu?",
    body: `      <p class="lede">Với hiệu của hai trung bình, giá trị cần tìm thường là 0: không có sự khác biệt. Nếu 0 nằm ngoài khoảng tin cậy, khoảng tin cậy đó cho bằng chứng thuyết phục về sự khác biệt.</p>
      <p><b>Nhận định 1: nhãn hiệu A dùng được lâu hơn trung bình.</b> Mọi giá trị từ ${f(TT.lo)} đến ${f(TT.hi)} giờ đều dương, nên 0 không hợp lí: có bằng chứng thuyết phục rằng <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, tức là nhãn hiệu A dùng được lâu hơn trung bình.</p>
      <p><b>Nhận định 2: nhãn hiệu A dùng được lâu hơn trung bình ít nhất ${M.TWO.claim} giờ.</b> ${M.TWO.claim} nằm trong khoảng tin cậy, nên nó hợp lí, nhưng các giá trị thấp hơn nhiều cũng vậy, xuống tới ${f(TT.lo)}. Khoảng tin cậy không cho bằng chứng thuyết phục ủng hộ nhận định này (cũng không chống lại nó).</p>
      <p>Hãy đọc dấu theo thứ tự phép trừ. A − B từ ${f(TT.lo)} đến ${f(TT.hi)} là cùng một phát biểu với B − A từ ${f(-TT.hi)} đến ${f(-TT.lo)}.</p>
      <p>Kết luận là về trung bình của các tổng thể được lấy mẫu. Nếu dữ liệu đến từ một thí nghiệm ngẫu nhiên hóa, kết luận còn nói về quan hệ nhân quả; với các mẫu ngẫu nhiên thì không.</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0 nằm ngoài; 2 nằm trong",
  },
  {
    kicker: '7.8', title: "Thiết lập kiểm định cho μ₁ − μ₂", sub: "ghép cặp hay hai mẫu?",
    body: `
      <p class="lede">Trước hết hãy xác định dữ liệu được thu thập như thế nào. Hai phép đo trên mỗi cá thể, hay các cặp dữ liệu ghép cặp, cần dùng <b>kiểm định <i>t</i> ghép cặp</b> trên các hiệu; hai nhóm độc lập cần dùng <b>kiểm định <i>t</i> hai mẫu</b>.</p>
      <p>Với hai nhóm độc lập:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>trong đó cần xác định <i>μ</i><sub>1</sub> và <i>μ</i><sub>2</sub> theo ngữ cảnh và nói rõ số nào trừ số nào. Với dữ liệu ghép cặp, tham số là hiệu trung bình duy nhất <i>μ</i><sub><i>d</i></sub>.</p>
      <p><b>Vì sao điều này quan trọng.</b> Tốc độ đọc của 7.5, bị xử lí sai như hai mẫu độc lập:</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>giá trị p</th></tr>
        <tr><td>ghép cặp (đúng)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>hai mẫu (sai)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>Cùng các trung bình, cùng hiệu ${f(W.d)}. Nhưng các học sinh khác nhau nhiều hơn hẳn (<i>s</i> ≈ ${f(W.B.s, 0)} từ mỗi phút) so với mức thay đổi của từng học sinh (<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}). Phép phân tích hai mẫu coi toàn bộ độ phân tán giữa các học sinh là nhiễu; ghép cặp loại bỏ nó. Trong hình, khoảng màu xanh là phép phân tích sai, khoảng màu đỏ là phép phân tích đúng.</p>
      <p>Thủ tục hai mẫu cũng đòi hỏi các nhóm phải độc lập, mà điểm trước và sau của cùng một học sinh thì không độc lập.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "Cùng một dữ liệu, hai cách phân tích",
  },
  {
    kicker: '7.9', title: "Thực hiện kiểm định cho μ₁ − μ₂", sub: "kiểm định t hai mẫu",
    body: `      <p class="lede">Thống kê kiểm định là hiệu của các trung bình mẫu, trừ đi giá trị của nó dưới <i>H</i><sub>0</sub>, tính theo số sai số chuẩn.</p>
      <p>Người đánh giá ở 7.6 đã hỏi trước xem nhãn hiệu A có dùng được lâu hơn không. <i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0, <i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, trong đó mỗi <i>μ</i> là tuổi thọ trung bình thực của nhãn hiệu đó trong chiếc đèn pin này, ở mức <i>α</i> = 0.05.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p>Với <i>df</i> = ${TT.df.toFixed(1)} (công nghệ), giá trị p là P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)}, phần đuôi màu đỏ (được phóng to ở góc); với <i>df</i> = ${TT.dfc} thận trọng thì là ${p3(M.P2C)}. Dù thế nào nó cũng nhỏ hơn 0.05.</p>
      <p><b>Kết luận:</b> bác bỏ <i>H</i><sub>0</sub>. Có bằng chứng thuyết phục rằng pin nhãn hiệu A dùng được lâu hơn pin nhãn hiệu B trung bình trong chiếc đèn pin này.</p>
      <p>Đừng gộp hai độ lệch chuẩn: chương trình AP dùng sai số chuẩn không gộp ở trên. Và đừng chạy hai kiểm định một mẫu rồi so sánh chúng: câu hỏi là về hiệu, nên phương pháp cũng phải như vậy.</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "A có tuổi thọ dài hơn không?",
  },
  {
    kicker: '7.10', title: "Chọn thủ tục", sub: "lựa chọn, thực hiện và trình bày",
    body: `
      <p class="lede">Phần lớn công việc nằm ở việc chọn đúng quy trình. Hãy hỏi theo thứ tự: tham số thuộc loại nào, có bao nhiêu mẫu, và cần ước lượng hay kiểm định?</p>
      <p><b>Trung bình hay tỉ lệ?</b> Dữ liệu định lượng (mỗi cá thể có một số đo) dẫn đến trung bình <i>μ</i> và <i>t</i>. Dữ liệu định tính (có hoặc không) dẫn đến tỉ lệ <i>p</i> và <i>z</i> (Chương 6). Với trung bình ta dùng <i>t</i> vì <i>σ</i> được ước lượng bằng <i>s</i>.</p>
      <p><b>Một mẫu, mẫu cặp hay hai mẫu?</b> Dữ liệu cặp là một mẫu gồm các hiệu. Hai mẫu độc lập, hoặc hai nhóm xử lí, dùng các quy trình hai mẫu.</p>
      <p><b>Khoảng tin cậy hay kiểm định?</b> “Ước lượng” hoặc “bao nhiêu” cần một khoảng tin cậy; “có bằng chứng thuyết phục không” cần một kiểm định.</p>
      <table class="data">
        <tr><th>quy trình</th><th>sai số chuẩn</th><th><i>df</i></th></tr>
        <tr><td><i>t</i> một mẫu</td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td><i>t</i> mẫu cặp</td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1 (số cặp)</td></tr>
        <tr><td><i>t</i> hai mẫu</td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>dùng công nghệ, hoặc lấy <i>n</i> − 1 nhỏ hơn</td></tr>
      </table>
      <p><b>Sau đó trình bày</b>, theo bốn bước: <b>Nêu</b> tham số và các giả thuyết (hoặc mức tin cậy) trong ngữ cảnh; <b>Lập kế hoạch</b>: gọi tên quy trình và kiểm tra các điều kiện ngẫu nhiên, 10% và chuẩn/mẫu lớn; <b>Thực hiện</b>: thống kê kiểm định, <i>df</i> và giá trị p hoặc khoảng tin cậy; <b>Kết luận</b> trong ngữ cảnh, gắn với <i>α</i>, không khẳng định vượt quá những gì thiết kế cho phép.</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "Thủ tục nào?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `Tổng thể, mà ta chỉ biết được vì đây là mô phỏng: phân phối chuẩn, trung bình ${M.CAP.mu}, độ lệch chuẩn ${M.CAP.sigma}. Trong thực tế, đây là thứ ta không thể nhìn thấy.`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `Một mẫu ngẫu nhiên gồm ${M.CAP.n} phần tử từ tổng thể, và trung bình mẫu x̄ của nó (màu xanh). Mỗi mẫu mới có x̄ khác và s khác.`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `Một khoảng tin cậy t 95% cho mỗi mẫu, x̄ ± t*·s/√n với t* = ${M.CAPS[0].ts.toFixed(3)} (df = ${M.CAP.n - 1}). Khoảng màu đen chứa μ, khoảng màu đỏ thì không. Qua nhiều mẫu, 95% số khoảng chứa μ.`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["chứa μ", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "Trung bình tổng thể μ, tham số mà mọi khoảng tin cậy cố gắng bao phủ. Nó không di chuyển; các khoảng thì có.", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "Đường cong chuẩn tắc: phân phối của z = (x̄ − μ)/(σ/√n), khi biết σ.", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z* (95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "Phân phối t với số bậc tự do hiện tại: có tâm tại 0, đối xứng, đuôi dày hơn phân phối chuẩn. Khi df tăng, nó tiến gần đến phân phối chuẩn.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "5% ngoài cùng: phía ngoài ±t*. Với ít bậc tự do, t* nằm rất xa; khi df tăng, nó tiến gần đến z* = 1.96.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t* (95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `Mẫu A: ${M.COND.A.length} giá trị, gần đối xứng, không có giá trị ngoại lai. Mẫu nhỏ, nhưng các quy trình t vẫn an toàn.`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `Mẫu B: chỉ có ${M.COND.B.length} giá trị, lệch phải mạnh, với một giá trị ngoại lai (màu đỏ) vượt quá Q₃ + 1.5·IQR. Điều kiện chuẩn/mẫu lớn không thỏa: đừng dùng t.`,
    facts: () => [["Q₁, Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["hàng rào trên", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `Mẫu C: cũng lệch phải, nhưng n = ${M.COND.C.length} ≥ 30, nên phân phối mẫu của x̄ gần chuẩn (định lí giới hạn trung tâm).`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `${F.n} cốc từ máy, chọn ngẫu nhiên: thể tích tính bằng mL.`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "Trung bình mẫu x̄: ước lượng điểm của μ, và là tâm của khoảng tin cậy.", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `Khoảng tin cậy 95%: x̄ ± t*·SE. Thanh màu sẫm dài một SE về mỗi phía; thanh màu đỏ dài t* = ${O.ts.toFixed(3)} SE về mỗi phía.`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `Trung bình được công bố, ${F.mu0} mL. Giá trị này nằm ngoài khoảng tin cậy 95%, nên không phải là giá trị hợp lí của μ.`, facts: () => [['μ₀', `${F.mu0} mL`], ["KTC 95%", `${f(O.lo)} to ${f(O.hi)}`], ["KTC 99%", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `Phân phối t với df = ${O.df}: t = (x̄ − ${F.mu0})/SE sẽ thay đổi thế nào giữa các mẫu nếu μ thật sự bằng ${F.mu0}.`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "Vị trí giá trị t của mẫu này, và giá trị p: diện tích phần nằm ngoài nó ở cả hai đuôi, vì Hₐ là hai phía.", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "Mỗi thanh là một học sinh: trước (xám) và sau (đen). Các học sinh khác nhau rất nhiều; mỗi em chỉ thay đổi một chút.", facts: () => [['students', `${PD.n}`], ["SD trước", f(W.B.s)], ["SD sau", f(W.A.s)]] },
  diffs: { text: "Cũng các thanh đó, mỗi thanh được dịch để bắt đầu từ 0: độ dài của nó là hiệu của học sinh ấy, sau − trước. Các hiệu này là một mẫu được phân tích.", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "Khoảng tin cậy 95% theo mẫu cặp cho hiệu trung bình μ_d. Số 0 nằm rất xa bên ngoài.", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "Cách phân tích sai: cùng dữ liệu đó nhưng xem như hai mẫu độc lập. Sai số chuẩn của nó mang toàn bộ độ phân tán giữa các học sinh, nên khoảng tin cậy rộng và chứa số 0.", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `Tuổi thọ của ${A.n} pin nhãn hiệu A, và trung bình của chúng (thanh màu xanh).`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `Tuổi thọ của ${B.n} pin nhãn hiệu B, và trung bình của chúng (thanh màu xanh).`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "Khoảng tin cậy t hai mẫu 95% cho μ_A − μ_B: hiệu hai trung bình mẫu ± t*·SE.", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `Hai nhận định đối chiếu với khoảng tin cậy: 0 (không có khác biệt) nằm ngoài khoảng, nên không hợp lí; ${M.TWO.claim} giờ nằm trong khoảng, nên hợp lí nhưng chưa được khẳng định.`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `Phân phối t với df = ${TT.df.toFixed(1)}, từ công thức hai mẫu.`, facts: () => [['df', TT.df.toFixed(1)], ["df bảo thủ", `${TT.dfc}`]] },
  pval2: { text: "Vị trí giá trị t hai mẫu, và giá trị p: diện tích phía trên nó, vì Hₐ là μ_A − μ_B > 0.", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["với df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "Các câu hỏi giúp chọn quy trình: loại dữ liệu nào (và do đó tham số nào), rồi dữ liệu được tạo ra như thế nào.", facts: () => [['quantitative', "trung bình, t"], ['categorical', "tỉ lệ, z"]] },
  path: { text: "Đường đi của ví dụ này qua các câu hỏi, kết thúc ở quy trình của nó.", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
