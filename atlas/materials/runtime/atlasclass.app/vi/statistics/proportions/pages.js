// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), f4 = x => x.toFixed(4), pc = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const big = n => n.toLocaleString('en-US');
const ph = "<i>p̂</i>", p0 = "<i>p</i><sub>0</sub>", H0 = "H<sub>0</sub>", Ha = "H<sub>a</sub>";
const S = M.SIM, W = M.WHY, Bk = M.BIKE, T = M.TEST, Z = M.SIZE, P = M.POWER, D = M.DIFF, F = M.FLU;
const BI = M.BIG_CI, SM = M.SMALL_CI;
const zs = f3(M.ZS), zs90 = f3(M.zStar(0.90)), zs99 = f3(M.zStar(0.99));
const ci = (lo, hi) => `(${f3(lo)}, ${f3(hi)})`;
const NBIG = Bk.n * M.WIDTH.big, ME4 = M.meAt(0.95, NBIG);
const PW = P.ns.map(n => M.powerOf(n)), PW10 = M.powerOf(P.n0, P.alpha2), PWN = M.powerOf(P.n0);
const zLow = M.zCrit(T.alphaLow), zA = M.zCrit(T.alpha);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Suy luận về tỉ lệ", sub: "khoảng tin cậy và kiểm định cho p",
    body: `
      <p class="lede">Một tỉ lệ mẫu ước lượng tỉ lệ tổng thể. Suy luận cho biết có thể tin vào nó đến mức nào.</p>
      <p>Trong hình, ${S.reps} mẫu ngẫu nhiên gồm ${S.n} người lớn được lấy từ một thành phố, nơi tỉ lệ <i>p</i> = ${f2(S.p)} ủng hộ một làn đường dành cho xe đạp mới. Hình biết <i>p</i>; một cuộc khảo sát thực tế thì không bao giờ biết.</p>
      <p>Mỗi mẫu cho ra ${ph} riêng (một chấm) và một <b>khoảng tin cậy</b> 95% quanh nó (một thanh). Đường thẳng đứng là <i>p</i>. ${S.reps - M.MISSES} trong ${S.reps} khoảng chứa nó; ${M.MISSES}, màu đỏ, thì không.</p>
      <p>Chương này xây dựng các khoảng đó và nói rõ “tin cậy 95%” có nghĩa và không có nghĩa là gì. Sau đó đảo ngược câu hỏi: một <b>kiểm định ý nghĩa</b> hỏi liệu mẫu có gây ngạc nhiên không nếu một giá trị <i>p</i> được nêu là đúng, và quyết định đó có thể mắc những sai lầm nào. Cuối cùng là hai công cụ tương tự cho hiệu của hai tỉ lệ.</p>`,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Năm mươi mẫu, năm mươi khoảng tin cậy",
  },
  {
    kicker: '6.1', title: "Vì sao lại là phân bố chuẩn?", sub: "phân bố mẫu của p̂",
    body: `
      <p class="lede">Tỉ lệ mẫu thay đổi từ mẫu này sang mẫu khác. Khi mẫu đủ lớn, phân phối của chúng xấp xỉ chuẩn, nên một mô hình chuẩn cho biết kết quả nào là bất thường.</p>
      <p>Trong hình, các mẫu ngẫu nhiên được lấy từ một tổng thể có <i>p</i> = ${W.p}, và ${ph} của mỗi mẫu rơi vào một biểu đồ tần suất: mẫu cỡ ${W.ns[0]} ở bên trái, cỡ ${W.ns[1]} ở bên phải. Đường cong đỏ là mô hình chuẩn.</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} có tâm tại <i>p</i>: nó là ước lượng <b>không chệch</b>. Độ phân tán của nó giảm khi <i>n</i> tăng: σ là ${f3(M.whySd[0])} với <i>n</i> = ${W.ns[0]} và ${f3(M.whySd[1])} với <i>n</i> = ${W.ns[1]}. Mẫu lớn gấp ${W.ns[1] / W.ns[0]} lần thì độ phân tán giảm √${W.ns[1] / W.ns[0]} lần.</p>
      <p><b>Điều kiện số lượng lớn.</b> Dạng phân phối xấp xỉ chuẩn khi <i>np</i> ≥ 10 và <i>n</i>(1 − <i>p</i>) ≥ 10. Với <i>n</i> = ${W.ns[0]}, <i>np</i> = ${M.whyCounts[0][0].toFixed(0)}: biểu đồ lệch phải và dồn sát 0, và đường cong chuẩn có ${pc(M.whyBelow0[0])} diện tích nằm dưới 0, nơi ${ph} không thể đạt tới. Với <i>n</i> = ${W.ns[1]}, <i>np</i> = ${M.whyCounts[1][0].toFixed(0)} và <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}: đường cong khớp tốt.</p>
      <p><b>Điều kiện 10%.</b> Công thức của σ giả định các quan sát độc lập. Khi lấy mẫu không hoàn lại, điều đó đủ gần đúng nếu cỡ mẫu không quá 10% tổng thể.</p>
      <p><b>Ví dụ.</b> Với <i>n</i> = ${W.ns[1]}, khả năng ${ph} ≥ ${M.FAR.at} là bao nhiêu? <i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)}, và P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}. Một mẫu cao hơn ${W.p} đến mức đó sẽ rất bất thường nếu chỉ do ngẫu nhiên.</p>
    `,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "Mẫu cỡ 20, mẫu cỡ 200",
  },
  {
    kicker: '6.2', title: "Xây dựng khoảng tin cậy", sub: "thống kê ± (giá trị tới hạn)(sai số chuẩn)",
    body: `      <p class="lede"><b>Khoảng tin cậy</b> cho một dải giá trị hợp lí của <i>p</i>: giá trị ${ph} của mẫu, cộng và trừ một <b>sai số biên</b>.</p>
      <p>Một mẫu ngẫu nhiên gồm ${Bk.n} người lớn trong một thành phố: ${Bk.x} người ủng hộ làn đường dành cho xe đạp mới, vậy ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}. Khoảng tin cậy <i>z</i> một mẫu cho <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p><i>z</i>* = ${zs} với độ tin cậy 95%: 95% phần giữa của phân phối chuẩn tắc nằm giữa −${zs} và ${zs}. <b>Sai số chuẩn</b> dùng ${ph} thay cho <i>p</i> chưa biết. Sai số biên là <i>z</i>* × SE = ${f3(M.bikeME)}.</p>
      <table class="data">
        <tr><th>điều kiện</th><th>kiểm tra</th></tr>
        <tr><td>Ngẫu nhiên</td><td>một mẫu ngẫu nhiên người lớn</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 10% của ${big(Bk.N)} người lớn trong thành phố</td></tr>
        <tr><td>Số đếm đủ lớn</td><td><i>n</i>${ph} = ${Bk.x} và <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x}, cả hai đều ≥ 10</td></tr>
      </table>
      <p><b>Vì sao cách này hiệu quả.</b> Trong 95% số mẫu, ${ph} nằm trong khoảng ${f2(M.ZS)}σ quanh <i>p</i> (dải màu xanh). Mỗi khi điều đó xảy ra, khoảng tin cậy trải ra ${f2(M.ZS)} SE về hai phía của ${ph} sẽ phủ lên <i>p</i>. Trong hình, mẫu ${M.SAMPLES.findIndex(s => !s.hit) + 1} nằm ngoài dải, và khoảng của nó bị trượt.</p>
      <p>Trong kì thi, hãy nêu tên quy trình, kiểm tra các điều kiện, thực hiện phép tính và phát biểu khoảng tin cậy theo ngữ cảnh.</p>`,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "Một mẫu, một khoảng tin cậy",
  },
  {
    kicker: '6.2', title: "Sai số biên và cỡ mẫu", sub: "chọn n trước khi lấy mẫu",
    body: `
      <p class="lede">Sai số biên giảm khi <i>n</i> tăng, nhưng chậm: như 1/√<i>n</i>. Để lập kế hoạch khảo sát, hãy chọn sai số biên trước, rồi giải tìm <i>n</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* là một giá trị ước đoán của <i>p</i>. Nếu không có, dùng <i>p</i>* = 0.5: khi đó <i>p</i>*(1 − <i>p</i>*) = 0.25, là giá trị lớn nhất của nó, nên <i>n</i> tìm được đủ dùng dù <i>p</i> hóa ra bằng bao nhiêu.</p>
      <p><b>Ví dụ.</b> Sai số biên tối đa ${Z.ME} ở mức tin cậy 95%:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>nên <i>n</i> = ${M.N_NEED}. Luôn làm tròn <b>lên</b>: ${M.N_NEED - 1} sẽ cho sai số biên lớn hơn ${Z.ME} một chút. Với ước lượng từ một nghiên cứu thử <i>p</i>* = ${Z.pilot}, ${M.N_PILOT} là đủ (đường cong xanh).</p>
      <p>Giảm một nửa sai số biên cần mẫu lớn gấp bốn lần: <i>n</i> nằm dưới dấu căn bậc hai.</p>
      <p>Sai số biên chỉ tính đến biến thiên ngẫu nhiên của việc lấy mẫu ngẫu nhiên. Nó không nói gì về chệch do bỏ sót, không phản hồi hay câu hỏi mang tính dẫn dắt.</p>
    `,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "Cần lấy bao nhiêu mẫu",
  },
  {
    kicker: '6.3', title: "Diễn giải khoảng tin cậy", sub: "“tin cậy 95%” có nghĩa và không có nghĩa là gì",
    body: `
      <p class="lede">Khoảng tin cậy là một phát biểu về <i>p</i>. Mức tin cậy là một phát biểu về phương pháp tạo ra khoảng đó.</p>
      <p><b>Khoảng tin cậy.</b> “Chúng ta tin tưởng 95% rằng khoảng từ ${f3(M.BIKE_CI[0])} đến ${f3(M.BIKE_CI[1])} chứa tỉ lệ thật của tất cả người trưởng thành trong thành phố ủng hộ làn đường dành cho xe đạp.” Hãy nêu rõ tham số, trong ngữ cảnh.</p>
      <p><b>Mức tin cậy.</b> “Nếu ta lấy nhiều mẫu ngẫu nhiên cỡ ${Bk.n} và từ mỗi mẫu xây dựng một khoảng tin cậy 95%, thì khoảng 95% các khoảng đó sẽ chứa tỉ lệ thật.” Trong hình, có ${S.reps - M.MISSES} trong số ${S.reps} khoảng chứa tỉ lệ thật; ${M.MISSES} khoảng màu đỏ không chứa, và không có dấu hiệu nào báo trước cho ta.</p>
      <p><b>Không phải:</b> “có xác suất 95% để <i>p</i> nằm giữa ${f3(M.BIKE_CI[0])} và ${f3(M.BIKE_CI[1])}.” <i>p</i> là một giá trị cố định; khoảng này hoặc chứa nó, hoặc không. Cũng không phải nói về 95% người trưởng thành, hay 95% các tỉ lệ mẫu.</p>
      <p><b>Biện luận cho một khẳng định.</b> Mọi giá trị nằm trong khoảng đều là giá trị <b>hợp lí</b> của <i>p</i>.</p>
      <table class="data">
        <tr><th>khẳng định</th><th>từ ${ci(...M.BIKE_CI)}</th></tr>
        <tr><td>đa số ủng hộ, <i>p</i> &gt; ${Bk.claim}</td><td>thuyết phục: mọi giá trị hợp lí đều lớn hơn ${Bk.claim}</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>hợp lí: nó nằm trong khoảng</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>không hợp lí: khoảng nằm dưới giá trị đó</td></tr>
      </table>
      <p>Hợp lí không có nghĩa là đã được chứng minh: khoảng không cho thấy <i>p</i> = ${f2(Bk.guess)}, chỉ cho thấy không thể loại trừ ${f2(Bk.guess)}.</p>`,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Hầu hết các khoảng đều chứa p",
  },
  {
    kicker: '6.3', title: "Mức tin cậy và độ rộng", sub: "tin cậy cao hơn thì khoảng rộng hơn; thêm dữ liệu sẽ thu hẹp lại",
    body: `
      <p class="lede">Mức tin cậy cao hơn cần <i>z</i>* lớn hơn, nên khoảng rộng hơn. Mẫu lớn hơn làm giảm sai số chuẩn, nên khoảng hẹp lại.</p>
      <table class="data">
        <tr><th>mức</th><th><i>z</i>*</th><th>sai số biên</th><th>khoảng</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%, <i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>Tất cả đều từ cùng một ${ph} = ${f2(M.bikeP)}. Trong hình, khoảng màu đỏ quét qua các mức từ ${pc(M.WIDTH.lo)} đến ${pc(M.WIDTH.hi)}; khoảng màu xanh có cỡ mẫu gấp bốn lần và sai số biên giảm một nửa.</p>
      <p>Khoảng 99% chứa <i>p</i> thường xuyên hơn, nhưng cho biết ít hơn. Muốn vừa tin cậy cao vừa khoảng hẹp thì cần mẫu lớn hơn.</p>
      <p>Mức tin cậy được chọn trước khi có dữ liệu; nó không phải xác suất để một khoảng cụ thể là đúng. Cả mức tin cậy lẫn <i>n</i> đều không làm thay đổi tâm của khoảng: ${ph}.</p>`,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "Tin cậy hơn thì rộng hơn",
  },
  {
    kicker: '6.4', title: "Thiết lập một kiểm định", sub: "giả thuyết và điều kiện, với <i>p</i><sub>0</sub>",
    body: `
      <p class="lede"><b>Kiểm định ý nghĩa thống kê</b> hỏi xem mẫu có cho bằng chứng thuyết phục chống lại một khẳng định về <i>p</i> hay không.</p>
      <p>Một hãng điện thoại nói rằng ${pc(T.p0, 0)} số điện thoại của hãng cần sửa chữa trong vòng hai năm. Một tổ chức người tiêu dùng nghi ngờ tỉ lệ này cao hơn. Trong một mẫu ngẫu nhiên gồm ${T.n} điện thoại của hãng, có ${T.x} chiếc cần sửa chữa: ${ph} = ${f3(M.testP)}.</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>trong đó <i>p</i> là tỉ lệ của <b>tất cả</b> điện thoại của hãng cần sửa chữa trong vòng hai năm. <b>Giả thuyết không</b> ${H0} là khẳng định “không khác biệt so với ${T.p0}”; <b>giả thuyết đối</b> ${Ha} là điều tổ chức hy vọng tìm được bằng chứng ủng hộ. Các giả thuyết nói về tham số <i>p</i>, không bao giờ nói về ${ph}, và được đặt ra trước khi thấy dữ liệu.</p>
      <p>${Ha} là <b>một phía</b> (&gt; hoặc &lt;) khi câu hỏi có hướng, và là <b>hai phía</b> (≠) khi mọi sự khác biệt đều quan trọng.</p>
      <table class="data">
        <tr><th>điều kiện</th><th>kiểm tra</th></tr>
        <tr><td>Ngẫu nhiên</td><td>một mẫu ngẫu nhiên các điện thoại của hãng</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 10% tổng số điện thoại của hãng</td></tr>
        <tr><td>Số đếm lớn</td><td><i>n</i>${p0} = ${M.testCounts[0]} và <i>n</i>(1 − ${p0}) = ${M.testCounts[1]}, cả hai ≥ 10</td></tr>
      </table>
      <p>Điều kiện số đếm lớn dùng ${p0}, không dùng ${ph}: phép kiểm định tính xem điều gì sẽ xảy ra nếu ${H0} đúng. Hình vẽ ${T.sims} mẫu cỡ ${T.n} lấy từ <i>p</i> = ${T.p0}; chúng tụ lại quanh đường cong chuẩn có tâm ${T.p0} và độ lệch chuẩn ${f4(M.sd0)}.</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "Kết quả do ngẫu nhiên đơn thuần",
  },
  {
    kicker: '6.5', title: "Diễn giải giá trị p", sub: "đáng ngạc nhiên đến mức nào, nếu H<sub>0</sub> đúng",
    body: `
      <p class="lede"><b>Giá trị p</b> là xác suất, giả sử ${H0} đúng, để có một thống kê ít nhất cũng cực đoan như thống kê quan sát được, theo hướng của ${Ha}.</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>Trong hình, ${M.NULL_BEYOND} trong số ${T.sims} mẫu lấy với <i>p</i> = ${T.p0} đạt ${f3(M.testP)} trở lên: tỉ lệ ${f3(M.NULL_BEYOND / T.sims)}, gần với ${f3(M.testPV)} của mô hình chuẩn.</p>
      <p><b>Trong ngữ cảnh:</b> “Giả sử ${pc(T.p0, 0)} số điện thoại của hãng cần sửa chữa, thì có xác suất ${f3(M.testPV)} để thu được tỉ lệ mẫu từ ${f3(M.testP)} trở lên trong một mẫu ngẫu nhiên gồm ${T.n} điện thoại, chỉ do ngẫu nhiên.”</p>
      <p>Giá trị p nhỏ nghĩa là dữ liệu sẽ hiếm gặp nếu ${H0} đúng: đó là bằng chứng chống lại ${H0}. Giá trị p lớn nghĩa là dữ liệu thuộc loại mà ${H0} thường tạo ra: không có bằng chứng chống lại nó.</p>
      <p><b>Không phải:</b> xác suất để ${H0} đúng, cũng không phải xác suất để kết quả xảy ra do ngẫu nhiên. Giá trị p được tính <i>với giả sử</i> ${H0}.</p>
      <p>Với ${Ha} hai phía, hãy tính cả hai đuôi: giá trị p bằng hai lần diện tích phía ngoài |<i>z</i>|.</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "Giá trị p là một phần đuôi",
  },
  {
    kicker: '6.6', title: "Kết luận một kiểm định", sub: "so sánh giá trị p với α",
    body: `
      <p class="lede">Trước khi có dữ liệu, hãy chọn một <b>mức ý nghĩa</b> α. Nếu giá trị p nhỏ hơn α thì bác bỏ ${H0}; nếu không thì không bác bỏ ${H0}.</p>
      <p><b>Với α = ${T.alpha}:</b> ${f3(M.testPV)} &lt; ${T.alpha}, nên bác bỏ ${H0}. “Vì giá trị p là ${f3(M.testPV)} nhỏ hơn α = ${T.alpha}, ta bác bỏ ${H0}. Ta có bằng chứng thuyết phục rằng hơn ${pc(T.p0, 0)} số điện thoại của hãng cần sửa chữa trong vòng hai năm.”</p>
      <p><b>Với α = ${T.alphaLow}:</b> ${f3(M.testPV)} &gt; ${T.alphaLow}, nên không bác bỏ ${H0}. “Ta không có bằng chứng thuyết phục rằng hơn ${pc(T.p0, 0)} số điện thoại cần sửa chữa.”</p>
      <p>Không bao giờ nói “chấp nhận ${H0}”: không tìm được bằng chứng chống lại một khẳng định không chứng tỏ khẳng định đó đúng.</p>
      <p>Cùng quyết định đó có thể đưa ra bằng thống kê kiểm định: bác bỏ khi <i>z</i> vượt quá giá trị tới hạn, <i>z</i>* = ${f3(zA)} với α = ${T.alpha} một phía, ${f3(zLow)} với ${T.alphaLow}. Trong hình, α quét từ ${M.DECIDE.amin} đến ${M.DECIDE.amax}; vùng màu xanh nằm ngoài <i>z</i>*, và quyết định đổi chiều khi nó đi qua <i>z</i> = ${f2(M.testZ)}.</p>
      <p>Kết quả có giá trị p dưới α được gọi là <b>có ý nghĩa thống kê</b> ở mức đó. Có ý nghĩa thống kê không có nghĩa là lớn hay quan trọng.</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "Bác bỏ hay không",
  },
  {
    kicker: '6.7', title: "Sai lầm và lực kiểm định", sub: "Sai lầm loại I, loại II và lực kiểm định",
    body: `
      <p class="lede">Một phép kiểm định có thể sai theo hai cách. <b>Lực kiểm định</b> của nó là khả năng nhận ra đúng khi ${H0} sai.</p>
      <table class="data">
        <tr><th></th><th>${H0} đúng</th><th>${H0} sai</th></tr>
        <tr><td>bác bỏ ${H0}</td><td><b>Sai lầm loại I</b>, xác suất α</td><td>đúng: lực kiểm định</td></tr>
        <tr><td>không bác bỏ</td><td>đúng</td><td><b>Sai lầm loại II</b>, xác suất β</td></tr>
      </table>
      <p>Trong ngữ cảnh: sai lầm loại I là kết luận rằng hơn ${pc(T.p0, 0)} số điện thoại cần sửa chữa trong khi thực tế chỉ có ${pc(T.p0, 0)}; hãng bị buộc tội oan. Sai lầm loại II là bỏ sót một mức vượt thực sự; chủ điện thoại vẫn tiếp tục trả tiền sửa chữa.</p>
      <p>Giả sử sự thật là <i>p</i> = ${P.pa}. Với α = ${T.alpha}, phép kiểm định bác bỏ khi ${ph} &gt; ${f4(PWN.crit)}. Với <i>n</i> = ${P.n0}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>lực kiểm định</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>Lực kiểm định tăng</b> khi mẫu lớn hơn (các đường cong hẹp lại, như trong hình), khi α lớn hơn (với α = ${P.alpha2} và <i>n</i> = ${P.n0}, ${f3(PW10.power)}), và khi <i>p</i> thật cách xa ${p0} hơn. Giảm α làm giảm sai lầm loại I nhưng làm tăng β: hai điều này đánh đổi nhau khi <i>n</i> cố định.</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α, β và lực kiểm định",
  },
  {
    kicker: '6.8', title: "Khoảng tin cậy cho một hiệu", sub: "p̂<sub>1</sub> − p̂<sub>2</sub>, từ hai mẫu độc lập",
    body: `
      <p class="lede">Để so sánh hai tỉ lệ, hãy ước lượng hiệu của chúng: (${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE.</p>
      <p>Hai mẫu ngẫu nhiên độc lập gồm ${D.n1} thanh thiếu niên và ${D.n2} người trưởng thành: ${D.x1} thanh thiếu niên và ${D.x2} người trưởng thành nói rằng họ chủ yếu lấy tin tức từ mạng xã hội. ${ph}<sub>1</sub> = ${f2(BI.p1)}, ${ph}<sub>2</sub> = ${f2(BI.p2)}, hiệu là ${f2(BI.d)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>Phương sai được cộng lại, không phải sai số chuẩn: hiệu của hai ước lượng độc lập biến thiên nhiều hơn mỗi ước lượng riêng lẻ.</p>
      <table class="data">
        <tr><th>điều kiện</th><th>kiểm tra</th></tr>
        <tr><td>Ngẫu nhiên</td><td>hai mẫu ngẫu nhiên độc lập (hoặc hai nhóm từ một thí nghiệm ngẫu nhiên hóa)</td></tr>
        <tr><td>10%</td><td>mỗi mẫu ≤ 10% tổng thể của nó</td></tr>
        <tr><td>Số đếm lớn</td><td>${D.x1}, ${D.n1 - D.x1}, ${D.x2}, ${D.n2 - D.x2}: cả bốn đều ≥ 10</td></tr>
      </table>
      <p>Hãy nêu rõ nhóm nào là nhóm 1. Thứ tự quyết định dấu: người trưởng thành trừ thanh thiếu niên sẽ cho ${ci(-BI.hi, -BI.lo)}.</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "Hiệu, kèm sai số biên",
  },
  {
    kicker: '6.9', title: "Biện luận cho một nhận định về hiệu", sub: "0 có phải là giá trị hợp lí của p<sub>1</sub> − p<sub>2</sub> không?",
    body: `
      <p class="lede">Nếu 0 nằm ngoài khoảng, dữ liệu cho bằng chứng thuyết phục rằng hai tỉ lệ khác nhau. Nếu 0 nằm trong khoảng, thì không.</p>
      <p><b>Trong ngữ cảnh:</b> “Chúng ta tin tưởng 95% rằng khoảng từ ${f3(BI.lo)} đến ${f3(BI.hi)} chứa hiệu thật (thanh thiếu niên trừ người trưởng thành) của các tỉ lệ người chủ yếu lấy tin tức từ mạng xã hội.”</p>
      <p>Mọi giá trị đều lớn hơn 0, nên có bằng chứng thuyết phục rằng tỉ lệ thanh thiếu niên làm vậy lớn hơn tỉ lệ người trưởng thành: lớn hơn khoảng từ ${(100 * BI.lo).toFixed(1)} đến ${(100 * BI.hi).toFixed(1)} điểm phần trăm.</p>
      <p><b>Một nghiên cứu nhỏ hơn.</b> Cùng ${ph} từ ${M.SMALL.n1} thanh thiếu niên và ${M.SMALL.n2} người trưởng thành cho ${ci(SM.lo, SM.hi)} (màu xanh). 0 nằm trong khoảng: hiệu bằng 0 là hợp lí, nên các dữ liệu này không cho bằng chứng thuyết phục về sự khác biệt.</p>
      <p>Điều đó không phải là bằng chứng cho thấy <i>không</i> có khác biệt: khoảng này còn cho phép hiệu lớn đến ${f2(SM.hi)}. Mẫu lớn hơn sẽ làm khoảng hẹp lại.</p>
      <p>Một khoảng hoàn toàn âm sẽ là bằng chứng cho <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub>. Một khoảng chứa 0 cho cùng kết luận với kiểm định hai phía ở mức α = 1 − <i>C</i> không bác bỏ được giả thuyết.</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "0 có nằm trong khoảng không?",
  },
  {
    kicker: '6.10', title: "Thiết lập kiểm định hai mẫu", sub: "H<sub>0</sub>: không có khác biệt, và tỉ lệ gộp",
    body: `
      <p class="lede">Kiểm định <i>z</i> hai mẫu cho biết hiệu của hai tỉ lệ mẫu có lớn hơn mức mà ngẫu nhiên có thể tạo ra hay không.</p>
      <p>Trong một thí nghiệm, ${F.n1 + F.n2} tình nguyện viên được phân ngẫu nhiên: ${F.n1} người nhận tin nhắn nhắc, ${F.n2} người không. ${F.x1} người ở nhóm được nhắc đã tiêm phòng cúm (${f2(M.fluP1)}) và ${F.x2} người ở nhóm kia (${f2(M.fluP2)}).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>trong đó <i>p</i><sub>1</sub> và <i>p</i><sub>2</sub> là các tỉ lệ thật sẽ đi tiêm phòng cúm khi có và không có tin nhắn nhắc.</p>
      <p><b>Gộp.</b> ${H0} cho rằng hai tỉ lệ bằng nhau, nên phép kiểm định ước lượng một giá trị chung từ cả hai nhóm cùng nhau, gọi là tỉ lệ <b>gộp</b> (kết hợp). Trong hình, hai nhóm nhập lại và các mũi tiêm được dàn đều ra giữa chúng:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>điều kiện</th><th>kiểm tra</th></tr>
        <tr><td>Ngẫu nhiên</td><td>phân ngẫu nhiên vào hai nghiệm thức</td></tr>
        <tr><td>10%</td><td>không cần: không lấy mẫu từ một tổng thể</td></tr>
        <tr><td>Số đếm lớn</td><td>với ${ph}<sub>c</sub>: ${M.fluCounts.map(v => v.toFixed(1)).join(', ')}, tất cả ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "Dưới giả thuyết không, gộp thành một mẫu",
  },
  {
    kicker: '6.11', title: "Thực hiện kiểm định hai mẫu", sub: "z, giá trị p và kết luận trong ngữ cảnh",
    body: `
      <p class="lede">Thống kê kiểm định đo hiệu quan sát được theo đơn vị sai số chuẩn, với sai số chuẩn tính từ ${ph}<sub>c</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>giá trị p = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)}, là phần đuôi màu đỏ trong hình.</p>
      <p><b>Kết luận.</b> “Vì giá trị p là ${f4(M.fluPV)} nhỏ hơn α = ${F.alpha}, ta bác bỏ ${H0}. Ta có bằng chứng thuyết phục rằng tin nhắn nhắc làm tăng tỉ lệ những người giống các tình nguyện viên này đi tiêm phòng cúm.”</p>
      <p>Phân ngẫu nhiên cho phép kết luận về quan hệ nhân quả. Các tình nguyện viên không phải là mẫu ngẫu nhiên, nên kết luận chỉ áp dụng cho những người giống họ.</p>
      <p>Gộp khi kiểm định, vì ${H0} cho rằng <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>. Đừng gộp khi tính khoảng tin cậy, vì khoảng không có giả định đó.</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "0.14 nằm cách xa bao nhiêu?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `Mỗi thanh xám là khoảng tin cậy 95% của một mẫu, ${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>), với ${ph} là chấm. Mỗi khoảng đều trải qua đường thẳng tại <i>p</i>.`,
    facts: s => { const m = shownRods(s); return [["số mẫu cho đến nay", `${m}`], ["chứa p", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `Các khoảng không chứa <i>p</i>: ${ph} của chúng nằm cách <i>p</i> hơn ${f2(M.ZS)} sai số chuẩn. Khoảng 5% các khoảng tin cậy 95% như vậy, và chỉ từ một mẫu thì bạn không thể biết khoảng của mình có phải một trong số đó không.`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "Tỉ lệ của tổng thể, một số cố định. Các khoảng thay đổi theo từng mẫu; p thì không.", facts: () => [['p', f2(S.p)], ["n mỗi mẫu", `${S.n}`]] },
  small: { text: `${ph} từ các mẫu cỡ ${W.ns[0]}, theo thứ tự xuất hiện. Các giá trị có thể là 0, 0.05, 0.10, …; với <i>np</i> = ${M.whyCounts[0][0]} thì histogram lệch phải.`,
    facts: s => [["số mẫu cho đến nay", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `${ph} từ các mẫu cỡ ${W.ns[1]}. Với <i>np</i> = ${M.whyCounts[1][0]} và <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]}, cả hai đều ít nhất 10, histogram có dạng chuẩn.`,
    facts: s => [["số mẫu cho đến nay", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `Đường cong chuẩn với trung bình ${W.p} và σ = ${f3(M.whySd[0])}. Nó không khớp: nó có diện tích ở dưới 0 và không mô tả được độ lệch.`, facts: () => [["diện tích phía dưới 0", pc(M.whyBelow0[0])]] },
  fit200: { text: `Đường cong chuẩn với trung bình ${W.p} và σ = ${f3(M.whySd[1])}: một mô hình tốt cho ${ph} ở đây.`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `Nơi ${ph} rơi vào, qua mọi mẫu cỡ ${S.n}: tâm tại <i>p</i>, độ lệch chuẩn √(<i>p</i>(1 − <i>p</i>)/<i>n</i>).`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `95% ở giữa của phân phối mẫu, trong phạm vi ${f2(M.ZS)}σ quanh <i>p</i>. Một ${ph} rơi vào đây thì có khoảng tin cậy chứa <i>p</i>.`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "Tỉ lệ của một mẫu ngẫu nhiên, rơi vào một chỗ nào đó trong phân phối mẫu.", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `${ph} ± <i>z</i>*·SE cho mẫu hiện tại. Màu đỏ khi không chứa <i>p</i>.`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["chứa p", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "Sai số biên ở mức 95% cho mỗi n, với p* = ${Z.pstar}: giá trị lớn nhất có thể. Nó giảm theo 1/√n.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `Với giá trị ước đoán p* = ${Z.pilot}, p*(1 − p*) nhỏ hơn, nên cần ít quan sát hơn cho cùng sai số biên.`, facts: () => [["n cho sai số biên " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `Sai số biên mục tiêu và cỡ mẫu đạt được nó: (z*/ME)² × p*(1 − p*), làm tròn lên.`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "Một cỡ mẫu chạy dọc theo đường cong và sai số biên mà nó cho.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `Cùng một mẫu ở ba mức tin cậy: mức càng cao, khoảng càng rộng.`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `Lại 95%, với ${big(NBIG)} người trưởng thành thay vì ${Bk.n}: sai số chuẩn giảm một nửa, sai số biên cũng vậy.`, facts: () => [["sai số biên", f3(ME4)]] },
  live: { text: "Một mức tin cậy chạy từ ${pc(M.WIDTH.lo)} đến ${pc(M.WIDTH.hi)}, và khoảng tin cậy mà nó cho.", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `Phân phối mẫu của ${ph} nếu ${H0} đúng: tâm ${T.p0}, độ lệch chuẩn √(${T.p0} × ${1 - T.p0}/${T.n}).`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `Các mẫu cỡ ${T.n} được lấy với <i>p</i> = ${T.p0}: những gì chỉ riêng ngẫu nhiên tạo ra. Các mẫu màu đỏ đạt ${f3(M.testP)} trở lên.`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["từ 0.295 trở lên", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `Giá trị p: diện tích tại hoặc vượt quá ${f3(M.testP)} quan sát được, dưới phân phối giả định ${H0}.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "Phân phối chuẩn tắc: phân phối của thống kê kiểm định z khi H₀ đúng.", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "Miền bác bỏ: z vượt quá z*, diện tích α. Một giá trị z ở đây nghĩa là bác bỏ H₀. α được chọn trước khi có dữ liệu.", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "bác bỏ H₀" : "không bác bỏ được H₀"]]; } },
  zstat: { text: `Giá trị z quan sát được và giá trị p của nó, là diện tích vượt quá nó.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `Phân phối của ${ph} nếu ${H0} đúng. Nó hẹp lại khi n tăng.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `Phân phối của ${ph} nếu giá trị thật là p = ${P.pa}.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "Vượt quá ngưỡng dưới H₀: các mẫu sẽ bác bỏ nhầm một H₀ đúng. Diện tích của nó là α.", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `Chưa tới ngưỡng dưới p = ${P.pa}: các mẫu sẽ giữ nhầm H₀. Diện tích của nó là β.`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `Vượt quá ngưỡng dưới p = ${P.pa}: các mẫu bác bỏ H₀ đúng đắn. Diện tích của nó là lực kiểm định, 1 − β.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "Hai tỉ lệ mẫu và hiệu của chúng (màu đỏ).", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE, với sai số chuẩn của hai mẫu được kết hợp. 0 nằm ngoài khoảng này.`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "Cùng các tỉ lệ ấy từ các mẫu cỡ 100: sai số chuẩn lớn hơn, khoảng rộng hơn, và 0 nằm trong khoảng.", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "Hiệu bằng 0: hai tỉ lệ tổng thể bằng nhau. Nằm trong khoảng thì hợp lí; nằm ngoài thì không.", facts: () => [["khoảng màu đỏ", BI.lo > 0 ? "0 nằm ngoài" : "0 nằm trong"], ["khoảng màu xanh", SM.lo > 0 ? "0 nằm ngoài" : "0 nằm trong"]] },
  groups: { text: `Mỗi quả bóng là một tình nguyện viên; quả sẫm màu đã tiêm phòng cúm. Dưới ${H0} hai nhóm có chung một tỉ lệ, nên được gộp: ${F.x1 + F.x2} trên ${F.n1 + F.n2}.`, facts: () => [['reminder', f3(M.fluP1)], ["không có nhắc nhở", f3(M.fluP2)], ["tỉ lệ gộp p̂c", f3(M.fluPc)]] },
  nul2: { text: `Phân phối của ${ph}₁ − ${ph}₂ nếu ${H0} đúng: tâm 0, sai số chuẩn tính từ ${ph}c.`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `Giá trị p: diện tích vượt quá hiệu quan sát được ${f2(M.fluD)}.`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};
