// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "Chương 5", title: "Phân phối mẫu", sub: "một thống kê biến thiên như thế nào",
    body: `
      <p class="lede">Một thống kê tính từ một mẫu ngẫu nhiên thay đổi từ mẫu này sang mẫu khác. <b>Phân phối mẫu</b> của nó cho biết thay đổi bao nhiêu và theo quy luật nào.</p>
      <p>Bảng trên cùng là một tổng thể: số cuốn sách mà mỗi học sinh của một trường lớn đã đọc trong mùa hè năm ngoái. Nó lệch phải, với trung bình μ = ${M.MU.toFixed(2)} cuốn và độ lệch chuẩn σ = ${M.SIGMA.toFixed(2)} cuốn.</p>
      <p>Mỗi lần chọn ngẫu nhiên mười học sinh (màu đỏ). Trung bình của chúng, ${xbar}, là điểm mà hình nón giữ cân bằng cho chúng, và nó rơi xuống biểu đồ chấm bên dưới. Sau ${D.k} mẫu, các trung bình có tâm là ${M.DRAW_SUM.mean.toFixed(2)}, gần μ, và độ lệch chuẩn chỉ là ${M.DRAW_SUM.sd.toFixed(2)}. Phân bố của chúng đối xứng hơn nhiều so với tổng thể.</p>
      <p>Chương này nói về phân bố đó: vì sao các mẫu khác nhau, mô hình chuẩn cho biết điều gì về chúng, và tâm, độ phân tán, hình dạng của phân phối mẫu của ${phat} và ${xbar}, riêng lẻ và dưới dạng hiệu. Đây là nền tảng cho mọi khoảng tin cậy và kiểm định ở các đơn vị kiến thức sau.</p>`,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "Hết mẫu này đến mẫu khác",
  },
  {
    kicker: '5.1', title: "Vì sao mẫu của tôi không giống mẫu của bạn?", sub: "biến thiên mẫu",
    body: `
      <p class="lede">Các mẫu ngẫu nhiên khác nhau từ cùng một tổng thể cho các giá trị khác nhau của một thống kê. Đây là <b>biến thiên mẫu</b>, và nó không phải là sai sót.</p>
      <p>${M.FIRST} mẫu đầu tiên gồm ${D.n} học sinh từ phần mở đầu, và các trung bình của chúng:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>mẫu</th><th>số sách đã đọc</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Không mẫu nào khớp đúng với trung bình tổng thể, μ = ${M.MU.toFixed(2)}; mỗi mẫu lệch chỉ do ngẫu nhiên. Học sinh nào được chọn là ngẫu nhiên, nên thống kê cũng ngẫu nhiên.</p>
      <p>Sự biến thiên này có quy luật. Qua nhiều mẫu, các giá trị của ${xbar} tập trung quanh μ, và mẫu càng lớn thì càng tập trung chặt hơn. Biết quy luật đó, ta có thể nói kết quả mẫu có thể lệch khỏi giá trị thật bao xa, và do đó một kết quả có đáng ngạc nhiên hay không.</p>
      <p>Chọn ngẫu nhiên làm cho quy luật này dự đoán được. Một mẫu thuận tiện, như các học sinh trong một lớp, có thể lần nào cũng lệch về cùng một phía, và không công thức nào cho biết lệch bao nhiêu.</p>`,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "Mỗi lần mười học sinh",
  },
  {
    kicker: '5.1', title: "Có phải chỉ do ngẫu nhiên?", sub: "ước lượng xác suất bằng mô phỏng",
    body: `
      <p class="lede">Một <b>mô phỏng</b> bắt chước một quá trình ngẫu nhiên nhiều lần. Tỉ lệ số lần lặp mà một sự kiện xảy ra ước lượng xác suất của nó.</p>
      <p>Hội đồng thị trấn khẳng định rằng một nửa cử tri, <i>p</i> = ${S.p}, ủng hộ một công viên mới. Trong một mẫu ngẫu nhiên gồm ${S.n} cử tri, có ${S.obs} người trả lời có: ${phat} = ${M.SIM_OBS.toFixed(3)}. Nếu khẳng định đúng, kết quả này có cao hơn mức mà ngẫu nhiên dễ tạo ra không?</p>
      <p><b>Mô hình.</b> Mỗi cử tri trả lời có với xác suất ${S.p} (tung đồng xu, hoặc chọn một chữ số ngẫu nhiên: 0–4 là có, 5–9 là không). Một lần thử gồm ${S.n} cử tri; ghi lại ${phat}. Lặp lại ${S.k} lần. Hình sẽ chạy mô phỏng: bóng đỏ là có.</p>
      <p><b>Kết quả.</b> ${M.SIM_TAIL} trong ${S.k} mẫu mô phỏng cho ${phat} ≥ ${M.SIM_OBS.toFixed(3)}, nên xác suất ước lượng là ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}. (Giá trị nhị thức chính xác là ${M.SIM_EXACT.toFixed(3)}.)</p>
      <p><b>Kết luận.</b> Nếu một nửa cử tri ủng hộ công viên, kết quả cao ít nhất như thế chỉ xảy ra khoảng ${Math.round(100 * M.SIM_EST)}% số lần. Điều đó hiếm gặp, nên mẫu cho một số bằng chứng rằng hơn một nửa ủng hộ. Nó không chứng minh khẳng định sai: những kết quả khó xảy ra vẫn có thể xảy ra.</p>
      <p>Một lần chạy thứ hai của ${S.k} sẽ cho số đếm hơi khác. Lặp lại nhiều lần hơn cho ước lượng xác suất tốt hơn.</p>`,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "Nếu khẳng định đó đúng",
  },
  {
    kicker: '5.2', title: "Phân phối chuẩn, nhìn lại", sub: "diện tích và các giá trị cắt",
    body: `
      <p class="lede">Với phân phối chuẩn, xác suất là diện tích dưới đường cong. Hãy chuẩn hóa, rồi tìm diện tích.</p>
      <p>Khối lượng táo từ một vườn cây xấp xỉ chuẩn, với μ = ${A.mu} g và σ = ${A.sigma} g. <b>Điểm z</b> cho biết một giá trị cách trung bình bao nhiêu độ lệch chuẩn:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>Một diện tích.</b> Tỉ lệ táo nặng từ ${A.a} g đến ${A.b} g là bao nhiêu?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>Khoảng ${pct(M.P_AB)} số táo (màu đỏ). Trên ${A.b} g có ${M.P_OVER_B.toFixed(3)} số táo.</p>
      <p><b>Một ngưỡng.</b> Quả táo phải nặng bao nhiêu để thuộc 10% nặng nhất? Giá trị z có diện tích 0.90 phía dưới là ${f(M.Z_TOP)}, nên <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g (màu xanh).</p>
      <p>Trong bài thi, hãy trình bày lời giải: nêu tên phân phối và các tham số của nó, cận và diện tích cần tìm, hoặc vẽ phác có ghi nhãn. Chỉ ghi cú pháp máy tính, như normalcdf(…), thì không được điểm.</p>`,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "Xác suất là diện tích",
  },
  {
    kicker: '5.2', title: "Tham số và thống kê", sub: "một số cố định và một số ngẫu nhiên",
    body: `
      <p class="lede"><b>Tham số</b> mô tả một tổng thể; <b>thống kê</b> mô tả một mẫu. Thống kê được dùng để ước lượng tham số.</p>
      <table class="data">
        <tr><th></th><th>tham số</th><th>thống kê</th></tr>
        <tr><td>trung bình</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>độ lệch chuẩn</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>tỉ lệ</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>Khối lượng trung bình của tất cả táo trong vườn, μ = ${A.mu} g (màu xanh), là một tham số: một số cố định, thường không biết. Một mẫu ngẫu nhiên gồm ${M.APS.n} quả táo cho ${xbar} = ${M.APS_M[0].toFixed(1)} g và <i>s</i> = ${M.APS_S[0].toFixed(1)} g: đó là các thống kê. Mẫu tiếp theo cho ${xbar} = ${M.APS_M[1].toFixed(1)} g.</p>
      <p>Vì mẫu là ngẫu nhiên, một thống kê là một biến ngẫu nhiên. Phân phối xác suất của nó, tức các giá trị nó nhận trên mọi mẫu có thể có cùng cỡ, là <b>phân phối mẫu</b> của nó.</p>
      <p>Để phân biệt: hãy hỏi con số đó đến từ toàn bộ tổng thể (tham số) hay từ dữ liệu đang có (thống kê). Tham số dùng chữ cái Hy Lạp, hoặc <i>p</i>; thống kê dùng chữ cái Latinh, hoặc có dấu mũ.</p>`,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ đứng yên, x̄ thay đổi",
  },
  {
    kicker: '5.3', title: "Định lí giới hạn trung tâm", sub: "các giá trị trung bình tiến về phân phối chuẩn",
    body: `
      <p class="lede"><b>Định lí giới hạn trung tâm</b> (CLT): khi <i>n</i> đủ lớn, phân phối mẫu của ${xbar} xấp xỉ chuẩn, bất kể hình dạng của tổng thể.</p>
      <p>Hình lấy ${M.CLT.k} mẫu ngẫu nhiên cho mỗi cỡ từ tổng thể lệch ở phần mở đầu và vẽ các trung bình của chúng:</p>
      <table class="data">
        <tr><th><i>n</i></th><th>trung bình của các ${xbar}</th><th>độ lệch chuẩn của các ${xbar}</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Ba điều đồng thời đúng. Tâm vẫn ở μ = ${M.MU.toFixed(2)}. Độ phân tán giảm như σ/√<i>n</i>. Và hình dạng thay đổi: với <i>n</i> = ${firstSum.n} các trung bình vẫn lệch phải, với <i>n</i> = ${lastSum.n} đường cong chuẩn màu đỏ khớp với chúng rất sát.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>Thế nào là đủ lớn phụ thuộc vào tổng thể: càng lệch thì <i>n</i> càng phải lớn. Quy tắc kinh nghiệm của AP là <i>n</i> ≥ 30.</p>
      <p>Một lỗi thường gặp: CLT nói về phân phối của ${xbar}, không phải của dữ liệu. Một mẫu lớn từ tổng thể lệch trông cũng lệch; chính các trung bình của nhiều mẫu như vậy mới chồng lên nhau thành hình chuẩn.</p>`,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "Từ lệch đến chuẩn",
  },
  {
    kicker: '5.4', title: "Ước lượng điểm chệch và không chệch", sub: "độ chính xác của điểm nhắm và độ tập trung",
    body: `
      <p class="lede">Một thống kê dùng để ước lượng một tham số là <b>ước lượng điểm</b>. Nó là ước lượng <b>không chệch</b> khi trung bình của phân phối mẫu bằng tham số đó.</p>
      <p>Mỗi tấm bia là một ước lượng. Tâm bia màu xanh là tham số; mỗi mũi phi tiêu là giá trị ước lượng từ một mẫu ngẫu nhiên.</p>
      <p><b>Độ chệch</b> nói về tâm. Hai ước lượng ở hàng trên có tâm trùng với tâm bia: không chệch. Hai ước lượng ở hàng dưới lệch về một phía, hết mẫu này đến mẫu khác: chệch.</p>
      <p><b>Độ biến thiên</b> nói về độ phân tán: các giá trị ước lượng tản ra bao xa giữa các mẫu. Hai ước lượng bên trái ít biến thiên, hai ước lượng bên phải biến thiên nhiều. Ước lượng tốt nhất (màu đỏ) có độ chệch thấp và độ biến thiên thấp.</p>
      <p>${xbar} là ước lượng không chệch của μ và ${phat} là ước lượng không chệch của <i>p</i>: trong 5.3, ${xbar} có tâm tại μ ở mọi <i>n</i>. Giá trị lớn nhất của mẫu là ước lượng chệch của giá trị lớn nhất của tổng thể: nó không bao giờ lớn hơn, và thường nhỏ hơn.</p>
      <p><b>Mẫu lớn hơn làm giảm độ biến thiên, không làm giảm độ chệch.</b> Từ 5.3, độ lệch chuẩn của ${xbar} giảm từ ${M.N_SMALL.sd.toFixed(2)} khi <i>n</i> = ${M.N_SMALL.n} xuống ${M.N_LARGE.sd.toFixed(2)} khi <i>n</i> = ${M.N_LARGE.n}. Nhưng một phương pháp chệch, như khảo sát tự nguyện trả lời, vẫn chệch dù có bao nhiêu người trả lời: nó chỉ trượt chính xác hơn mà thôi.</p>`,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "Điểm nhắm và độ phân tán",
  },
  {
    kicker: '5.5', title: "Phân phối mẫu của p̂", sub: "tâm p, độ lệch chuẩn √(p(1 − p)/n)",
    body: `
      <p class="lede">Tỉ lệ mẫu ${phat} có phân phối mẫu với trung bình <i>p</i> và độ lệch chuẩn giảm dần khi <i>n</i> tăng.</p>
      <p>Trong một khu học chánh có ${P.N.toLocaleString('en-US')} học sinh, ${P.p * 100}% đi bộ đến trường (hạt đỏ). Hình lấy các mẫu ngẫu nhiên gồm ${P.n} học sinh và thả ${phat} của mỗi mẫu vào biểu đồ chấm.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>trung bình của ${phat}</th><th>độ lệch chuẩn của ${phat}</th></tr>
        <tr><td>${P.k} mẫu mô phỏng</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>các công thức</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>Diễn giải độ lệch chuẩn.</b> Trong các mẫu ngẫu nhiên gồm ${P.n} học sinh của khu này, tỉ lệ mẫu học sinh đi bộ thường lệch khoảng ${M.PROP_SD.toFixed(3)} so với tỉ lệ thật, ${P.p}.</p>
      <p>Vì <i>n</i> nằm dưới dấu căn, cỡ mẫu tăng gấp bốn thì độ lệch chuẩn giảm một nửa: các mẫu ${4 * P.n} sẽ cho ${(M.PROP_SD / 2).toFixed(4)}.</p>`,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "Hết muỗng này đến muỗng khác",
  },
  {
    kicker: '5.5', title: "Khi p̂ xấp xỉ chuẩn", sub: "điều kiện 10% và điều kiện số lượng lớn",
    body: `
      <p class="lede">Hai điều kiện cho phép ta dùng các công thức và mô hình chuẩn cho ${phat}. Hãy kiểm tra cả hai, trong ngữ cảnh, trước khi tính toán.</p>
      <p><b>Điều kiện 10%.</b> Khi lấy mẫu không hoàn lại, các lần chọn gần như độc lập nếu <i>n</i> ≤ 10% tổng thể. Ở đây ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N}, nên có thể dùng σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)}.</p>
      <p><b>Điều kiện số đếm lớn.</b> Phân phối mẫu xấp xỉ chuẩn khi <i>np</i> ≥ 10 và <i>n</i>(1 − <i>p</i>) ≥ 10. Ở đây ${P.n}(${P.p}) = ${M.PROP_NP} và ${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}: cả hai đều không nhỏ hơn 10. Với số đếm nhỏ hơn, phân phối bị lệch, xa đầu gần hơn, 0 hoặc 1.</p>
      <p><b>Một xác suất.</b> Khả năng một mẫu ${P.n} có ít nhất ${P.cut * 100}% người đi bộ là bao nhiêu?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>Phần đuôi được tô. Trong ${P.k} mẫu mô phỏng, có ${Math.round(M.PROP_SIMTAIL * P.k)} mẫu có ${phat} ≥ ${P.cut}: ${M.PROP_SIMTAIL.toFixed(2)}, gần với mô hình.</p>
      <p>Trong các điều kiện này hãy dùng <i>p</i>, là tham số, chứ không dùng ${phat}: phân phối mẫu thuộc về tỉ lệ thật.</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "Mô hình chuẩn cho p̂",
  },
  {
    kicker: '5.6', title: "Hiệu của các tỉ lệ mẫu", sub: "so sánh hai nhóm theo tỉ lệ",
    body: `
      <p class="lede">Với hai mẫu ngẫu nhiên độc lập, hiệu ${phat}<sub>1</sub> − ${phat}<sub>2</sub> có phân phối mẫu riêng, với tâm tại <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>.</p>
      <p>Khu 1 là khu ở mục 5.5: ${P.p * 100}% đi bộ; các mẫu cỡ ${PD.n1}. Ở khu 2, ${PD.p2 * 100}% đi bộ; các mẫu cỡ ${PD.n2}. Mỗi cặp mẫu cho một hiệu (thanh đỏ), được thả vào biểu đồ chấm.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>Các phương sai cộng lại, ngay cả với một hiệu: hai nguồn ngẫu nhiên độc lập làm hiệu biến thiên nhiều hơn mỗi nguồn riêng lẻ. Độ lệch chuẩn không cộng; phương sai mới cộng.</p>
      <p><b>Điều kiện.</b> Các mẫu ngẫu nhiên độc lập; mỗi mẫu chiếm dưới 10% tổng thể của nó; và cả bốn số đếm đều không nhỏ hơn 10: ${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}. Khi đó phân phối mẫu xấp xỉ chuẩn.</p>
      <p><b>Một xác suất.</b> Mẫu của khu 2 cho tỉ lệ cao hơn thường xuyên đến mức nào?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Khoảng ${Math.round(100 * M.PD_LESS0)}% số lần, dù khu 1 thật sự có nhiều người đi bộ hơn. Trong hình, ${Math.round(M.PD_SIMLESS * PD.k)} trong ${PD.k} hiệu nằm dưới 0.</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "Hai mẫu, một hiệu",
  },
  {
    kicker: '5.7', title: "Phân phối mẫu của x̄", sub: "tâm μ, độ lệch chuẩn σ/√n",
    body: `
      <p class="lede">Trung bình mẫu ${xbar} có phân phối mẫu với trung bình μ và độ lệch chuẩn σ/√<i>n</i>.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>Với những quả táo của vườn, N(${X.mu}, ${X.sigma}), khối lượng trung bình của một mẫu ngẫu nhiên ${X.n} quả có độ lệch chuẩn ${M.XB_SE} g: đường cong đỏ, hẹp bằng một phần ba của tổng thể.</p>
      <p><b>Dạng phân phối.</b> Nếu tổng thể chuẩn thì ${xbar} chuẩn với mọi <i>n</i>. Nếu không, định lí giới hạn trung tâm làm cho ${xbar} xấp xỉ chuẩn khi <i>n</i> ≥ 30. Với mẫu nhỏ từ tổng thể lệch hoặc chưa biết, cả hai đều không đúng, và không thể tính theo phân phối chuẩn. Công thức độ lệch chuẩn cũng cần điều kiện 10%.</p>
      <p><b>Một xác suất.</b> Một quả táo nặng hơn ${X.cut} g có <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}. Trung bình của ${X.n} quả vượt ${X.cut} g có <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>Một quả táo nặng là chuyện thường; một mức trung bình nặng của ${X.n} quả thì không, vì trong mẫu các quả nhẹ và nặng bù trừ cho nhau. Lỗi phổ biến nhất là chia cho σ khi câu hỏi nói về ${xbar}.</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "Hẹp lại theo √n",
  },
  {
    kicker: '5.8', title: "Hiệu của các trung bình mẫu", sub: "so sánh hai nhóm theo trung bình",
    body: `
      <p class="lede">Với các mẫu ngẫu nhiên độc lập từ hai tổng thể, ${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> có trung bình μ<sub>1</sub> − μ<sub>2</sub>, và phương sai của nó bằng tổng hai phương sai.</p>
      <p>Táo giống A nặng N(${MD.A.mu}, ${MD.A.sigma}) gam và giống B nặng N(${MD.B.mu}, ${MD.B.sigma}). Lấy ngẫu nhiên ${MD.A.n} quả A và ${MD.B.n} quả B rồi so sánh trung bình của chúng (thanh đỏ trên bảng phía trên).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>Dạng phân phối.</b> Cả hai tổng thể đều chuẩn, nên hiệu cũng chuẩn. Nếu không, mỗi mẫu cần <i>n</i> ≥ 30 để dùng định lí giới hạn trung tâm. Mỗi mẫu cũng phải chiếm dưới 10% tổng thể của nó, và các mẫu độc lập với nhau.</p>
      <p><b>Một xác suất.</b> Mẫu B có khối lượng trung bình nặng hơn với khả năng bao nhiêu?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Hiếm: với các cỡ mẫu này, giống nặng hơn hầu như luôn cho trung bình nặng hơn. Mẫu nhỏ hơn sẽ làm đường cong đỏ rộng hơn và vùng tô lớn hơn.</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "Hai trung bình, một hiệu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `Mọi học sinh trong trường, theo số quyển sách đã đọc trong mùa hè vừa rồi. Phần lớn đọc ít; một số ít đọc nhiều: lệch phải. Trung bình μ (màu xanh) bị đuôi dài kéo về bên phải đỉnh.`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["chưa đọc giá trị nào", `${M.POP.pct[0]}%`]] },
  tray: { text: `${D.n} học sinh được chọn ngẫu nhiên, mỗi quả bóng đặt tại số quyển sách học sinh đó đã đọc. Hình nón là trung bình mẫu x̄: điểm mà mẫu sẽ cân bằng.`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `đã lấy hết ${D.k}`]]; } },
  xbars: { text: `Mỗi chấm là một mẫu: trung bình của nó. Các chấm có tâm tại μ (màu xanh) và phân tán ít hơn nhiều so với tổng thể: đây là phân phối mẫu của x̄, được xây dựng từng mẫu một.`,
    facts: s => { const { i } = drawNow(s); return [["các trung bình đến nay", `${i}`], ["trung bình của chúng", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["độ lệch chuẩn của chúng", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `Một mẫu mô phỏng gồm ${S.n} cử tri, tạo ra với giả thuyết được đặt sẵn: mỗi người trả lời có (màu đỏ) với xác suất ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `p̂ của mỗi mẫu mô phỏng. Đây là những gì ngẫu nhiên tạo ra khi p = ${S.p}: các chấm có tâm gần ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["số lần thử đến nay", `${i}`], ["trung bình p̂", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `Các mẫu mô phỏng cực đoan ít nhất bằng mẫu thật (p̂ ≥ ${M.SIM_OBS.toFixed(3)}). Tỉ lệ của chúng ước lượng xác suất có kết quả như vậy nếu giả thuyết là đúng.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["bằng hoặc vượt quá", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["chính xác (nhị thức)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `Khối lượng của một quả táo chọn ngẫu nhiên: xấp xỉ chuẩn. Tổng diện tích dưới đường cong bằng 1.`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `Những quả táo nặng từ ${A.a} g đến ${A.b} g. Tỉ lệ của chúng là diện tích này: chuẩn hóa cả hai đầu mút rồi tìm diện tích ở giữa.`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `10% quả táo nặng nhất nằm ngoài vạch này. Làm ngược lại: diện tích 0.90 phía dưới cho z, rồi x = μ + zσ.`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `${M.APS.n} quả táo được chọn ngẫu nhiên, mỗi quả bóng đặt tại khối lượng của nó. Cứ vài giây lại có một mẫu mới.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["khối lượng (g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `Trung bình mẫu: một thống kê. Nó thay đổi theo từng mẫu và ước lượng μ.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `Trung bình tổng thể: một tham số. Là một số cố định, như nhau dù lấy mẫu nào.`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `Tổng thể ở phần mở đầu: lệch phải. Mọi histogram bên dưới đều được xây dựng từ các mẫu của nó.`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `${M.CLT.k} mẫu ngẫu nhiên cỡ ${c.n}, các trung bình của chúng thành một histogram, cùng đường cong chuẩn có trung bình μ và độ lệch chuẩn σ/√${c.n}. ${j === 0 ? "Vẫn còn lệch: n quá nhỏ." : j === 1 ? "Đã gần đối xứng." : "Đường cong chuẩn khớp: định lí giới hạn trung tâm đang phát huy tác dụng."}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["số mẫu cho đến nay", `${L}`], ["trung bình của x̄", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["độ lệch chuẩn của x̄", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "Các mũi phi tiêu có tâm lệch khỏi tham số: mọi mẫu đều sai theo cùng một hướng." : "Các mũi phi tiêu tập trung quanh tham số."} ${t.sd > 0.4 ? "Chúng phân tán rộng: bất kì ước lượng nào cũng có thể lệch xa." : "Chúng tụ lại rất sát nhau."}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `Tổng thể, như một lọ hạt: màu đỏ là học sinh đi bộ đến trường. Chiếc lọ đại diện cho tất cả ${P.N.toLocaleString('en-US')} học sinh.`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `Một mẫu ngẫu nhiên gồm ${P.n} học sinh. Tỉ lệ hạt đỏ của nó là p̂.`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `p̂ của mọi mẫu cho đến nay: có tâm tại p (màu xanh), với độ lệch chuẩn gần √(p(1 − p)/n).`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["số mẫu cho đến nay", `${i}`], ["trung bình p̂", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["Độ lệch chuẩn của p̂", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `Mô hình chuẩn N(p, √(p(1 − p)/n)), được biện minh bởi điều kiện số đếm lớn. Phần đuôi được tô là P(p̂ ≥ ${P.cut}).`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `Hai khu, được lấy mẫu độc lập. Tỉ lệ thật của chúng chênh nhau ${f(M.PD_MU)}.`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `Một cặp mẫu: p̂₁ (màu mực) và p̂₂ (màu xanh) trên cùng một thang. Thanh đỏ giữa chúng là p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `Hiệu từ mọi cặp mẫu cho đến nay: phân phối mẫu của p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["số cặp đến nay", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["độ lệch chuẩn theo công thức", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `Mô hình chuẩn cho p̂₁ − p̂₂. Vùng được tô, bên trái 0, là khả năng mẫu của khu 2 cho giá trị cao hơn.`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `Khối lượng của một quả táo. Phần tô màu: những quả táo nặng hơn ${X.cut} g.`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `Khối lượng trung bình của ${X.n} quả táo: cùng tâm, độ phân tán chỉ bằng một phần ba. Phần tô màu: các mẫu có trung bình lớn hơn ${X.cut} g.`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `Một mẫu ngẫu nhiên gồm ${X.n} quả táo (màu mực) và trung bình của nó (màu đỏ). Các giá trị phân tán như tổng thể; trung bình hầu như không thay đổi.`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["nhẹ nhất, nặng nhất", `${Math.min(...X.samples[i]).toFixed(1)}, ${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `Trung bình của các mẫu gồm ${MD.A.n} quả táo giống A.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ của mẫu A này", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `Trung bình của các mẫu gồm ${MD.B.n} quả táo giống B.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ của mẫu B này", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>: phân phối chuẩn, vì cả hai tổng thể đều chuẩn. Các chấm là hiệu đã thu được cho đến nay; phần tô màu là P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0).`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["hiệu này", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};
