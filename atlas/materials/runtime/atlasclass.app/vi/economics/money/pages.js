// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 0) => (v < -1e-9 ? '−' : '') + (Math.abs(v) * 100).toFixed(n) + '%';
const p2 = v => v.toFixed(2) + '%';
const C = M.CHAIN, T = M.TACCT, Bd = M.BOND, R = M.REAL, S = M.MSTOCK, MM = M.MM, RS = M.RS, LF = M.LF;
const bn = v => `$${v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} tỉ`;
const P8 = M.bondPrice(0.08), P2 = M.bondPrice(0.02);
const I_LO = M.md(MM.q0 + MM.sh);
const LFq = q => $(q * 100, Number.isInteger(Math.round(q * 1000) / 10) ? 0 : 1), lfr = r => `${r.toFixed(2)}%`;
const mstockTable = `<table class="data"><tr><th></th><th>tỉ $</th></tr>
  <tr><th>tiền mặt</th><td>${S.cur.toFixed(1)}</td></tr><tr><th>tiền gửi không kì hạn</th><td>${S.dd.toFixed(1)}</td></tr>
  <tr><th>các khoản tiền gửi thanh khoản khác (gồm tiền gửi tiết kiệm)</th><td>${S.old.toFixed(1)}</td></tr><tr><th>M1</th><td>${S.m1.toFixed(1)}</td></tr>
  <tr><th>tiền gửi có kì hạn nhỏ, quỹ thị trường tiền tệ bán lẻ (ròng)</th><td>${S.rest.toFixed(1)}</td></tr><tr><th>M2</th><td>${S.m2.toFixed(1)}</td></tr></table>`;
const tacctTable = `<table class="data"><tr><th>Tài sản</th><th></th><th>Nợ phải trả</th><th></th></tr>
  <tr><td>dự trữ bắt buộc</td><td>+${$(T.req)}</td><td>tiền gửi không kì hạn</td><td>+${$(T.dep)}</td></tr>
  <tr><td>dự trữ dư thừa</td><td>+${$(T.exc)}</td><td></td><td></td></tr></table>`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Khu vực tài chính", sub: "tiền, ngân hàng và Fed",
    body: `
      <p class="lede">Tiền phần lớn không phải tiền xu hay tiền giấy. Đó là tiền gửi ngân hàng, và ngân hàng tạo ra tiền khi cho vay.</p>
      <p>Giả sử ngân hàng trung ương mua ${$(C.d0)} trái phiếu và trả bằng một khoản tiền gửi mới tại Ngân hàng 1 (một ví dụ giả định, mỗi ngân hàng giữ ${pc(C.rr)} tiền gửi làm dự trữ). Ngân hàng 1 giữ ${$(C.rr * C.d0)} (màu xanh dương) và cho vay ${$((1 - C.rr) * C.d0)} (màu đỏ). Người vay chi tiêu khoản đó, người bán gửi vào Ngân hàng 2, và Ngân hàng 2 làm tương tự. Mỗi khoản tiền gửi bằng ${pc(1 - C.rr)} khoản trước nó.</p>
      <p>Sau ${C.n} ngân hàng, các khoản tiền gửi mới cộng lại là ${$(M.SUM_N)}; nếu tiếp tục mãi thì đạt ${$(C.d0)} × 1/${C.rr} = ${$(M.MAXD)}, trong khi tổng dự trữ được giữ lại bằng khoản ban đầu ${$(C.d0)}.</p>
      <p>Chương này là Unit 4 của AP Macroeconomics: các tài sản người ta nắm giữ và lãi suất chúng mang lại (4.1–4.2), tiền là gì và được đo như thế nào (4.3), ngân hàng mở rộng tiền ra sao (4.4), thị trường tiền tệ và cách Federal Reserve ấn định lãi suất (4.5–4.6), và thị trường vốn vay nối tiết kiệm với đầu tư (4.7).</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -16, el: 9, dist: 42 }, lit: 'banks', look: {}, scene: 'chain',
    fig: "Tiền gửi, cho vay và gửi lại",
  },
  {
    kicker: '4.1', title: "Tài sản tài chính", sub: "tính thanh khoản, lợi suất và rủi ro",
    body: `
      <p class="lede"><b>Tài sản tài chính</b> là quyền đòi thu nhập hoặc giá trị trong tương lai: tiền, tiền gửi ngân hàng, trái phiếu, cổ phiếu.</p>
      <p><b>Tính thanh khoản</b> là mức độ dễ dàng chuyển một tài sản thành tiền để chi tiêu mà không mất giá trị. Tiền là tài sản có tính thanh khoản cao nhất. Tiền gửi gần như thanh khoản bằng tiền. Trái phiếu hay cổ phiếu có thể bán được, nhưng giá có thể đã thay đổi khi bạn bán.</p>
      <p><b>Tỉ suất sinh lời</b> là khoản tài sản mang lại, tính theo phần trăm giá của nó. <b>Rủi ro</b> là mức độ không chắc chắn của khoản sinh lời đó. Người ta chỉ nắm giữ tài sản rủi ro hơn nếu kì vọng sinh lời cao hơn, và chấp nhận sinh lời thấp để giữ tài sản thanh khoản. Hình xếp hạng bốn tài sản (chỉ là thứ tự, không phải số liệu): tính thanh khoản giảm khi rủi ro và sinh lời kì vọng tăng.</p>
      <p><b>Trái phiếu</b> là một khoản vay: người mua cho một doanh nghiệp hoặc chính phủ vay, bên đó hứa trả lãi cố định và hoàn lại mệnh giá khi đáo hạn. <b>Cổ phiếu</b> là quyền sở hữu: một phần lợi nhuận của doanh nghiệp, không có khoản thanh toán nào được hứa trước.</p>
      <p>Tiền mặt không sinh lãi. Vì vậy <b>lãi suất là chi phí cơ hội của việc giữ tiền</b>: thứ bạn từ bỏ khi giữ tài sản dưới dạng tiền thay vì tài sản sinh lãi. Đó là lí do người ta giữ ít tiền hơn khi lãi suất cao (4.5).</p>`,
    cam: { target: [ST.assets, -0.4, 0], az: -10, el: 12, dist: 40 }, lit: 'assetbars', look: {}, scene: 'assets',
    fig: "Bốn loại tài sản, xếp hạng",
  },
  {
    kicker: '4.1', title: "Giá trái phiếu và lãi suất", sub: "một cái bập bênh",
    body: `
      <p class="lede">Khi lãi suất thị trường tăng, giá của các trái phiếu hiện có giảm; khi lãi suất giảm, giá trái phiếu tăng.</p>
      <p>Lấy một trái phiếu một năm giả định, phát hành với giá ${$(Bd.face)} khi lãi suất thị trường là ${pc(Bd.coupon / Bd.face)}: sau một năm nó trả lại ${$(Bd.face)} cộng ${$(Bd.coupon)} tiền lãi, tổng cộng ${$(Bd.face + Bd.coupon)}.</p>
      <p>Giờ lãi suất thị trường tăng lên 8%. Một trái phiếu mới ${$(Bd.face)} trả ${$(Bd.face * 0.08)}, nên không ai chịu trả ${$(Bd.face)} cho trái phiếu cũ. Giá của nó giảm cho đến khi cũng sinh lời 8%: ${$(Bd.face + Bd.coupon)} ÷ 1.08 = ${$(P8, 2)}. Nếu lãi suất giảm xuống 2%, trái phiếu cũ có giá trị hơn: ${$(Bd.face + Bd.coupon)} ÷ 1.02 = ${$(P2, 2)}.</p>
      <p>Hình cho lãi suất thị trường chạy từ ${pc(Bd.lo)} đến ${pc(Bd.hi)}: giá trượt xuống theo đường cong, và bập bênh nghiêng đi. Các khoản thanh toán đã hứa của trái phiếu không bao giờ đổi; chỉ có số tiền người ta sẵn sàng trả cho chúng thay đổi.</p>
      <p>Mối liên hệ này cũng chạy theo chiều ngược lại. Khi nhiều người mua cùng đặt giá trái phiếu, giá trái phiếu tăng và lãi suất chúng mang lại giảm. Đó là cách việc Fed mua trái phiếu đẩy lãi suất xuống (4.6).</p>`,
    cam: { target: [ST.bond, -0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'bondnow', look: {}, scene: 'bond',
    fig: "Giá trái phiếu theo lãi suất",
  },
  {
    kicker: '4.2', title: "Lãi suất danh nghĩa và lãi suất thực", sub: "phần lạm phát lấy đi",
    body: `
      <p class="lede"><b>Lãi suất danh nghĩa</b> là lãi suất ghi trên khoản vay, tính bằng đô la. <b>Lãi suất thực</b> là giá trị mua được sau khi trừ lạm phát: thực = danh nghĩa − lạm phát.</p>
      <p>Một khoản vay giả định được ghi với lãi suất ${pc(R.i)}. Cả người cho vay và người vay đều kì vọng lạm phát ${pc(R.pe)}, nên họ kì vọng lãi suất thực là ${pc(R.i)} − ${pc(R.pe)} = ${pc(M.REAL_EXP)}. Người cho vay đưa lạm phát kì vọng vào lãi suất danh nghĩa họ đòi.</p>
      <p>Hình cho lạm phát thực tế thay đổi. Ở mức ${pc(R.pe)}, lãi suất thực là ${pc(M.REAL_EXP)} như cả hai bên kì vọng. Ở mức 6% nó là ${pc(M.realRate(R.i, 0.06))}; ở mức 9% nó là ${pc(M.realRate(R.i, 0.09))}: người cho vay được trả lại bằng những đồng đô la mua được ít hơn so với số đã cho vay.</p>
      <p>Vì vậy <b>lạm phát ngoài dự kiến</b> chuyển sức mua từ người cho vay sang người vay khi lãi suất danh nghĩa cố định: <b>người vay được lợi, người cho vay thiệt</b>. Lạm phát thấp hơn kì vọng thì ngược lại. Lạm phát được dự kiến đầy đủ không gây hại cho bên nào, vì đã được tính vào giá.</p>
      <p>Thị trường tiền tệ (4.5) ấn định lãi suất danh nghĩa; thị trường vốn vay (4.7) và các quyết định đầu tư phụ thuộc vào lãi suất thực.</p>`,
    cam: { target: [ST.real - 0.1, 0.9, 0], az: -10, el: 6, dist: 32 }, lit: 'realrate', look: {}, scene: 'real',
    fig: "Danh nghĩa, lạm phát, thực",
  },
  {
    kicker: '4.3', title: "Tiền là gì", sub: "các chức năng của tiền, M1 và M2",
    body: `
      <p class="lede"><b>Tiền</b> là bất kì tài sản nào mà mọi người nói chung chấp nhận khi thanh toán. Nó có ba chức năng: <b>phương tiện trao đổi</b>, <b>đơn vị tính toán</b> và <b>phương tiện cất trữ giá trị</b>.</p>
      <p>Là phương tiện trao đổi, nó chấm dứt nhu cầu về sự trùng hợp kép của các mong muốn trong hình thức đổi chác. Là đơn vị tính toán, nó là thước đo dùng để niêm yết giá. Là phương tiện cất trữ giá trị, nó mang sức mua sang tương lai, dù lạm phát làm xói mòn nó.</p>
      <p><b>Tiền hàng hóa</b> có giá trị tự thân, như vàng. <b>Tiền pháp định</b> có giá trị vì chính phủ tuyên bố nó là phương tiện thanh toán hợp pháp và mọi người chấp nhận; đô la Mỹ là tiền pháp định.</p>
      <p>Federal Reserve tính cung tiền theo hai cách. <b>M1</b> là tiền mặt do công chúng nắm giữ, tiền gửi không kì hạn (tài khoản vãng lai) và các khoản tiền gửi thanh khoản khác. <b>M2</b> là M1 cộng tiền gửi có kì hạn nhỏ (dưới $100,000) và quỹ thị trường tiền tệ bán lẻ: <b>cận tiền</b>, kém thanh khoản hơn nhưng nhanh chóng chuyển thành M1.</p>
      <p>Từ ${M.FED.savingsInM1}, Fed tính <b>tiền gửi tiết kiệm vào M1</b>, sau khi bỏ giới hạn số lần rút tiền hằng tháng vốn làm chúng khác biệt; nhiều sách cũ chỉ xếp chúng vào M2. Dù sao chúng cũng nằm trong M2. Thẻ tín dụng không phải là tiền: mua hàng bằng thẻ là một khoản vay, được trả bằng tiền.</p>
      ${mstockTable}
      <p>Báo cáo H.6 của Federal Reserve ngày ${S.released}, số liệu của ${S.month}, đã điều chỉnh theo mùa: M1 bằng ${pc(M.M1_SHARE)} của M2.</p>`,
    cam: { target: [ST.mstock - 0.3, 0.2, 0], az: -14, el: 8, dist: 38 }, lit: 'm1', look: {}, scene: 'mstock',
    fig: "M1 nằm trong M2",
  },
  {
    kicker: '4.4', title: "Bảng cân đối kế toán của ngân hàng", sub: "tài khoản chữ T và dự trữ phần",
    body: `
      <p class="lede"><b>Bảng T-account</b> của ngân hàng liệt kê <b>tài sản</b> (những gì ngân hàng sở hữu hoặc được nợ) ở bên trái, còn <b>nợ phải trả</b> (những gì ngân hàng nợ) và vốn chủ sở hữu ở bên phải.</p>
      <p>Tài sản của ngân hàng gồm <b>dự trữ</b> (tiền mặt trong kho tiền và tiền gửi tại Fed), các khoản cho vay và trái phiếu mà ngân hàng nắm giữ. Khoản nợ phải trả chính là tiền gửi của khách hàng: số tiền ngân hàng nợ họ và phải trả khi họ yêu cầu.</p>
      <p>Ngân hàng chỉ giữ lại một phần tiền gửi làm dự trữ: đó là <b>ngân hàng dự trữ một phần</b>. <b>Dự trữ bắt buộc</b> = tỉ lệ dự trữ × tiền gửi. Phần dự trữ vượt mức đó là <b>dự trữ dư thừa</b>, và một ngân hàng riêng lẻ có thể cho vay số dự trữ dư thừa của mình.</p>
      <p>Một khách hàng gửi ${$(T.dep)} tiền mặt, với tỉ lệ dự trữ giả định là ${pc(T.rr)}:</p>
      ${tacctTable}
      <p>Ngân hàng cho vay ${$(T.exc)} dự trữ dư thừa của mình. Bản thân khoản tiền gửi không làm thay đổi cung tiền: ${$(T.dep)} tiền mặt trở thành ${$(T.dep)} tiền gửi, cả hai đều nằm trong M1. Khoản vay ${$(T.exc)} là tiền mới.</p>
      <p>Tại Hoa Kỳ, Fed đã hạ tỉ lệ dự trữ bắt buộc xuống <b>0% có hiệu lực từ ${M.FED.rrSince}</b>, nên hiện nay không ngân hàng nào có dự trữ bắt buộc. Kì thi AP vẫn hỏi về dự trữ bắt buộc, với các tỉ lệ giả định như thế này, vì logic của số nhân tiền (trang sau) dựa trên chúng.</p>`,
    cam: { target: [ST.tacct - 0.4, 0, 0], az: -10, el: 8, dist: 40 }, lit: 'resv', look: {}, scene: 'tacct',
    fig: "Khoản tiền gửi $1,000 trên tài khoản chữ T",
  },
  {
    kicker: '4.4', title: "Ngân hàng mở rộng cung tiền như thế nào", sub: "số nhân tiền",
    body: `
      <p class="lede">Khoản vay của ngân hàng này trở thành tiền gửi của ngân hàng khác, nên hệ thống ngân hàng có thể biến lượng dự trữ mới thành lượng tiền gửi gấp nhiều lần.</p>
      <p>Fed mua ${$(C.d0)} trái phiếu từ một nhà kinh doanh chứng khoán, người này gửi khoản thanh toán vào Ngân hàng 1. Khoản tiền gửi ${$(C.d0)} đó là tiền mới. Với tỉ lệ dự trữ ${pc(C.rr)}, Ngân hàng 1 giữ lại ${$(C.rr * C.d0)} và cho vay ${$((1 - C.rr) * C.d0)}, số này trở thành tiền gửi của Ngân hàng 2, và cứ tiếp tục như vậy: ${$(C.d0)} + ${$(M.dep(1))} + ${$(M.dep(2))} + …</p>
      <p>Tổng là ${$(C.d0)} × 1/${C.rr}. <b>Số nhân tiền</b> = 1 ÷ tỉ lệ dự trữ = ${M.MULT}. Trong hình, các cột giảm đi ${pc(1 - C.rr)} sau mỗi lần; tổng tăng dần tới ${$(M.MAXD)} trong khi toàn bộ dự trữ được giữ lại cộng lại bằng ${$(C.d0)} mà Fed đã bơm vào.</p>
      <p><b>Mức thay đổi tối đa của tiền gửi</b> = dự trữ dư thừa × số nhân tiền. Hãy xem những đồng đô la đầu tiên nằm ở đâu:</p>
      <p>Fed mua trái phiếu từ công chúng: tiền gửi tăng ngay ${$(C.d0)}, cộng thêm ${$((1 - C.rr) * C.d0)} × ${M.MULT} = ${$((1 - C.rr) * C.d0 * M.MULT)} nữa: tối đa ${$(M.MAXD)}. Fed mua trái phiếu từ một ngân hàng: dự trữ của ngân hàng đó tăng ${$(C.d0)}, toàn bộ là dự trữ dư thừa: tối đa ${$(C.d0 * M.MULT)}. Một người gửi ${$(C.d0)} tiền mặt: lúc đầu cung tiền không đổi, và các khoản cho vay có thể tạo thêm tối đa ${$((1 - C.rr) * C.d0 * M.MULT)}.</p>
      <p>Đó là mức tối đa. Khi các ngân hàng giữ dự trữ dư thừa hoặc người vay giữ lại một phần tiền mặt, lượng tiền được gửi lại sẽ ít hơn và số nhân thực tế nhỏ hơn. Vì từ năm 2020 không còn yêu cầu dự trữ bắt buộc, số nhân đơn giản không mô tả đúng nước Mỹ hiện nay; nó vẫn là mô hình của kì thi.</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -4, el: 4, dist: 42 }, lit: 'totals', look: {}, scene: 'chain',
    fig: "Số nhân tiền",
  },
  {
    kicker: '4.5', title: "Thị trường tiền tệ", sub: "lãi suất danh nghĩa",
    body: `
      <p class="lede">Trong <b>thị trường tiền tệ</b>, cầu tiền và cung tiền xác định <b>lãi suất danh nghĩa</b>.</p>
      <p><b>Cầu tiền</b> (<i>MD</i>) dốc xuống. Mọi người giữ tiền để <b>giao dịch</b> và như một <b>tài sản</b>. Lãi suất là chi phí cơ hội của việc giữ tiền: khi lãi suất cao hơn, người ta giữ ít tiền hơn và giữ nhiều trái phiếu hơn.</p>
      <p><b>Cung tiền</b> (<i>MS</i>) là đường thẳng đứng: ngân hàng trung ương ấn định nó, bất kể lãi suất là bao nhiêu.</p>
      <p>Giao điểm của hai đường là lãi suất cân bằng, ở đây là ${p2(M.MM_I0)} (số liệu giả định). Dưới mức này, người ta muốn có nhiều tiền hơn lượng tiền hiện có; họ bán trái phiếu, giá trái phiếu giảm và lãi suất tăng trở lại. Trên mức này, họ mua trái phiếu và lãi suất giảm.</p>
      <p>Hình dịch <i>MS</i> sang phải, như khi Fed mua trái phiếu: lãi suất giảm xuống ${p2(I_LO)}. Dịch nó sang trái (Fed bán trái phiếu) thì lãi suất tăng.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'ms', look: { md: 0 }, scene: 'mm',
    fig: "Thị trường tiền tệ",
  },
  {
    kicker: '4.5', title: "Khi cầu tiền dịch chuyển", sub: "giá cả, sản lượng và lãi suất",
    body: `
      <p class="lede">Cầu tiền dịch chuyển khi người ta cần nhiều hơn hoặc ít hơn lượng tiền ở cùng một mức lãi suất.</p>
      <p>Cầu tiền để giao dịch phụ thuộc vào <b>GDP danh nghĩa</b>. <b>Mức giá</b> cao hơn hoặc <b>GDP thực</b> cao hơn nghĩa là có nhiều khoản chi tiêu hơn phải thanh toán, nên <i>MD</i> dịch sang phải; với cung tiền cố định, lãi suất danh nghĩa tăng (ở đây lên ${p2(M.MM_IHI)}). Khi một trong hai giảm, <i>MD</i> dịch sang trái và lãi suất giảm.</p>
      <p>Cách thanh toán thay đổi cũng có ảnh hưởng: khi việc giữ của cải dưới dạng các tài sản khác và chuyển đổi nhanh trở nên dễ hơn (chuyển khoản trực tuyến, thẻ), người ta giữ ít tiền hơn và <i>MD</i> dịch sang trái.</p>
      <p>Bản thân lãi suất thay đổi là sự di chuyển dọc theo <i>MD</i>, không phải sự dịch chuyển.</p>
      <p>Đọc đồ thị bằng cách hỏi điều gì đã dịch chuyển: <i>MS</i> sang phải hoặc <i>MD</i> sang trái làm giảm lãi suất; <i>MS</i> sang trái hoặc <i>MD</i> sang phải làm tăng lãi suất.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'md', look: { md: 1 }, scene: 'mm',
    fig: "Cầu tiền dịch chuyển",
  },
  {
    kicker: '4.6', title: "Chính sách tiền tệ", sub: "từ thị trường tiền tệ đến tổng cầu",
    body: `
      <p class="lede"><b>Chính sách tiền tệ</b> là việc ngân hàng trung ương dùng lãi suất và cung tiền để ổn định giá cả và sản lượng. Ở Hoa Kỳ, chính sách này do Ủy ban Thị trường Mở Liên bang (FOMC) của Fed ấn định.</p>
      <p>Lãi suất chính sách của Fed là <b>lãi suất quỹ liên bang</b>, tức lãi suất các ngân hàng tính cho nhau khi vay dự trữ qua đêm; Ủy ban đặt một khoảng mục tiêu cho lãi suất này.</p>
      <p>Trong thời kì suy thoái, chính sách <b>mở rộng</b>: Fed mua trái phiếu, cung tiền tăng, lãi suất danh nghĩa giảm (ở đây ${p2(M.MM_I0)} → ${p2(I_LO)}). Vay mượn rẻ hơn làm tăng đầu tư (ở đây ${M.inv(M.MM_I0).toFixed(1)} → ${M.inv(I_LO).toFixed(1)}, tính bằng tỉ $) và tiêu dùng nhạy cảm với lãi suất. <b>AD dịch sang phải</b>: GDP thực tăng tới mức toàn dụng, và mức giá tăng.</p>
      <p>Để chống lạm phát, chính sách <b>thắt chặt</b> chạy chuỗi này theo chiều ngược lại: bán trái phiếu, lãi suất tăng, đầu tư giảm, AD dịch sang trái.</p>
      <p>Trong bài thi, hãy viết cả chuỗi: công cụ → cung tiền (hoặc lãi suất) → lãi suất → đầu tư → AD → GDP thực và mức giá.</p>`,
    cam: { target: [ST.policy + 0.2, -0.2, 0], az: -4, el: 4, dist: 42 }, lit: 'pinv', look: {}, scene: 'policy',
    fig: "Lãi suất, đầu tư, tổng cầu",
  },
  {
    kicker: '4.6', title: "Chính sách với dự trữ hạn chế", sub: "ba công cụ",
    body: `
      <p class="lede">Khi dự trữ khan hiếm, Fed điều chỉnh lãi suất quỹ liên bang bằng cách thay đổi lượng dự trữ.</p>
      <p>Trong <b>thị trường dự trữ</b>, cầu về dự trữ của các ngân hàng dốc xuống. Khi dự trữ hạn chế, Fed giữ đường cung ở phần dốc, nên những thay đổi nhỏ của cung làm lãi suất dịch chuyển. Hình dịch đường cung sang phải (lãi suất giảm xuống ${p2(M.RS_LIM[1])}) và sang trái (lãi suất tăng lên ${p2(M.RS_LIM[2])}), với số liệu giả định.</p>
      <p>Ba công cụ thay đổi cung tiền theo cách này.</p>
      <p><b>Nghiệp vụ thị trường mở</b>: Fed mua trái phiếu chính phủ để bổ sung dự trữ (mở rộng) hoặc bán chúng để rút bớt dự trữ (thắt chặt). Fed dùng công cụ này nhiều nhất.</p>
      <p><b>Lãi suất chiết khấu</b>: lãi suất Fed tính cho các ngân hàng khi cho vay dự trữ (hiện nay là lãi suất tín dụng sơ cấp). Hạ lãi suất này làm việc vay dự trữ rẻ hơn: mở rộng.</p>
      <p><b>Tỉ lệ dự trữ bắt buộc</b>: hạ tỉ lệ này biến dự trữ bắt buộc thành dự trữ dư thừa và làm tăng số nhân tiền: mở rộng. Nâng tỉ lệ này là thắt chặt. (Ở Hoa Kỳ, tỉ lệ này là 0% từ ${M.FED.rrSince}.)</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'rsupply', look: { ample: 0 }, scene: 'reserves',
    fig: "Thị trường dự trữ: khan hiếm",
  },
  {
    kicker: '4.6', title: "Chính sách khi dự trữ dồi dào", sub: "lãi suất do cơ quan quản lý ấn định",
    body: `
      <p class="lede">Kể từ cuộc khủng hoảng tài chính năm 2008, Fed cung cấp dự trữ dồi dào và điều hướng lãi suất bằng mức lãi suất mà Fed trả, chứ không phải bằng lượng dự trữ.</p>
      <p>Fed trả <b>lãi trên số dư dự trữ</b> (IORB). Không ngân hàng nào cho vay dự trữ qua đêm với lãi suất thấp hơn mức Fed trả để giữ chúng, nên cầu về dự trữ trở nên nằm ngang tại mức lãi suất IORB. Năm 2019, Ủy ban cho biết sẽ tiếp tục thực hiện chính sách với nguồn cung dự trữ <b>dồi dào</b>.</p>
      <p>Khi dự trữ dồi dào, đường cung nằm rất xa trên phần nằm ngang. Hình dịch nó sang phải rồi trở lại: lãi suất quỹ liên bang không thay đổi. Nghiệp vụ thị trường mở không còn quyết định lãi suất hằng ngày nữa.</p>
      <p>Thay vào đó, Fed dùng các <b>lãi suất hành chính</b>. Fed điều chỉnh lãi suất IORB, phần nằm ngang dịch chuyển, và lãi suất quỹ liên bang dịch chuyển theo (ở đây, với các mức lãi suất giả định, ${p2(RS.iorb)} → ${p2(RS.iorb - RS.cut)}). Cơ chế <b>mua lại đảo ngược qua đêm</b> (ON RRP), dành cho các bên cho vay như quỹ thị trường tiền tệ không thể nhận IORB, tạo ra một mức sàn cho lãi suất. Lãi suất chiết khấu (tín dụng sơ cấp), mức Fed tính khi ngân hàng vay, được đặt ở mức trần của khoảng mục tiêu từ tháng 3 năm 2020: nếu lãi suất thị trường tăng vượt mức đó, các ngân hàng có thể vay từ Fed thay thế, nên nó giúp giữ lãi suất không tăng quá khoảng mục tiêu.</p>
      <p>Lãi suất IORB duy nhất có hiệu lực từ ${M.FED.iorbSince}, thay thế các mức lãi suất riêng cho dự trữ bắt buộc và dự trữ dư thừa. Chuỗi chính sách từ lãi suất đến AD (4.6) vẫn như nhau trong cả hai trường hợp.</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'admin', look: { ample: 1 }, scene: 'reserves',
    fig: "Thị trường dự trữ: dồi dào",
  },
  {
    kicker: '4.7', title: "Thị trường vốn vay", sub: "tiết kiệm, vay mượn và lãi suất thực",
    body: `
      <p class="lede">Trên <b>thị trường vốn vay</b>, người tiết kiệm cung cấp vốn và người đi vay có nhu cầu vay, còn <b>lãi suất thực</b> làm cho hai bên cân bằng nhau.</p>
      <p><b>Cung</b> là tiết kiệm: của hộ gia đình, của doanh nghiệp, của chính phủ có thặng dư ngân sách và của người nước ngoài cho vay tại đây. Đường cung dốc lên: lãi suất thực cao hơn thu hút nhiều tiết kiệm hơn. <b>Cầu</b> là đi vay: doanh nghiệp vay để đầu tư và chính phủ vay để bù thâm hụt. Đường cầu dốc xuống: ở mức lãi suất cao hơn, ít dự án sinh lời hơn.</p>
      <p>Chính phủ thâm hụt ngân sách sẽ vay nhiều hơn: <b>cầu tăng</b>. Trong hình (số liệu giả định, tính bằng tỉ đô la) lãi suất thực tăng từ ${lfr(M.LF0.r)} lên ${lfr(M.LF1.r)}, và lượng cho vay tăng từ ${LFq(M.LF0.q)} lên ${LFq(M.LF1.q)}. Vay tư nhân ở mức lãi suất cao hơn giảm từ ${LFq(M.LF0.q)} xuống ${LFq(M.LF_PRIV)}: ${LFq(M.LF0.q - M.LF_PRIV)} đầu tư bị <b>lấn át</b>. Đầu tư hiện tại ít hơn nghĩa là sau này có ít vốn hơn và tăng trưởng chậm hơn.</p>
      <p>Một số sách vẽ thâm hụt là tiết kiệm công giảm, tức cung giảm; dù vẽ cách nào thì lãi suất thực cũng tăng. Tiết kiệm tư nhân tăng hoặc dòng vốn chảy vào làm cung dịch sang phải và hạ lãi suất; tín dụng thuế đầu tư hoặc kỳ vọng lạc quan về lợi nhuận làm cầu dịch sang phải và đẩy lãi suất lên.</p>
      <p>Thị trường tiền tệ xác định lãi suất danh nghĩa trong ngắn hạn; thị trường vốn vay xác định lãi suất thực mà tiết kiệm và đầu tư phản ứng theo.</p>`,
    cam: { target: [ST.lf - 0.3, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'lfd', look: {}, scene: 'lf',
    fig: "Vốn vay và thâm hụt ngân sách",
  },
];

const chainN = s => M.chainN(M.U(s, 'chain'));
export const PLATES = {
  banks: { text: `Mỗi ngân hàng giữ lại ${pc(C.rr)} khoản tiền gửi mới làm dự trữ (màu xanh) và cho vay phần còn lại (màu đỏ), số tiền này được chi tiêu rồi gửi vào ngân hàng kế tiếp. Mỗi cột bằng ${pc(1 - C.rr)} cột liền trước.`, facts: s => [["các ngân hàng đến nay", `${Math.min(C.n, Math.floor(chainN(s)))} of ${C.n}`], ["khoản tiền gửi đầu tiên", $(C.d0)], ["tỉ lệ dự trữ", pc(C.rr)]] },
  loan: { text: "Khoản vay rời một ngân hàng dưới dạng chi tiêu và đến ngân hàng kế tiếp dưới dạng tiền gửi. Tiền được tạo ra khi nó được cho vay, không phải khi nó được in.", facts: () => [["khoản vay từ Ngân hàng 1", $(M.dep(1))], ["khoản vay từ Ngân hàng 2", $(M.dep(2))]] },
  totals: { text: `Tất cả tiền gửi mới cho đến nay (màu đỏ), tiến tới ${$(C.d0)} × 1/${C.rr}, và tất cả dự trữ đã giữ lại (màu xanh), tiến tới ${$(C.d0)} ban đầu được đưa vào.`, facts: s => [["tiền gửi đến nay", $(M.depSoFar(chainN(s)))], ["dự trữ đến nay", $(C.rr * M.depSoFar(chainN(s)))], ["số nhân tiền", `1/${C.rr} = ${M.MULT}`], ['limit', $(M.MAXD)]] },
  shelf: { text: "Bốn tài sản tài chính, từ có tính thanh khoản cao nhất đến thấp nhất. Đây là thứ hạng để minh họa sự đánh đổi, không phải số liệu đo được.", facts: () => M.ASSETS.map((a, i) => [`${i + 1}`, a.name]) },
  assetbars: { text: "Xanh: tính thanh khoản, tức mức độ dễ dàng biến tài sản thành tiền có thể chi tiêu mà không bị lỗ. Đỏ: rủi ro và lợi suất kỳ vọng. Muốn kiếm được nhiều hơn, người ta chấp nhận ít thanh khoản hơn và rủi ro cao hơn.", facts: () => [["tính thanh khoản cao nhất", M.ASSETS[0].name], ["lợi suất kì vọng cao nhất", M.ASSETS[3].name]] },
  pick: { text: "Tài sản mà hình đang xét.", facts: s => { const k = M.assetsAt(M.U(s, 'assets')).k; return [['asset', k >= 0 ? M.ASSETS[k].name : '—']]; } },
  pricecurve: { text: `Giá trị hiện tại của một trái phiếu trả ${$(Bd.face + Bd.coupon)} sau một năm ở mỗi mức lãi suất thị trường: ${$(Bd.face + Bd.coupon)} ÷ (1 + lãi suất). Giá giảm khi lãi suất tăng.`, facts: () => [["ở mức 2%", $(P2, 2)], ["ở mức 5%", $(Bd.face)], ["ở mức 8%", $(P8, 2)]] },
  bondnow: { text: "Giá của trái phiếu cũ theo lãi suất thị trường hôm nay. Giá điều chỉnh cho đến khi trái phiếu đem lại lãi suất thị trường, như mọi trái phiếu mới.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [["lãi suất thị trường", pc(i, 1)], ['price', $(M.bondPrice(i), 2)], ["lợi suất của nó", pc(M.bondYield(M.bondPrice(i)), 1)]]; } },
  seesaw: { text: "Lãi suất và giá trái phiếu như một chiếc bập bênh: khi cái này tăng thì cái kia giảm.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [['rate', pc(i, 1)], ['price', $(M.bondPrice(i), 2)]]; } },
  nominal: { text: "Lãi suất danh nghĩa ghi trong khoản vay: cố định bằng đô la, bất kể lạm phát thực tế ra sao.", facts: () => [["lãi suất danh nghĩa", pc(R.i)]] },
  inflation: { text: "Lạm phát thực tế, thay đổi theo thời gian; đường kẻ đánh dấu mức lạm phát mà cả hai bên đã kỳ vọng khi thỏa thuận khoản vay.", facts: s => [['actual', pc(M.realPi(M.U(s, 'real')), 1)], ['expected', pc(R.pe)]] },
  realrate: { text: "Lãi suất thực: lãi suất danh nghĩa trừ lạm phát thực tế. Dưới đường kỳ vọng, bên cho vay thiệt còn bên vay lợi; trên đường kỳ vọng thì ngược lại.", facts: s => { const pi = M.realPi(M.U(s, 'real')); return [["lãi suất thực", pc(M.realRate(R.i, pi), 1)], ["lãi suất thực kì vọng", pc(M.REAL_EXP)]]; } },
  mbase: { text: `Lượng cung tiền của Hoa Kỳ, theo báo cáo H.6 của Cục Dự trữ Liên bang ngày ${S.released}: ${S.month}, đã điều chỉnh theo mùa vụ.`, facts: () => [['M1', bn(S.m1)], ['M2', bn(S.m2)]] },
  m1: { text: `M1: tiền mặt do công chúng nắm giữ, tiền gửi không kỳ hạn và các khoản tiền gửi thanh khoản khác, mà từ ${M.FED.savingsInM1} bao gồm cả tiền gửi tiết kiệm.`, facts: () => [['currency', bn(S.cur)], ["tiền gửi không kì hạn", bn(S.dd)], ["các khoản tiền gửi có tính thanh khoản khác", bn(S.old)], ['M1', bn(S.m1)]] },
  m2: { text: "M2: toàn bộ M1 (màu đỏ), cộng với tiền gửi có kỳ hạn nhỏ và quỹ thị trường tiền tệ bán lẻ, trừ các tài khoản hưu trí (màu xanh): gần như tiền.", facts: () => [['M1', bn(S.m1)], ["phần thêm vào trong M2", bn(S.rest)], ['M2', bn(S.m2)], ["tỉ trọng M1", pc(M.M1_SHARE, 1)]] },
  tframe: { text: "Tài khoản chữ T: tài sản ở bên trái, nợ phải trả và vốn chủ sở hữu ở bên phải. Ở đây chỉ có những thay đổi do một khoản tiền gửi.", facts: () => [['deposit', $(T.dep)], ["tỉ lệ dự trữ", pc(T.rr)]] },
  liab: { text: "Tiền gửi của khách hàng là một khoản nợ phải trả: ngân hàng phải trả lại khi được yêu cầu.", facts: () => [["tiền gửi không kì hạn", `+${$(T.dep)}`]] },
  resv: { text: "Tiền mặt trở thành dự trữ. Phần bắt buộc được giữ lại; phần dư có thể đem cho vay, và khi đó nó trở thành một khoản cho vay, là tài sản của ngân hàng.", facts: s => { const a = M.tacctAt(M.U(s, 'tacct')); return [['required', $(T.req)], ['excess', a.lend > 0.5 ? "$0 (đã cho vay)" : $(T.exc)], ['loans', a.lend > 0.5 ? $(T.exc) : '$0']]; } },
  mmghost: { text: "Các đường cong trước khi dịch chuyển.", facts: () => [["lãi suất trước", p2(M.MM_I0)]] },
  ms: { text: "Cung tiền: thẳng đứng, vì ngân hàng trung ương ấn định lượng tiền bất kể lãi suất. Nó dịch sang phải khi Fed mua trái phiếu.", facts: () => [["lãi suất sau khi MS dịch sang phải", p2(I_LO)]] },
  md: { text: "Cầu tiền: gồm cầu giao dịch và cầu tài sản. Đường cầu dốc xuống vì lãi suất là chi phí cơ hội của việc giữ tiền; nó dịch chuyển theo mức giá và GDP thực.", facts: () => [["lãi suất sau khi MD dịch sang phải", p2(M.MM_IHI)]] },
  mmeq: { text: "Cân bằng: mức lãi suất danh nghĩa mà tại đó người ta muốn nắm giữ đúng lượng tiền hiện có.", facts: s => { const sh = MM.sh * M.mmShift(M.U(s, 'mm')); return [["MS hoặc MD dịch chuyển một đoạn", sh.toFixed(2)]]; } },
  pmm: { text: "Fed mua trái phiếu: cung tiền dịch sang phải và lãi suất danh nghĩa giảm.", facts: s => { const q = MM.q0 + MM.sh * M.policyAt(M.U(s, 'policy')).ms; return [["lãi suất", p2(M.md(q))]]; } },
  pinv: { text: "Cầu đầu tư: ở lãi suất thấp hơn, nhiều dự án đáng để vay vốn hơn. Đây là sự di chuyển dọc theo đường cong, từ mức lãi suất được xác định trên thị trường tiền tệ.", facts: () => [['at ' + p2(M.MM_I0), `$${M.inv(M.MM_I0).toFixed(1)} tỉ`], ['at ' + p2(I_LO), `$${M.inv(I_LO).toFixed(1)} tỉ`]] },
  pad: { text: "Đầu tư nhiều hơn (và tiêu dùng nhạy cảm với lãi suất) làm AD dịch sang phải: GDP thực tăng tiến tới mức toàn dụng, và mức giá tăng.", facts: s => { const y = M.eqY(M.AS.s0 * (1 - M.policyAt(M.U(s, 'policy')).ad)); return [["GDP thực", `${y.toFixed(1)} (toàn dụng ${M.AS.yf})`], ["mức giá chung", M.srasP(y).toFixed(1)]]; } },
  rdemand: { text: "Cầu dự trữ của ngân hàng: dốc đứng khi dự trữ khan hiếm, nằm ngang ở mức lãi suất IORB khi dự trữ dồi dào.", facts: () => [["lãi suất IORB", p2(RS.iorb)], ["sau khi cắt giảm", p2(RS.iorb - RS.cut)]] },
  rsupply: { text: "Cung dự trữ: do Fed ấn định, chủ yếu bằng cách mua và bán chứng khoán. Thẳng đứng.", facts: () => [["khan hiếm: lãi suất trước", p2(M.RS_LIM[0])]] },
  admin: { text: "Khi dự trữ dồi dào, Fed ấn định lãi suất bằng các mức lãi suất do mình quy định: lãi suất trên số dư dự trữ (IORB) và lãi suất repo ngược qua đêm (ON RRP) làm mức sàn, nằm trong khoảng mục tiêu (vùng tô bóng).", facts: () => [["biên độ mục tiêu", `${p2(RS.rrp)}–${p2(RS.top)}`], ['IORB', p2(RS.iorb)], ["ON RRP", p2(RS.rrp)], ["sau khi cắt giảm", `−${RS.cut.toFixed(2)} mỗi mức`]] },
  ffr: { text: "Lãi suất quỹ liên bang: nơi cung dự trữ gặp cầu.", facts: () => [["dự trữ khan hiếm", `${p2(M.RS_LIM[2])} to ${p2(M.RS_LIM[1])}`], ["dự trữ dồi dào", `${p2(RS.iorb)}, hoặc ${p2(RS.iorb - RS.cut)} sau khi cắt giảm`]] },
  lfs: { text: "Cung vốn vay: tiết kiệm. Tăng theo lãi suất thực.", facts: () => [["cân bằng trước", `${lfr(M.LF0.r)}, ${LFq(M.LF0.q)} tỉ`]] },
  lfd: { text: "Cầu vốn vay: đi vay để đầu tư và đi vay của chính phủ thâm hụt ngân sách. Thâm hụt làm đường cầu dịch sang phải.", facts: () => [["vay để bù thâm hụt", `${LFq(LF.def)} bn`], ["cân bằng sau", `${lfr(M.LF1.r)}, ${LFq(M.LF1.q)} tỉ`]] },
  lfeq: { text: "Cân bằng: mức lãi suất thực mà tại đó tiết kiệm bằng lượng đi vay.", facts: s => { const e = M.lfEq(LF.def * M.lfShift(M.U(s, 'lf'))); return [["lãi suất thực", lfr(e.r)], ['quantity', `${LFq(e.q)} bn`]]; } },
  crowd: { text: "Hiệu ứng lấn át: lượng đầu tư tư nhân bị bỏ lỡ vì việc chính phủ đi vay làm tăng lãi suất thực.", facts: () => [["vay của khu vực tư nhân trước", `${LFq(M.LF0.q)} bn`], ['after', `${LFq(M.LF_PRIV)} bn`], ["bị lấn át", `${LFq(M.LF0.q - M.LF_PRIV)} bn`]] },
};
