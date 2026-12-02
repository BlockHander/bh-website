// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "kỳ lương này", 'kind'], [["lương gộp", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "tự nguyện, trước thuế" : 'mandatory']), ["<b>lương thực nhận</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["thu nhập chịu thuế", "thuế suất trên số đô la trong bậc"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "$ một tháng", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>lương thực nhận</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "phí bảo hiểm một năm", 'deductible', "không có hóa đơn", `${usd0(M.DED_CROSS)} hóa đơn`, `${usd0(3000)} hóa đơn`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "chi phí của $400 trong 14 ngày", "tính theo lãi suất hằng năm"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["được chi trả bởi", "$ một năm"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>chi phí một năm</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "khoản thanh toán hằng tháng", 'payments', "tổng tiền lãi"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "lợi suất kỳ vọng"], M.ASSETS.map(a => [a.name, a.insured ? "không: được bảo hiểm" : `±${a.risk} điểm`, `${a.ret}%`]));
const pathTable = tbl(["sau năm", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["danh mục 60/40", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "Chương 6", title: "Mục tiêu cá nhân, lập ngân sách và đầu tư", sub: "từ một kỳ lương đến một kế hoạch",
    body: `
      <p class="lede">Các mục tiêu dài hạn của một hộ gia đình, bằng đại học, một ngôi nhà, một khoản hưu trí, một món quà, được chi trả từ tiền lương: sau thuế, sau chi tiêu, và sau khi thời gian đã phát huy tác dụng lên phần tiền tiết kiệm.</p>
      <p>Chương này theo chân một người lao động giả định, Maya, từ phiếu lương đến kế hoạch của cô. Trước hết là những khoản bị trừ khỏi lương trước khi cô nhìn thấy: thuế thu nhập, thuế lương và các phúc lợi cô chọn. Sau đó là cách cô dùng phần còn lại: một ngân sách, bảo hiểm chống lại những tổn thất cô không thể tự gánh, và tiền tiết kiệm được đầu tư cho các mục tiêu còn nhiều thập kỷ nữa.</p>
      <p>Hình cho thấy vì sao thứ tự lại quan trọng. ${ana.name} tiết kiệm ${usd0(M.CMP.per)} mỗi năm từ ${ana.from} đến ${ana.to - 1} tuổi rồi dừng; ${ben.name} tiết kiệm cùng số tiền đó từ ${ben.from} đến ${ben.to - 1} tuổi. Với mức giả định ${pc(M.CMP.rate, 0)} một năm, ${ana.name} bỏ vào ${usd0(M.PUT_IN[0])} và có ${usd0(M.AT65[0])} khi ${M.CMP.end} tuổi; ${ben.name} bỏ vào ${usd0(M.PUT_IN[1])} và có ${usd0(M.AT65[1])}. Mười năm đầu thắng ba mươi năm sau.</p>
      <p>Đây là Đơn vị 5 của AP Business with Personal Finance. Đơn vị này không nằm trong Kỳ thi AP và có thể được dạy sau kỳ thi. Nó có <b>Financial Advisor Project</b>: đóng vai cố vấn cho một hộ gia đình hư cấu, học sinh phân tích thu nhập, thuế, chi tiêu, bảo hiểm và các khoản đầu tư của hộ đó, rồi đề xuất một kế hoạch cho các mục tiêu giáo dục, nhà ở, hưu trí và cho đi của họ.</p>
      <p>Mọi con người, kế hoạch, lãi suất và lợi suất trong chương này đều là giả định trừ khi có nêu nguồn. Không có nội dung nào ở đây là lời khuyên nên mua gì.</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "Mười năm sớm, ba mươi năm muộn",
  },
  {
    kicker: '5.1', title: "Các loại thuế cá nhân phải nộp", sub: "thu nhập, lãi vốn, tiền lương, tài sản, doanh thu bán hàng",
    body: `
      <p class="lede">Cá nhân nộp thuế cho chính phủ liên bang, tiểu bang và địa phương. Các loại thuế và mức thuế khác nhau giữa các tiểu bang.</p>
      <ul>
        <li><b>Thuế thu nhập</b>: một tỷ lệ phần trăm thu nhập nộp cho chính phủ. Với người làm công, một phần mỗi kỳ lương bị <b>khấu trừ tại nguồn</b> và do người sử dụng lao động nộp thay. Mỗi năm một lần, hộ gia đình nộp <b>tờ khai thuế thu nhập</b>: nộp phần còn thiếu hoặc, nếu bị khấu trừ quá nhiều, nhận <b>khoản hoàn thuế</b>. Người làm tự do không có người sử dụng lao động khấu trừ, nên tự nộp thuế, thường theo các kỳ nộp ước tính hằng quý.</li>
        <li><b>Thuế lãi vốn</b>: đánh trên một <b>khoản lãi vốn</b>, tức khoản lợi nhuận khi một tài sản như cổ phiếu hay ngôi nhà được bán với giá cao hơn giá đã mua. Khoản này được kê khai trên cùng tờ khai hằng năm, thường với thuế suất thấp hơn thu nhập: thuế suất liên bang với tài sản nắm giữ trên một năm là ${M.LTCG.join('%, ')}% tùy thu nhập.</li>
        <li><b>Thuế lương</b>: khấu trừ từ tiền lương để tài trợ cho các chương trình bảo hiểm cụ thể của chính phủ (trang sau).</li>
        <li><b>Thuế tài sản</b>: đánh trên giá trị của một ngôi nhà, mảnh đất hoặc, ở một số nơi, một chiếc xe, do quận hoặc thành phố thu. Một ngôi nhà ${usd0(M.PROP.value)} chịu thuế ${pc(M.PROP.rate)} phải nộp ${usd0(M.PROP_TAX)} một năm, nộp mỗi năm, hai lần một năm hoặc hằng tháng (thường qua khoản trả góp thế chấp).</li>
        <li><b>Thuế bán hàng</b>: đánh trên giá món hàng được mua, do cửa hàng thu rồi chuyển cho tiểu bang. Ở mức ${pc(M.SALES.rate, 0)}, một chiếc áo khoác ${usd0(M.SALES.price)} có giá ${usd(M.SALES.price + M.SALES_TAX)}.</li>
      </ul>
      <p>Các tiểu bang khác nhau: một số, như Texas và Florida, không đánh thuế trên tiền lương; một vài tiểu bang, như Oregon và New Hampshire, không có thuế bán hàng của tiểu bang. Nơi một hộ gia đình sinh sống làm thay đổi số thuế họ phải nộp.</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "Năm loại thuế, năm bên thu",
  },
  {
    kicker: '5.1', title: "Thuế lương", sub: "An sinh Xã hội và Medicare",
    body: `
      <p class="lede">Một số <b>thuế lương</b> tài trợ cho các chương trình bảo hiểm cụ thể của chính phủ. Chúng bị khấu trừ từ mỗi kỳ lương, và người sử dụng lao động đóng thêm một nửa tương ứng.</p>
      <p>Ở Hoa Kỳ, các loại lớn nhất là thuế FICA (IRS, 2026):</p>
      <ul>
        <li><b>An sinh Xã hội</b> (Social Security), chi trả các khoản trợ cấp hưu trí, tàn tật và cho người còn sống: ${pc(M.FICA.ss)} tiền lương từ người lao động và ${pc(M.FICA.ss)} từ người sử dụng lao động, trên tiền lương đến một mức giới hạn hằng năm (${usd0(M.FICA.base2026)} vào năm 2026).</li>
        <li><b>Medicare</b>, bảo hiểm y tế chủ yếu cho người từ 65 tuổi trở lên: ${pc(M.FICA.med, 2)} từ mỗi bên, trên toàn bộ tiền lương (cộng thêm ${pc(M.FICA.addMed)} từ người lao động trên phần tiền lương vượt ${usd0(M.FICA.addAt)}).</li>
      </ul>
      <p>Vì vậy một người làm công bị khấu trừ ${pc(M.FICA_EMP, 2)} tiền lương, và người sử dụng lao động đóng thêm ${pc(M.FICA_EMP, 2)} nữa. <b>Bảo hiểm thất nghiệp</b>, chi trả cho người lao động mất việc, được tài trợ bằng thuế lương mà người sử dụng lao động nộp cho chính phủ liên bang và tiểu bang.</p>
      <p>Người <b>làm tự do</b> và nhà thầu độc lập vừa là người lao động vừa là người sử dụng lao động, nên họ tự đóng cả hai phần: ${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}, trên phần lớn thu nhập ròng của họ. Một nhà thầu được báo mức thù lao bằng với người làm công sẽ mang về nhà ít hơn.</p>
      <p>Trên kỳ lương ${usd0(M.GROSS)} của Maya, An sinh Xã hội và Medicare lấy ${usd(M.SS)} và ${usd(M.MED)} (${pc(M.FICA_EMP, 2)} của ${usd0(M.FICA_W)}, không phải của ${usd0(M.GROSS)}: phí bảo hiểm y tế của cô được miễn, như phiếu lương cho thấy).</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "Một nửa từ cô, một nửa từ người sử dụng lao động của cô",
  },
  {
    kicker: '5.1', title: "Thuế thu nhập lũy tiến", sub: "thuế suất biên và thuế suất trung bình",
    body: `
      <p class="lede">Thuế thu nhập liên bang Hoa Kỳ, và một số loại thuế thu nhập của tiểu bang, là loại <b>lũy tiến</b>: hộ gia đình có thu nhập cao hơn chịu thuế suất cao hơn.</p>
      <p>Thu nhập bị đánh thuế theo các <b>bậc</b>. Mỗi mức thuế suất chỉ áp dụng cho số đô la nằm trong bậc của nó. Hình dùng một biểu thuế đơn giản hóa, giả định (biểu thuế liên bang thật có bảy bậc, từ 10% đến 37%, và được điều chỉnh mỗi năm):</p>
      ${bracketTable}
      <p>Thu nhập chịu thuế ${usd0(x1)} phải nộp ${egTax(x1)} = ${usd0(M.taxOn(x1))}. Thu nhập ${usd0(x2)} phải nộp ${egTax(x2)} = ${usd0(M.taxOn(x2))}.</p>
      <ul>
        <li><b>Thuế suất biên</b> là thuế suất trên đồng đô la tiếp theo: ${pc(M.marginal(x1), 0)} ở mức ${usd0(x1)}, ${pc(M.marginal(x2), 0)} ở mức ${usd0(x2)}. Các bậc màu đỏ.</li>
        <li><b>Thuế suất trung bình</b> là tổng số thuế chia cho thu nhập chịu thuế: ${pc(M.avgRate(x1))} và ${pc(M.avgRate(x2))}. Đường cong màu xanh, luôn nằm dưới các bậc.</li>
      </ul>
      <p>Số thuế phải nộp là vùng màu đỏ dưới các bậc đến mức thu nhập đó. Một đợt tăng lương vượt sang bậc cao hơn chỉ làm tăng thuế trên số đô la nằm trên ranh giới đó: kiếm nhiều hơn không bao giờ khiến một hộ gia đình còn lại ít hơn sau thuế thu nhập.</p>
      <p>Số tiền một hộ gia đình phải nộp phụ thuộc vào thu nhập và vào các <b>khoản khấu trừ</b> và <b>tín dụng thuế</b> của họ (trang sau).</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "Mỗi mức thuế suất trên số đô la của riêng nó",
  },
  {
    kicker: '5.1', title: "Khấu trừ và tín dụng thuế", sub: "vì sao hai mức thu nhập có thể phải nộp thuế khác nhau",
    body: `
      <p class="lede">Một <b>khoản khấu trừ thuế</b> làm giảm thu nhập chịu thuế, và do đó giảm số thuế phải nộp. Một <b>tín dụng thuế</b> giảm trực tiếp số thuế phải nộp, từng đô la một.</p>
      <p>Các khoản khấu trừ mà một hộ gia đình có thể đủ điều kiện gồm lãi vay thế chấp mua nhà, các khoản đóng góp vào tài khoản hưu trí, quà tặng từ thiện, thuế tiểu bang và địa phương đã nộp, và một số chi phí y tế. Hầu hết hộ gia đình chọn <b>mức khấu trừ tiêu chuẩn</b> cố định thay vì liệt kê (khấu trừ chi tiết) các khoản này, trừ khi tổng của chúng lớn hơn.</p>
      <p>Tín dụng thuế gồm tín dụng thuế cho trẻ em, tín dụng chăm sóc trẻ em và người phụ thuộc, tín dụng giáo dục cho chi phí đại học, và tín dụng cho những khoản mua cụ thể mà chính phủ muốn khuyến khích.</p>
      <p>Lấy thu nhập chịu thuế ${usd0(M.CR.x)} theo biểu thuế đơn giản hóa: thuế ${usd0(M.taxOn(M.CR.x))}.</p>
      <ul>
        <li>Một <b>khoản khấu trừ</b> ${usd0(M.CR.amt)} (màu xanh) đưa cô xuống mức thu nhập chịu thuế ${usd0(M.CR.x - M.CR.amt)}. Những đô la đó lẽ ra bị đánh thuế theo thuế suất biên của cô, ${pc(M.marginal(M.CR.x), 0)}, nên thuế giảm ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}.</li>
        <li>Một <b>tín dụng thuế</b> ${usd0(M.CR.amt)} (màu đỏ) giữ nguyên thu nhập chịu thuế và trừ thẳng ${usd0(M.CR_CRED)} khỏi số thuế: ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}.</li>
      </ul>
      <p>Một tín dụng thuế có quy mô nhất định có giá trị hơn một khoản khấu trừ cùng quy mô, và một khoản khấu trừ có giá trị hơn với hộ gia đình ở bậc cao hơn. Vì vậy hai hộ có cùng thu nhập có thể phải nộp thuế rất khác nhau.</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "Dọc theo đường cong, hay thẳng xuống",
  },
  {
    kicker: '5.1', title: "Phiếu lương", sub: "lương gộp, các khoản khấu trừ, lương thực nhận",
    body: `
      <p class="lede">Một <b>phiếu lương</b> liệt kê <b>lương gộp</b>, các <b>khoản khấu trừ</b> được trừ từ đó, và <b>lương thực nhận</b>: số tiền mà kỳ lương được chi trả.</p>
      <p><b>Lương gộp</b> là mọi khoản kiếm được trong kỳ lương. Nó có thể đến từ mức lương hằng năm chia theo kỳ lương, số giờ làm nhân với mức lương theo giờ, một khoản đã thỏa thuận theo hợp đồng, hoặc một hình thức khác như hoa hồng. Maya kiếm ${usd0(M.PAY.salary)} một năm, trả hai tuần một lần: ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}.</p>
      ${stubTable}
      <ul>
        <li><b>Các khoản khấu trừ bắt buộc</b> (màu đỏ) do luật yêu cầu và được người sử dụng lao động khấu trừ: thuế thu nhập liên bang, tiểu bang và địa phương, cùng thuế lương. Của cô: ${usd(M.MANDATORY)}.</li>
        <li><b>Các khoản khấu trừ tự nguyện</b> (màu xanh) chi trả cho các phúc lợi cô đã chọn: bảo hiểm y tế, kế hoạch tiết kiệm cho y tế hoặc chăm sóc người phụ thuộc, bảo hiểm nhân thọ, tiết kiệm hưu trí, phí công đoàn. Của cô: ${usd(M.VOLUNTARY)}.</li>
      </ul>
      <p>Một số khoản khấu trừ là <b>trước thuế</b>: phần thu nhập đó không được tính vào thu nhập chịu thuế. Khoản đóng góp 401(k) ${usd0(M.K401)} của cô hiện không bị đánh thuế thu nhập, giúp cô tiết kiệm khoảng ${pc(M.marginal(M.YEAR_TAXABLE), 0)} thuế liên bang cộng ${pc(M.PAY.state, 0)} thuế tiểu bang trên khoản đó, tức ${usd(M.K401_SAVE)}: để dành ${usd0(M.K401)} chỉ làm lương thực nhận của cô giảm ${usd(M.K401 - M.K401_SAVE)}. Đó chính là động lực để tiết kiệm. (Phí bảo hiểm y tế của cô cũng được miễn An sinh Xã hội và Medicare; còn 401(k) thì không.)</p>
      <p><b>Lương thực nhận</b>, ${usd(M.NET)}, bằng ${pc(M.NET / M.GROSS, 0)} lương gộp của cô. Cuối năm, tờ khai của cô tất toán: ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)} đã khấu trừ so với ${usd(M.YEAR_TAX)} phải nộp trên ${usd0(M.YEAR_TAXABLE)} thu nhập chịu thuế (sau mức khấu trừ tiêu chuẩn ${usd0(M.STD)}), một khoản hoàn thuế ${usd(M.REFUND)}.</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "Lương gộp, giảm xuống lương thực nhận",
  },
  {
    kicker: '5.1', title: "Một ngân sách", sub: "lập kế hoạch cho một tháng lương thực nhận",
    body: `
      <p class="lede">Một <b>ngân sách</b> lập kế hoạch chi tiêu và tiết kiệm từ thu nhập <b>ròng</b>, tức số tiền một hộ gia đình thực sự nhận được, chứ không phải lương gộp.</p>
      <p>${M.PAY.periods} kỳ lương ${usd(M.NET)} của Maya cộng lại thành ${usd(M.MONTH_NET)} một tháng (${usd(M.NET)} × ${M.PAY.periods} ÷ 12). Kế hoạch của cô:</p>
      ${budgetTable}
      <ul>
        <li><b>Nhu cầu thiết yếu</b> (tiền thuê nhà, thực phẩm, đi lại, bảo hiểm, trả nợ) đến trước; <b>những thứ mong muốn</b> có thể cắt giảm. Nhu cầu thiết yếu của cô là ${usd0(M.NEEDS)}, chiếm ${pc(M.NEEDS / M.MONTH_NET, 0)} lương thực nhận; những thứ mong muốn là ${usd0(M.WANTS)}.</li>
        <li>Các chi phí <b>cố định</b> (tiền thuê nhà, bảo hiểm, tiền trả nợ vay: ${usd0(M.FIXED)}) giống nhau mỗi tháng; các chi phí <b>biến đổi</b> thì thay đổi, và thường là phần được cắt bớt trong ngân sách.</li>
        <li>Phần còn lại, ${usd(M.SAVE)}, là <b>tiết kiệm</b>, ngoài ${usd0(M.K401)} mỗi kỳ lương đã đi vào 401(k) của cô. Tiết kiệm trước, bằng cách tự động chuyển tiền vào ngày lĩnh lương, giúp số tiền đó không bị tiêu mất.</li>
      </ul>
      <p>Một quy tắc kinh nghiệm phổ biến, <b>50/30/20</b>, dành 50% lương thực nhận cho nhu cầu thiết yếu, 30% cho những thứ mong muốn và 20% cho tiết kiệm. Riêng tiền thuê nhà của Maya đã là ${pc(M.RENT_SHARE, 0)} lương thực nhận, nên nhu cầu thiết yếu của cô vượt xa 50%: ở một thành phố đắt đỏ, quy tắc này là một mốc để so sánh, không phải một điều luật.</p>
      <p>Tiết kiệm đi theo từng lớp: trước hết là một <b>quỹ khẩn cấp</b>, thường bằng 3 đến 6 tháng nhu cầu thiết yếu (${usd0(M.EMERGENCY[0])} đến ${usd0(M.EMERGENCY[1])} với cô), rồi đến các mục tiêu dài hạn ở mục 5.3.</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "Lương thực nhận, được chia ra",
  },
  {
    kicker: '5.2', title: "Rủi ro có thể bảo hiểm", sub: "rủi ro cá nhân, tài sản và trách nhiệm pháp lý",
    body: `
      <p class="lede">Cá nhân đối mặt với các rủi ro tài chính và thể chất: một vụ tai nạn xe gây hư hại tốn kém, một cơn bệnh khiến họ không thể đi làm. Bảo hiểm chuyển một phần rủi ro đó sang công ty bảo hiểm, với một khoản phí.</p>
      <p>Một <b>rủi ro có thể bảo hiểm</b> là một tổn thất tiềm ẩn do ngẫu nhiên, như một tai nạn hoặc một cơn bão, đồng thời <b>định lượng được</b> và <b>dự đoán được bằng thống kê</b>: công ty bảo hiểm có thể ước tính khả năng xảy ra tổn thất và mức chi phí của nó. (Mất tiền vì cá cược hay đầu tư thì không thể bảo hiểm: đó là do lựa chọn, không phải ngẫu nhiên.)</p>
      <p>Hình là một nhóm giả định gồm ${M.POOL.n} tài xế. Mỗi người có ${pc(M.POOL.p, 0)} khả năng chịu tổn thất ${usd0(M.POOL.loss)} trong một năm, nên tổn thất kỳ vọng của mỗi tài xế là ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}. Không ai biết tài xế nào sẽ gặp tai nạn, nhưng trong ${M.POOL.n} người thì khoảng ${M.POOL.n * M.POOL.p} người sẽ gặp. Mỗi người trả phí bảo hiểm ${usd0(M.POOL.premium)}: ${usd0(M.POOL_IN)} thu vào, ${usd0(M.POOL_OUT)} chi trả các yêu cầu bồi thường, còn ${usd0(M.POOL_LEFT)} cho chi phí và lợi nhuận của công ty bảo hiểm. Mỗi tài xế đổi một khoản ${usd0(M.POOL.loss)} bất định lấy một khoản ${usd0(M.POOL.premium)} chắc chắn.</p>
      <p>Rủi ro có thể bảo hiểm gồm ba loại:</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>Rủi ro ${k[0].toUpperCase() + k.slice(1)}</b>: ${d}.</li>`).join('')}
      </ul>
      <p>Rủi ro trách nhiệm pháp lý có thể là lớn nhất: lái xe ẩu làm hư một chiếc xe đang đậu hoặc làm bị thương một người đi bộ khiến người lái xe phải chịu trách nhiệm về tổn thất của người khác.</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "Số đông trả cho số ít",
  },
  {
    kicker: '5.2', title: "Các loại bảo hiểm", sub: "phí bảo hiểm, yêu cầu bồi thường và phạm vi bảo hiểm",
    body: `
      <p class="lede">Bảo hiểm bảo vệ trước tổn thất tài chính từ các rủi ro có thể bảo hiểm. Người mua trả <b>phí bảo hiểm</b> (hằng năm, hai lần một năm hoặc hằng tháng) cho một <b>hợp đồng bảo hiểm</b> với một mức <b>phạm vi bảo hiểm</b> được chọn, và nộp một <b>yêu cầu bồi thường</b> để được hoàn trả sau một tổn thất.</p>
      <ul>
        <li><b>Bảo hiểm y tế</b> hoàn trả chi phí chăm sóc cần thiết về mặt y tế, và trong một số trường hợp là chăm sóc phòng ngừa. Đây thường là một phúc lợi cho người lao động, người sử dụng lao động trả một phần hoặc toàn bộ phí bảo hiểm.</li>
        <li><b>Bảo hiểm xe</b> chi trả thiệt hại cho xe của người mua bảo hiểm và, dưới dạng bảo hiểm trách nhiệm, các thiệt hại và thương tích mà người lái xe gây ra cho người khác.</li>
        <li><b>Bảo hiểm chủ nhà</b> và <b>bảo hiểm người thuê nhà</b> chi trả cho ngôi nhà hoặc đồ đạc trong nhà, và trách nhiệm đối với thương tích của người khác, chẳng hạn một vị khách bị ngã.</li>
        <li><b>Bảo hiểm nhân thọ</b> chi trả một khoản tiền cho những <b>người thụ hưởng</b> được chỉ định khi người được bảo hiểm qua đời, để thay thế thu nhập đã mất, chi trả chi phí cuối đời hoặc đáp ứng nhu cầu tương lai của người phụ thuộc.</li>
        <li><b>Bảo hành mở rộng</b> và hợp đồng dịch vụ cho những món mua đắt tiền, như ô tô và đồ gia dụng, đóng vai trò như một dạng bảo hiểm cho riêng món đồ đó.</li>
      </ul>
      <p>Trong hình, mỗi hợp đồng hiển thị các rủi ro nó bao phủ, màu xanh: cá nhân, tài sản, trách nhiệm pháp lý. Bảo hiểm xe là loại bao phủ cả ba.</p>
      <p>Một số loại bảo hiểm là <b>bắt buộc</b>, và quy định khác nhau tùy tiểu bang và quốc gia. Hầu hết các tiểu bang của Hoa Kỳ yêu cầu bảo hiểm trách nhiệm cho xe, và bên cho vay thế chấp yêu cầu chủ nhà phải bảo hiểm tài sản.</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "Mỗi hợp đồng bao phủ những gì",
  },
  {
    kicker: '5.2', title: "Chọn phạm vi bảo hiểm", sub: "phí bảo hiểm, mức khấu trừ và khả năng chấp nhận rủi ro",
    body: `
      <p class="lede">Một hộ gia đình cần bao nhiêu bảo hiểm phụ thuộc vào các yêu cầu pháp lý, <b>khả năng chấp nhận rủi ro</b> của họ và số <b>người phụ thuộc</b>. Phần lớn, đó là quyết định tự gánh bao nhiêu rủi ro.</p>
      <p><b>Mức khấu trừ</b> (deductible) là số tiền người mua bảo hiểm tự trả cho một tổn thất trước khi công ty bảo hiểm chi trả. Mức khấu trừ cao hơn nghĩa là phí bảo hiểm thấp hơn. Hai gói bảo hiểm y tế giả định (đơn giản hóa: vượt quá mức khấu trừ, gói chi trả toàn bộ):</p>
      ${planTable}
      <p>Khi không có hóa đơn, gói khấu trừ cao rẻ hơn ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))}. Khi có hóa đơn lớn, gói khấu trừ thấp rẻ hơn ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))}. Chúng có chi phí bằng nhau ở mức ${usd0(M.DED_CROSS)} hóa đơn.</p>
      <ul>
        <li>Người có <b>khả năng chấp nhận rủi ro thấp</b> có thể mua bảo hiểm đầy đủ hơn với phí cao hơn để tránh những chi phí bất ngờ về sau.</li>
        <li>Người có <b>khả năng chấp nhận rủi ro cao hơn</b> (và có tiền tiết kiệm để bù) có thể mua ít bảo hiểm hơn hoặc chọn mức khấu trừ cao hơn, biết rằng một tình huống khẩn cấp có thể tốn nhiều hơn từ tiền túi.</li>
        <li>Một hộ gia đình có người phụ thuộc cần nhiều hơn: bảo hiểm y tế gia đình, nhiều xe cần bảo hiểm hơn, thêm bảo hiểm nhân thọ để lo cho họ.</li>
      </ul>
      <p>Phí bảo hiểm giảm khi hành vi ít rủi ro hơn: hồ sơ lái xe sạch làm giảm phí bảo hiểm xe; không hút thuốc làm giảm phí bảo hiểm nhân thọ. Còn khai man trong đơn hoặc làm giả yêu cầu bồi thường là <b>gian lận bảo hiểm</b>, một tội phạm; người bán bảo hiểm trình bày sai về hợp đồng hay quyền lợi cũng vậy.</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "Trả ngay, hay trả nếu nó xảy ra",
  },
  {
    kicker: '5.2', title: "Phòng chống gian lận", sub: "cho vay chèn ép, lừa đảo qua mạng, đánh cắp danh tính",
    body: `
      <p class="lede">Các hộ gia đình đối mặt với rủi ro cá nhân và tài chính từ <b>cho vay chèn ép</b> (lừa dối và chiêu bán hàng hung hăng) và từ <b>gian lận</b>: lừa đảo phishing, đánh cắp danh tính và các trò lừa đảo trực tuyến.</p>
      <p>Một khoản vay chèn ép che giấu chi phí của nó. Ba cách giả định để vay ${usd0(M.LOAN.amt)} trong ${M.LOAN.days} ngày:</p>
      ${loanTable}
      <p>Khoản phí ${usd0(M.LOANS[2].fee)} của khoản vay ngày lương trông nhỏ, nhưng đó là ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} trong hai tuần: ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} một năm. Bị gia hạn hết lần này đến lần khác, phí chồng chất nhanh hơn tốc độ khoản vay được trả.</p>
      <p>Để phòng tránh cho vay chèn ép: <b>so sánh các điều khoản vay</b> từ nhiều nguồn theo lãi suất phần trăm hằng năm (APR), <b>chống lại áp lực</b> phải đồng ý nhanh, và xin tư vấn từ một <b>chuyên viên tư vấn tín dụng phi lợi nhuận</b> trước khi ký.</p>
      <p>Để phòng chống gian lận:</p>
      <ul>
        <li>Đánh giá xem một lời đề nghị có đáng tin không: lợi suất được đảm bảo, giải thưởng đòi nộp phí và thời hạn gấp gáp là các dấu hiệu cảnh báo.</li>
        <li>Đừng chia sẻ thông tin cá nhân hoặc tài chính để đáp lại một cuộc gọi, tin nhắn hay email bạn không mong đợi (<b>phishing</b>); hãy liên hệ công ty qua một số điện thoại bạn biết.</li>
        <li><b>Đóng băng</b> tín dụng của bạn tại ba văn phòng tín dụng (miễn phí theo luật), để không ai có thể mở tài khoản mang tên bạn: <b>đánh cắp danh tính</b>.</li>
        <li>Nếu bị lừa, hãy trình báo và tìm hỗ trợ pháp lý.</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "Cùng $400, ba mức giá",
  },
  {
    kicker: '5.3', title: "Mục tiêu: giáo dục và một ngôi nhà", sub: "chi trả cho đại học, thuê hay mua nhà",
    body: `
      <p class="lede">Các mục tiêu dài hạn thường gồm chi trả cho <b>giáo dục sau trung học</b> (của bản thân hoặc của người phụ thuộc), <b>mua nhà</b>, và tiết kiệm cho <b>hưu trí</b>. Lên kế hoạch từ sớm là điều giúp chúng trở nên khả thi về tài chính.</p>
      <p>Học ở đâu và học gì phụ thuộc vào mục tiêu nghề nghiệp và số tiền có sẵn. Đại học thường được chi trả bằng sự kết hợp của tiền tiết kiệm, khoản vay sinh viên, học bổng, tiền trợ cấp và làm việc bán thời gian trong trường. Một năm giả định:</p>
      ${collegeTable}
      <p>Tiền trợ cấp và học bổng không cần hoàn trả; khoản vay thì phải trả, kèm lãi. <b>Khoản vay sinh viên liên bang</b> có thể có lãi suất thấp hơn và cách trả linh hoạt hơn các khoản vay <b>tư nhân</b>, và một số khoản được <b>trợ cấp lãi suất</b>: chính phủ trả lãi trong lúc sinh viên còn đi học.</p>
      <p>Sống ở đâu, và thuê hay mua nhà, phụ thuộc vào sở thích và tiền bạc. Một ngôi nhà được mua bằng tiền tiết kiệm (<b>khoản trả trước</b>) và một khoản vay <b>thế chấp mua nhà</b> mà người mua phải đủ điều kiện nhận. Khoản trả hằng tháng phụ thuộc vào quy mô khoản vay, thời hạn trả nợ và lãi suất, vốn là lãi suất <b>cố định</b> suốt thời gian vay hoặc <b>điều chỉnh được</b>. Với một ngôi nhà ${usd0(M.HOME.price)} trả trước ${pc(M.HOME.down, 0)}, vay ${usd0(M.LOAN_AMT)} với lãi suất ${pc(M.MORT.eg, 0)}:</p>
      ${mortTable}
      <p>Khoản vay 15 năm tốn thêm ${usd0(M.PAY15 - M.PAY30)} mỗi tháng nhưng tổng lãi ít hơn ${usd0(M.INT30 - M.INT15)}. Mỗi điểm phần trăm của lãi suất làm khoản trả thay đổi khoảng ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)} mỗi tháng với khoản vay 30 năm.</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "Khoản trả và lãi suất",
  },
  {
    kicker: '5.3', title: "Mục tiêu: hưu trí và cho đi", sub: "các nguồn thu nhập hưu trí, tiết kiệm tự động, từ thiện",
    body: `
      <p class="lede">Khi nào nghỉ hưu, và sống ở đâu lúc đó, phụ thuộc vào sở thích, sức khỏe và số tiền có sẵn. Thu nhập hưu trí thường đến từ nhiều nguồn cùng lúc.</p>
      <ul>
        <li><b>An sinh Xã hội</b> (ở Hoa Kỳ): một khoản trợ cấp hằng tháng từ 62 tuổi, càng hoãn lâu càng lớn, đến 70 tuổi.</li>
        <li><b>Các kế hoạch do người sử dụng lao động tài trợ</b> như 401(k), được góp bằng khấu trừ vào lương, thường kèm khoản đóng góp tương ứng từ người sử dụng lao động.</li>
        <li><b>Các khoản đầu tư cá nhân</b>, chẳng hạn tài khoản hưu trí cá nhân (IRA).</li>
        <li><b>Thu nhập tiếp tục</b> từ công việc bán thời gian.</li>
      </ul>
      <p>Cặp vợ chồng giả định trong hình nhận ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}: ${usd0(M.RET_TOTAL)} mỗi tháng so với ${usd0(M.RET_NEED)} chi tiêu. Nếu không có các lớp tiết kiệm, riêng An sinh Xã hội chỉ chi trả được ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}.</p>
      <p>Tiết kiệm bằng ý chí là việc khó. <b>Công nghệ tài chính</b> loại bỏ quyết định đó: <b>khấu trừ vào lương</b> để đóng vào một kế hoạch hưu trí, hoặc <b>chuyển tiền tự động</b>, chẳng hạn ${usd0(M.AUTO.per)} mỗi kỳ lương vào tiết kiệm (${usd0(M.AUTO.per * M.AUTO.periods)} một năm, không để ý).</p>
      <p>Các cặp đôi gộp tài chính với nhau tránh được xung đột bằng cách thảo luận và thống nhất các mục tiêu dài hạn trước khi tiền được dành cho chúng.</p>
      <p><b>Từ thiện</b> cũng là một mục tiêu. Hỗ trợ tổ chức nào, và bằng cách nào (quà tặng một lần, quyên góp định kỳ, hay quà tặng <b>di sản</b> để lại trong di chúc), phụ thuộc vào việc sứ mệnh và tác động của một tổ chức phi lợi nhuận phù hợp với giá trị của người cho đến đâu. Quà tặng cho các tổ chức từ thiện đủ điều kiện cũng có thể được khấu trừ thuế.</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "Thu nhập từ bốn nguồn",
  },
  {
    kicker: '5.3', title: "Tài sản tài chính", sub: "rủi ro và lợi suất kì vọng",
    body: `
      <p class="lede">Tiền tiết kiệm cho các mục tiêu dài hạn có thể được giữ trong nhiều <b>tài sản tài chính</b>, và chúng khác nhau về rủi ro thua lỗ và về lợi suất kỳ vọng. Lợi suất kỳ vọng cao hơn chỉ đi cùng rủi ro cao hơn.</p>
      <ul>
        <li><b>Tài khoản tiết kiệm</b> và <b>chứng chỉ tiền gửi</b> (CD): rủi ro thấp. Tiền gửi được chính phủ liên bang bảo hiểm (FDIC tại ngân hàng, NCUA tại quỹ tín dụng) đến ${usd0(M.FDIC)} cho mỗi người gửi tại mỗi tổ chức, và CD trả lãi suất cố định trong một kỳ hạn cố định. Lợi suất thấp.</li>
        <li><b>Trái phiếu</b>: các khoản cho chính phủ hoặc công ty vay, trả lãi. Trái phiếu chính phủ thuộc loại an toàn nhất.</li>
        <li><b>Cổ phiếu</b>: phần sở hữu trong một công ty. Giá trị cổ phiếu phụ thuộc vào thành công của doanh nghiệp, nên rủi ro cao hơn, với lợi suất kỳ vọng cao hơn.</li>
        <li><b>Quỹ tương hỗ</b>: tiền gộp từ nhiều nhà đầu tư, được đầu tư vào nhiều cổ phiếu và/hoặc trái phiếu.</li>
      </ul>
      ${assetTable}
      <p>Các con số chỉ mang tính minh họa, không phải dữ liệu: điều có thật là thứ tự. Tiết kiệm có bảo hiểm (màu xanh) nằm ở rủi ro bằng không và lợi suất thấp nhất; cổ phiếu của một công ty dao động mạnh nhất. Một quỹ gồm nhiều cổ phiếu kỳ vọng lợi suất gần bằng một cổ phiếu đơn lẻ với biên độ dao động chưa bằng một nửa, dấu hiệu đầu tiên của đa dạng hóa (5.3, trang cuối).</p>
      <p>Mua cổ phiếu hoặc trái phiếu cần một <b>nhà môi giới</b>. <b>Công ty môi giới chiết khấu</b> tính phí thấp hơn và tư vấn ít hơn các công ty <b>dịch vụ trọn gói</b>.</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "Rủi ro so với lợi suất",
  },
  {
    kicker: '5.3', title: "Lãi kép", sub: "vì sao bắt đầu sớm thì thắng",
    body: `
      <p class="lede">Người tiết kiệm bắt đầu từ sớm và giữ tài sản lâu dài kiếm được nhiều hơn, nhờ <b>lãi kép</b>: lợi suất mỗi năm được tính trên lợi suất của mọi năm trước.</p>
      <p>Với mức giả định ${pc(M.CMP.rate, 0)} một năm, số dư tăng theo hệ số 1.07 mỗi năm: ${usd0(1000)} thành ${usd0(1000 * 1.07 ** 10)} sau 10 năm và ${usd0(1000 * 1.07 ** 30)} sau 30 năm. Tăng trưởng lúc đầu chậm và cuối cùng nhanh.</p>
      ${tbl(['', 'saves', "bỏ vào", `có khi ${M.CMP.end} tuổi`], M.SAVERS.map((s, i) => [s.name, `${usd0(M.CMP.per)} một năm, từ ${s.from} đến ${s.to - 1} tuổi`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} dừng ở tuổi ${ana.to}, với ${usd0(M.balance(ana, ana.to))}, và không bỏ thêm gì nữa. Số tiền sinh lãi kép trong ${M.CMP.end - ana.to} năm: ${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}. ${ben.name} bỏ vào gấp ba lần và cuối cùng thua ${usd0(M.AT65[0] - M.AT65[1])}: tiền của anh có ít thời gian hơn để tăng trưởng.</p>
      <p>Một cách kiểm tra nhanh: với lãi suất <i>r</i>% một năm, tiền tăng gấp đôi sau khoảng 72 ÷ <i>r</i> năm (<b>quy tắc 72</b>): ở mức 7%, khoảng cứ mỗi ${+(72 / 7).toFixed(1)} năm.</p>
      <p>Lãi kép cũng tác động ngược lại với người đi vay theo cách tương tự: lãi chưa trả của một khoản nợ cũng sinh lãi.</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "Thời gian làm nên kết quả",
  },
  {
    kicker: '5.3', title: "Điều làm giảm lợi suất", sub: "phí, thuế, lạm phát và thiên kiến",
    body: `
      <p class="lede">Lợi suất <b>danh nghĩa</b> không phải là thứ nhà đầu tư giữ được. Phí, thuế và lạm phát mỗi thứ lấy đi một phần, và thiên kiến của chính nhà đầu tư có thể lấy đi nhiều hơn.</p>
      <ul>
        <li><b>Phí</b>: phí giao dịch mua và bán, phí quản lý quỹ, phí tư vấn chuyên nghiệp. Chúng bị trừ mỗi năm, nên cũng sinh lãi kép. Với ${usd0(M.DRAG.P)} ở mức ${pc(M.DRAG.ret, 0)} trong ${M.DRAG.years} năm, một khoản phí ${pc(M.DRAG.fee, 0)} mỗi năm làm ${usd0(M.D30[0])} giảm còn ${usd0(M.D30[1])}.</li>
        <li><b>Thuế</b> trên tiền lãi, cổ tức và lãi vốn. Nhà đầu tư so sánh xem lợi suất của một tài sản có bị đánh thuế không, và ở mức nào: lãi bị đánh thuế như thu nhập; lãi vốn dài hạn ở mức ${M.LTCG.join(', ')}%; một số tài khoản (như 401(k) hoặc IRA) hoãn hoặc tránh được thuế.</li>
        <li><b>Lạm phát</b> làm giảm sức mua của tiền. Lợi suất <b>thực</b> (đã điều chỉnh theo lạm phát) xấp xỉ lợi suất danh nghĩa trừ lạm phát: (1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}. Sau phí và ${pc(M.DRAG.infl, 0)} lạm phát, ${usd0(M.D30[1])} chỉ mua được bằng ${usd0(M.D30[2])} ngày nay (màu đỏ).</li>
      </ul>
      <p>Nhà đầu tư xem xét cả lợi suất danh nghĩa và lợi suất thực khi chọn tài sản.</p>
      <p>Các <b>thiên kiến hành vi</b> phổ biến cũng làm hại lợi suất. <b>Quá tự tin</b> khiến nhà đầu tư chịu những rủi ro không cần thiết, như đặt cược lớn vào một cổ phiếu. <b>Ác cảm mất mát</b>, cảm thấy một khoản lỗ nặng hơn một khoản lãi bằng nó, khiến họ bán trong lúc suy thoái, chốt luôn khoản lỗ.</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "Danh nghĩa, sau phí, thực",
  },
  {
    kicker: '5.3', title: "Một kế hoạch tiết kiệm và đầu tư", sub: "kỳ hạn đầu tư, khả năng chấp nhận rủi ro, đa dạng hóa",
    body: `
      <p class="lede">Để theo đuổi các mục tiêu dài hạn, một hộ gia đình quyết định cách chia tiền của mình giữa các tài sản tài chính. Họ cân nhắc mỗi mục tiêu sẽ tốn bao nhiêu, mỗi kỳ lương có thể tiết kiệm bao nhiêu, <b>kỳ hạn đầu tư</b> của mình, <b>khả năng chấp nhận rủi ro</b> và lợi suất kỳ vọng của từng tài sản.</p>
      <p>Hình theo dõi ${usd0(10000)} trong 10 năm với các lợi suất giả định, kèm một đợt sụp đổ ở năm thứ 3:</p>
      ${pathTable}
      <ul>
        <li><b>Kỳ hạn đầu tư dài</b> có thể nắm giữ các tài sản rủi ro hơn, lợi suất cao hơn, vì có thời gian chờ chúng phục hồi sau suy thoái: sau 10 năm, quỹ cổ phiếu dẫn đầu.</li>
        <li><b>Kỳ hạn đầu tư ngắn</b> nghiêng về các tài sản an toàn hơn. Tiền cần dùng ở năm thứ ${M.MIX.need} sẽ phải bán ngay sau khi cổ phiếu giảm ${pc(PCT_STOCK_FALL, 0)}.</li>
        <li>Khả năng chấp nhận rủi ro thấp hướng đến tiết kiệm có bảo hiểm và CD với lợi suất thấp hơn; khả năng cao hơn hướng đến cổ phiếu và quỹ tương hỗ.</li>
      </ul>
      <p><b>Đa dạng hóa</b> là phân tán tiền vào các tài sản có rủi ro và lợi suất kỳ vọng khác nhau. Danh mục ${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} chỉ giảm ${pc(PCT_MIX_FALL, 0)} trong đợt sụp đổ và vẫn tăng lên ${usd0(M.PATHS[2][10])}: lợi suất dài hạn cao hơn mà không chịu rủi ro quá mức.</p>
      <p>Nhà đầu tư so sánh kết quả của mình với một <b>chuẩn tham chiếu</b>, như một chỉ số chứng khoán (S&amp;P 500, gồm 500 công ty lớn của Hoa Kỳ) hoặc một chỉ số trái phiếu. Những ai muốn được giúp sẽ chọn một <b>cố vấn tài chính</b> dựa trên giấy phép hành nghề, chứng chỉ (như Certified Financial Planner), trình độ học vấn, kinh nghiệm và chi phí.</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "Qua một đợt sụp đổ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Maya bị khấu trừ trong một năm", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["thuế suất liên bang dài hạn", `${M.LTCG.join(', ')}%`], ["lãi ngắn hạn", "bị đánh thuế như thu nhập"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["giá trị định giá", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["một năm", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}: trên ${t.on}; ${t.who}.`, facts: taxFacts[t.k] }])),
  taxnow: { text: "Loại thuế đến lượt, được nhấc khỏi bệ đỡ.", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `An sinh Xã hội: ${pc(M.FICA.ss)} tiền lương từ người lao động và cùng mức đó từ người sử dụng lao động, đến mức lương tính thuế tối đa; ${pc(2 * M.FICA.ss)} từ người làm tự do.`, facts: () => [["trên kỳ lương của Maya", usd(M.SS)], ["mức lương tính thuế tối đa, 2026", usd0(M.FICA.base2026)]] },
  med: { text: `Medicare: ${pc(M.FICA.med, 2)} từ mỗi bên trên toàn bộ tiền lương; ${pc(2 * M.FICA.med)} từ người làm tự do.`, facts: () => [["trên kỳ lương của Maya", usd(M.MED)], ["thêm trên mức " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "Thuế suất biên: thuế suất trên mỗi đô la thu nhập chịu thuế tiếp theo. Mỗi mức thuế suất chỉ áp dụng trong bậc của nó.", facts: s => [['income', usd0(brx(s))], ["thuế suất biên", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "Thuế suất trung bình: tổng thuế chia cho thu nhập chịu thuế. Nó tăng theo thu nhập, nhưng luôn thấp hơn thuế suất biên cao nhất phải nộp.", facts: s => [['income', usd0(brx(s))], ["tốc độ thay đổi trung bình", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "Số thuế phải nộp: vùng dưới các bậc thuế suất biên, từng bậc một.", facts: s => [["thu nhập chịu thuế", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "Thu nhập chịu thuế: thu nhập sau các khoản khấu trừ trước thuế và mức khấu trừ tiêu chuẩn hoặc khấu trừ chi tiết.", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "Số thuế phải nộp theo biểu thuế đơn giản hóa. Độ dốc của nó là thuế suất biên.", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `Một khoản khấu trừ ${usd0(M.CR.amt)}: thu nhập chịu thuế giảm ${usd0(M.CR.amt)}, nên thuế giảm bằng thuế suất biên nhân với số đó.`, facts: () => [["thuế suất biên", pc(M.marginal(M.CR.x), 0)], ["thuế tiết kiệm được", usd0(M.CR_DED)]] },
  cred: { text: `Một tín dụng thuế ${usd0(M.CR.amt)}: bản thân số thuế giảm ${usd0(M.CR.amt)}.`, facts: () => [["thuế trước", usd0(M.taxOn(M.CR.x))], ["thuế sau", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "Thu nhập chịu thuế và số thuế của cô, trước và sau.", facts: () => [["thu nhập chịu thuế", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "Lương gộp: mọi khoản kiếm được trong kỳ lương, trước bất kỳ khoản khấu trừ nào.", facts: () => [['salary', usd0(M.PAY.salary)], ["kỳ trả lương", M.PAY.periods], ["lương gộp", usd(M.GROSS)]] },
  pre: { text: "Các khoản khấu trừ tự nguyện cô đã chọn, đều trước thuế: được loại khỏi phần thu nhập bị đánh thuế.", facts: () => [['401(k)', usd(M.K401)], ["bảo hiểm y tế", usd(M.HEALTH)], ["thuế thu nhập mà chúng tiết kiệm được", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "Các khoản khấu trừ bắt buộc, được khấu trừ theo luật: thuế thu nhập và thuế lương.", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "Lương thực nhận: phần còn lại sau mọi khoản khấu trừ, số tiền của kỳ lương.", facts: () => [["lương thực nhận", usd(M.NET)], ["tỷ lệ trong lương gộp", pc(M.NET / M.GROSS, 0)], ["một tháng", usd(M.MONTH_NET)]] },
  plan: { text: "Kế hoạch một tháng lương thực nhận của Maya, từng dòng: thiết yếu màu xám, mong muốn màu xanh.", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "Tiết kiệm: phần còn lại sau chi tiêu, và phần mà quy tắc kinh nghiệm sẽ dành ra.", facts: () => [["kế hoạch của cô", usd(M.SAVE)], ["20% lương thực nhận", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "Quy tắc kinh nghiệm 50/30/20 áp dụng cho lương thực nhận của cô.", facts: () => [["thiết yếu, 50%", usd0(M.RULE[0] * M.MONTH_NET)], ["mong muốn, 30%", usd0(M.RULE[1] * M.MONTH_NET)], ["tiết kiệm, 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} tài xế, mỗi người đối mặt với cùng một khả năng nhỏ về một tổn thất lớn.`, facts: () => [["khả năng xảy ra tổn thất", pc(M.POOL.p, 0)], ["mức độ tổn thất", usd0(M.POOL.loss)], ["tổn thất kỳ vọng của mỗi người", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "Những tài xế có tổn thất trong năm nay. Quỹ chung chi trả các yêu cầu bồi thường của họ.", facts: () => [['claims', M.HIT.length], ["đã chi trả", usd0(M.POOL_OUT)]] },
  pool: { text: "Quỹ chung của công ty bảo hiểm: phí bảo hiểm từ tất cả, bồi thường cho số ít. Phần còn lại trang trải chi phí và lợi nhuận.", facts: () => [["phí bảo hiểm thu vào", usd0(M.POOL_IN)], ["bồi thường chi ra", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `Bảo hiểm ${p.name}: ${p.what}. ${p.note[0].toUpperCase() + p.note.slice(1)}.`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "Hợp đồng đến lượt.", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `Khấu trừ thấp: ${usd0(A.prem)} mỗi tháng phí bảo hiểm; cô tự trả ${usd0(A.ded)} đầu tiên của hóa đơn.`, facts: s => [['bills', usd0(dl(s))], ["năm của cô", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `Khấu trừ cao: ${usd0(Bp.prem)} mỗi tháng; cô tự trả ${usd0(Bp.ded)} đầu tiên của hóa đơn.`, facts: s => [['bills', usd0(dl(s))], ["năm của cô", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "Điểm mà hai gói có chi phí bằng nhau. Dưới mức đó khấu trừ cao rẻ hơn; trên mức đó khấu trừ thấp rẻ hơn.", facts: () => [['bills', usd0(M.DED_CROSS)], ["một trong hai gói", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "Hóa đơn y tế năm nay, chuyển từ không có đến lớn.", facts: s => [['bills', usd0(dl(s))], ["gói rẻ hơn", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `phí cố định ${usd0(M.LOANS[i].fee)} cho hai tuần` : `${pc(M.LOANS[i].apr, 0)} một năm`}.`, facts: () => [["chi phí của $400, 14 ngày", usd(M.loanCost(M.LOANS[i]))], ["tính theo lãi suất hằng năm", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `Một khoản thế chấp mua nhà lãi suất cố định ${M.MORT.terms[0]} năm trên ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["tổng tiền lãi", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `Một khoản thế chấp mua nhà lãi suất cố định ${M.MORT.terms[1]} năm trên ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["tổng tiền lãi", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "Lãi suất của khoản vay: càng cao thì mỗi kỳ trả càng lớn.", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}: một nguồn thu nhập hưu trí của cặp vợ chồng.`, facts: () => [["một tháng", usd0(M.RETIRE[i][1])], ["tỷ lệ trong thu nhập", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "Số tiền cặp vợ chồng dự kiến chi mỗi tháng khi nghỉ hưu.", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["còn dư", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `: được bảo hiểm đến ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} điểm`], ["lợi suất kỳ vọng", `${a.ret}%`]] }])),
  asnow: { text: "Tài sản đến lượt.", facts: s => [['asset', asset(s).name], ["lợi suất kỳ vọng", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} tiết kiệm ${usd0(M.CMP.per)} mỗi năm từ ${ana.from} đến ${ana.to - 1} tuổi, rồi để nó tăng trưởng.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["đã bỏ vào", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} tiết kiệm ${usd0(M.CMP.per)} mỗi năm từ ${ben.from} đến ${ben.to - 1} tuổi.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["đã bỏ vào", usd0(M.PUT_IN[1])]] },
  years: { text: "Những năm mỗi người gửi tiền.", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `Lợi suất danh nghĩa: ${pc(M.DRAG.ret, 0)} một năm.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `Sau khoản phí ${pc(M.DRAG.fee, 0)} mỗi năm: ${pc(M.DRAG.ret - M.DRAG.fee, 0)} một năm.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `Sau phí và ${pc(M.DRAG.infl, 0)} lạm phát, tính theo đô la ngày nay: ${pc(M.REAL_RATE, 2)} một năm.`, facts: s => [['year', dt(s).toFixed(0)], ["mua được bằng thứ này ngày nay", usd0(M.growReal(dt(s)))]] },
  stock: { text: "Một quỹ cổ phiếu với các lợi suất giả định, có mức giảm 30% ở năm thứ 3.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "Một quỹ trái phiếu với các lợi suất giả định: thấp hơn, ổn định hơn.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} cổ phiếu và ${pc(1 - M.MIX_W, 0)} trái phiếu, tái cân bằng mỗi năm: một danh mục đa dạng hóa.`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `Kỳ hạn đầu tư ngắn: tiền cần dùng sau năm ${M.MIX.need}, ngay sau đợt giảm.`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
