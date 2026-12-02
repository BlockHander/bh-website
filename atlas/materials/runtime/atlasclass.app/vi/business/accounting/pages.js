// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js, where the hypothetical company's books are built and checked.
import * as M from './model.js';
import { ST } from './world.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const $2 = v => '$' + v.toFixed(2);
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, { dx = 0, dy = 0.4, az = -4, el = 4, dist = 31 } = {}) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const { Y1, Y2, Y3, BS1, BS2, CF2, HH } = M;
const N = M.NAME;
const L = (a, k) => a.find(r => r[0] === k)?.[1];

const startTable = tbl(["chi phí khởi sự", 'kind', 'amount'], M.STARTUP.map(s => [s.what, s.kind === 'one' ? 'one-time' : "chi phí ban đầu", $(s.v)]).concat([["<b>tổng</b>", '', `<b>${$(M.STARTUP_TOTAL)}</b>`]]));
const costTable = tbl(['', 'fixed', 'variable'], [
  ["<b>trực tiếp</b> (giá vốn hàng bán)", `tiền thuê xưởng ${$(M.RENT)} một tháng`, `${M.VAR.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.VC)} một chiếc cốc`],
  ["<b>gián tiếp</b> (chi phí hoạt động)", `${M.OPEX_M.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.OPEX)} một tháng`, "ít: nhiều nhất là phí vận chuyển và phí thẻ"],
]);
const isRow = (n, k, b) => [b ? `<b>${n}</b>` : n, ...[Y1, Y2].map(y => (b ? `<b>${$(y[k])}</b>` : $(y[k])))];
const isTable = tbl(['', "Năm 1", "Năm 2"], [
  isRow("Doanh thu", 'rev', 1), isRow("Giá vốn hàng bán", 'cogs'), isRow("Lợi nhuận gộp", 'gp', 1),
  ...Y2.opex.map(([n], i) => [`&nbsp;&nbsp;${n}`, $(Y1.opex[i][1]), $(Y2.opex[i][1])]), ["&nbsp;&nbsp;phí khởi sự (không lặp lại)", $(Y1.fees), $(Y2.fees)],
  isRow("Chi phí hoạt động", 'opexT'), isRow("Lợi nhuận hoạt động", 'op', 1), isRow("Chi phí lãi vay", 'interest'), isRow("Thu nhập trước thuế", 'pretax', 1),
  isRow(`Thuế (${pc(M.TAX, 0)})`, 'tax'), isRow("Lợi nhuận ròng", 'net', 1)]);
const mTable = tbl(['', "Năm 1", "Năm 2", 'change'], [["biên lợi nhuận gộp", 'gpm'], ["biên lợi nhuận hoạt động", 'opm'], ["biên lợi nhuận ròng", 'npm']].map(([n, k]) => [n, pc(Y1[k]), pc(Y2[k]), `${((Y2[k] - Y1[k]) * 100).toFixed(1)} points`]));
const projTable = tbl(['', "Thực tế Năm 2", "Dự kiến Năm 3", 'basis'], [
  ["số cốc đã bán", Y2.mugs.toLocaleString('en-US'), Y3.mugs.toLocaleString('en-US'), "nghiên cứu thị trường: hai cửa hàng bán sỉ mới"],
  ['price', $(M.PRICE), $(M.PRICE3), "chiến lược định giá"], ['revenue', $(Y2.rev), $(Y3.rev), ''],
  ["giá vốn hàng bán", $(Y2.cogs), $(Y3.cogs), `báo giá của nhà cung cấp: ${$(Y3.vc)} một chiếc cốc; tiền thuê không đổi`],
  ["chi phí hoạt động", $(Y2.opexT), $(Y3.opexT), "lương, marketing, R&D theo kế hoạch"],
  ['interest', $(Y2.interest), $(Y3.interest), "số dư khoản vay nhỏ hơn"], ["lợi nhuận ròng", $(Y2.net), $(Y3.net), `thuế ${pc(M.TAX, 0)}`]]);
const budgetTable = tbl(["ngân sách hằng tháng", 'amount'], [["<b>lương thực nhận dự kiến</b>", `<b>${$(M.NETPAY)}</b>`], ...M.BUDGET.map(([n, v]) => [n, $(v)])]);
const bsRows = (h, k) => [`<b>${h}</b>`, `<b>${$(BS1[k])}</b>`, `<b>${$(BS2[k])}</b>`];
const line = (a, b) => a.map(([n, v], i) => [`&nbsp;&nbsp;${n}`, $(v), $(b[i][1])]);
const bsTable = tbl(['', "cuối Năm 1", "cuối Năm 2"], [
  bsRows("Tài sản ngắn hạn", 'CA'), ...line(BS1.ca, BS2.ca), bsRows("Tài sản dài hạn", 'LA'), ...line(BS1.la, BS2.la), bsRows("Tài sản vô hình", 'IA'), ...line(BS1.ia, BS2.ia),
  bsRows("Tổng tài sản", 'A'),
  bsRows("Nợ ngắn hạn", 'CL'), ...line(BS1.cl, BS2.cl), bsRows("Nợ dài hạn", 'LL'), ...line(BS1.ll, BS2.ll), bsRows("Tổng nợ phải trả", 'L'),
  bsRows("Vốn chủ sở hữu", 'EQ'), ...line(BS1.eq, BS2.eq), ["<b>Nợ phải trả + vốn chủ sở hữu</b>", `<b>${$(BS1.L + BS1.EQ)}</b>`, `<b>${$(BS2.L + BS2.EQ)}</b>`]]);
const nwTable = tbl(['assets', '', 'liabilities', ''], Array.from({ length: Math.max(M.HH_A.length, M.HH_L.length) }, (_, i) => [M.HH_A[i]?.[0] ?? '', M.HH_A[i] ? $(M.HH_A[i][1]) : '', M.HH_L[i]?.[0] ?? '', M.HH_L[i] ? $(M.HH_L[i][1]) : ''])
  .concat([["<b>tổng</b>", `<b>${$(HH.A)}</b>`, "<b>tổng</b>", `<b>${$(HH.L)}</b>`]]));
const cfTable = tbl(["Năm 2", "tiền vào (+) hoặc ra (−)"], [["<b>tiền mặt đầu năm</b>", `<b>${$(M.CASH1)}</b>`], ...M.CFS.map(([n, v]) => [n, (v > 0 ? '+' : '') + $(v)]),
  ["<b>dòng tiền ròng</b>", `<b>${$(CF2.net)}</b>`], ["<b>tiền mặt cuối năm</b>", `<b>${$(M.CASH2)}</b>`]]);
const bridgeTable = tbl(["từ lợi nhuận ròng đến thay đổi tiền mặt", "Năm 2"], M.BRIDGE.map(([n, v], i) => [n, (v > 0 && i ? '+' : '') + $(v)]).concat([["<b>thay đổi tiền mặt</b>", `<b>${$(CF2.net)}</b>`]]));
const S = M.SHARE, Bd = M.BOND;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Tài chính và kế toán doanh nghiệp", sub: "chi phí, vốn và ba báo cáo tài chính",
    body: `
      <p class="lede">Mỗi doanh nghiệp đều vận hành dựa trên những con số mà nó ghi lại. Ba báo cáo tài chính cho biết doanh nghiệp có đang kiếm tiền không, nó đáng giá bao nhiêu và nó có thể trả các hóa đơn hay không.</p>
      <p>Chương này theo dõi một doanh nghiệp giả định từ đồng đô la đầu tiên: <b>${N}</b>, một xưởng gốm hai người làm cốc thủ công và bán với giá ${$(M.PRICE)} mỗi chiếc. Chúng ta cộng lại chi phí mở xưởng, người sáng lập đã trả cho chi phí đó bằng cách nào, và hai năm đầu tiên nó kiếm được, sở hữu, nợ và chi bao nhiêu.</p>
      <p>Hình cho thấy ba báo cáo của Năm 2, lần lượt từng báo cáo một:</p>
      <ul>
        <li><b>báo cáo kết quả hoạt động kinh doanh</b>, doanh thu trừ chi phí trong một kỳ: ${N} đạt lợi nhuận ròng ${$(Y2.net)};</li>
        <li><b>bảng cân đối kế toán</b>, một ảnh chụp nhanh về những gì nó sở hữu so với những gì nó nợ: tài sản ${$(BS2.A)}, bằng nợ phải trả ${$(BS2.L)} cộng vốn chủ sở hữu ${$(BS2.EQ)};</li>
        <li><b>báo cáo lưu chuyển tiền tệ</b>, dòng tiền vào và ra trong kỳ: tiền mặt của nó giảm ${$(-CF2.net)} trong chính năm mà nó có khoản lợi nhuận đó.</li>
      </ul>
      <p>Dòng cuối cùng là lời cảnh báo của chương: lợi nhuận và tiền mặt không phải là một. Dọc đường là chi phí khởi sự và vận hành một doanh nghiệp, điểm hòa vốn, nguồn vốn tài chính đến từ đâu và người cho vay cùng nhà đầu tư kiếm được gì, biên lợi nhuận, ngân sách và giá trị ròng của hộ gia đình, và vì sao sổ sách trung thực lại quan trọng.</p>
      <p>Đây là Unit 3, Phần 2, của AP Business with Personal Finance. Toàn bộ Unit 3 chiếm 25–35% phần trắc nghiệm của bài thi, và câu hỏi tự luận Business Decision của bài thi yêu cầu bạn vận dụng các tiêu chí tài chính rút ra từ những báo cáo này.</p>`,
    cam: cam('cover', { dy: 0.2, dist: 64, el: 6 }), lit: 'is', look: {}, scene: 'cover',
    fig: "Ba báo cáo, một doanh nghiệp",
  },
  {
    kicker: '3.3', title: "Vì sao doanh nghiệp theo dõi tiền bạc", sub: "giao dịch và phương trình kế toán",
    body: `
      <p class="lede">Doanh nghiệp mua tài nguyên, nhận tiền thanh toán từ khách hàng, phân phối lợi nhuận cho chủ sở hữu, tiết kiệm và vay mượn. Mỗi <b>giao dịch tài chính</b> như vậy đều thay đổi những gì doanh nghiệp sở hữu, những gì nó nợ, hoặc giá trị của nó đối với chủ sở hữu.</p>
      <ul>
        <li><b>Tài sản</b>: mọi thứ có giá trị mà doanh nghiệp sở hữu, từ tiền mặt đến một cái lò nung.</li>
        <li><b>Nợ phải trả</b>: những gì nó nợ người khác, chẳng hạn một khoản vay hoặc một hóa đơn chưa thanh toán.</li>
        <li><b>Vốn chủ sở hữu</b>: giá trị của doanh nghiệp đối với chủ sở hữu, phần còn lại nếu bán hết mọi tài sản và trả hết mọi khoản nợ.</li>
      </ul>
      <p>Ba thứ này gắn chặt với nhau: <b>tài sản = nợ phải trả + vốn chủ sở hữu</b>. Hình ghi lại những giao dịch đầu tiên của ${N}. Cổ phần bán cho người sáng lập và một nhà đầu tư làm tăng tiền mặt và vốn chủ sở hữu cùng lúc; một khoản vay làm tăng tiền mặt và nợ phải trả; mua thiết bị bằng tiền mặt đổi một tài sản lấy tài sản khác; đất sét mua chịu làm tăng hàng tồn kho và một khoản nợ nhà cung cấp; một tháng có lãi làm tăng tiền mặt và vốn chủ sở hữu. Sau mỗi giao dịch, hai vế vẫn cân bằng, kết thúc ở ${$(M.LEDGER.at(-1)[0])} = ${$(M.LEDGER.at(-1)[1])} + ${$(M.LEDGER.at(-1)[2])}.</p>
      <p>Doanh nghiệp ghi lại <b>mọi</b> giao dịch của mình và tổng hợp chúng thành các báo cáo và báo cáo tài chính. Những báo cáo này được dùng để theo dõi sức khỏe tài chính của doanh nghiệp, định hướng quyết định, cung cấp thông tin chính xác cho cổ đông, nhà đầu tư và bên cho vay, và tuân thủ luật pháp cùng quy định báo cáo. <b>Các nguyên tắc kế toán được chấp nhận chung (GAAP)</b> yêu cầu các công ty cổ phần bán cổ phiếu ra công chúng phải công bố nhất quán mọi thông tin tài chính tích cực và tiêu cực, cho từng kỳ báo cáo: thường là mỗi quý (ba tháng) hoặc mỗi năm.</p>
      <p>Người tiêu dùng cũng có giao dịch (nhận thu nhập, mua sắm, tiết kiệm, vay mượn) làm thay đổi tài sản, nợ phải trả và <b>giá trị ròng</b> của chính họ. Không ai yêu cầu họ ghi lại, nhưng một hệ thống có tổ chức, chẳng hạn một <b>ngân sách</b>, giúp họ theo dõi tài chính và đưa ra quyết định phù hợp với mục tiêu của mình.</p>`,
    cam: cam('ledger', { dx: -0.6, dy: 0.8, dist: 44 }), lit: 'equals', look: {}, scene: 'ledger',
    fig: "Tài sản = nợ phải trả + vốn chủ sở hữu",
  },
  {
    kicker: '3.3', title: "Bộ phận kế toán và bộ phận tài chính", sub: "ai chuẩn bị các con số và ai dùng chúng",
    body: `
      <p class="lede"><b>Bộ phận kế toán</b> xác định và ghi lại mọi giao dịch tài chính trong một kỳ và lập các báo cáo tài chính. Công việc của nó phục vụ hai nhóm đối tượng.</p>
      <ul>
        <li><b>Kế toán quản trị</b> cung cấp thông tin và phân tích tài chính cho các nhà quản lý và các bên liên quan <b>nội bộ</b> khác, để lập kế hoạch và ra quyết định: mỗi sản phẩm tốn bao nhiêu để làm ra, dòng sản phẩm nào có lãi, tháng này so với ngân sách ra sao.</li>
        <li><b>Kế toán tài chính</b> cung cấp thông tin và phân tích tài chính chủ yếu cho các bên liên quan <b>bên ngoài</b>: cổ đông, nhà đầu tư và bên cho vay, những người xem các báo cáo đã công bố.</li>
      </ul>
      <p><b>Bộ phận tài chính</b> phân tích dữ liệu mà các kế toán viên tổng hợp và đề xuất chiến lược để duy trì hoặc cải thiện hiệu quả tài chính của doanh nghiệp: cách tài trợ cho tăng trưởng, giữ bao nhiêu tiền mặt, cắt giảm chi phí nào. Kế toán nhìn lại những gì đã xảy ra; tài chính dùng nó để lập kế hoạch cho những gì tiếp theo.</p>
      <p>Ở một xưởng hai người như ${N}, một chủ sở hữu làm tất cả những việc này, cùng một nhân viên kế toán hoặc một kế toán bên ngoài vào mùa thuế. Một tập đoàn lớn có cả những bộ phận riêng cho từng việc.</p>
      <p>Các hộ gia đình cũng có nhu cầu tương tự ở quy mô nhỏ hơn. Người tiêu dùng có thể thuê <b>cố vấn tài chính</b> hoặc <b>kế toán viên</b> để giúp lập kế hoạch và quyết định tài chính cũng như khai thuế.</p>`,
    cam: cam('depts', { dx: -1.8, dy: -0.4, dist: 58 }), lit: 'acct', look: {}, scene: 'depts',
    fig: "Từ giao dịch đến báo cáo đến người dùng",
  },
  {
    kicker: '3.4', title: "Chi phí khởi sự", sub: "cần gì để mở cửa",
    body: `
      <p class="lede"><b>Chi phí khởi sự</b> là các khoản chi một lần để khởi động một doanh nghiệp hoặc sản phẩm mới, cộng với các chi phí ban đầu để thiết lập nó.</p>
      <ul>
        <li><b>Các khoản chi một lần</b> gồm phí pháp lý, phí thành lập công ty và cấp phép, và trong một số trường hợp là mua thiết bị (màu đỏ trong hình).</li>
        <li><b>Các chi phí ban đầu</b> gồm chi phí mặt bằng (tiền thuê), nghiên cứu và phát triển, marketing, bảo hiểm, và sản xuất hoặc mua hàng tồn kho đầu tiên (màu xanh). Tất cả những khoản này trở thành chi phí <b>thường xuyên</b> một khi doanh nghiệp bắt đầu hoạt động.</li>
      </ul>
      <p>Người sáng lập ${N} đã liệt kê các khoản của mình trước khi ký hợp đồng thuê:</p>
      ${startTable}
      <p>Đó là ${$(M.ONE_TIME)} chi một lần và ${$(M.INITIAL)} chi phí ban đầu: ${$(M.STARTUP_TOTAL)} trước khi bán chiếc cốc đầu tiên. Một phần dùng để mua những thứ xưởng giữ lại (lò nung, nhãn hiệu, đất sét trên kệ), sẽ xuất hiện trên bảng cân đối kế toán như tài sản; phần còn lại được chi hết và trở thành một phần chi phí của năm đầu tiên.</p>`,
    cam: cam('startup', { dy: 0.5, dist: 50 }), lit: 'onetime', look: {}, scene: 'startup',
    fig: "Chi phí khởi sự, cộng lại",
  },
  {
    kicker: '3.4', title: "Chi phí thường xuyên", sub: "trực tiếp hay gián tiếp, cố định hay biến đổi",
    body: `
      <p class="lede">Khi đã mở cửa, doanh nghiệp phải trả <b>chi phí thường xuyên</b>, và phân loại chúng theo hai cách.</p>
      <ul>
        <li><b>Chi phí trực tiếp</b> gắn với việc sản xuất hoặc cung cấp những hàng hóa hay dịch vụ cụ thể. <b>Chi phí gián tiếp</b>, còn gọi là <b>chi phí hoạt động</b>, là chi phí để vận hành doanh nghiệp.</li>
        <li><b>Chi phí cố định</b> không thay đổi theo mức sản xuất hay dịch vụ. <b>Chi phí biến đổi</b> tăng khi sản xuất hay dịch vụ tăng.</li>
      </ul>
      <p>Doanh nghiệp sản xuất hàng hóa gọi chi phí trực tiếp của mình là <b>giá vốn hàng bán (COGS)</b>: nguyên liệu thô, vật tư sản xuất, tiền lương và phúc lợi của công nhân sản xuất, và chi phí vận hành cơ sở sản xuất. COGS có thể cố định hoặc biến đổi: tiền thuê nhà máy là cố định, nguyên liệu thô là biến đổi. Doanh nghiệp cung cấp dịch vụ gọi chi phí trực tiếp của mình là <b>giá vốn dịch vụ</b>: lao động trực tiếp, đi lại và vật liệu dùng để cung cấp dịch vụ.</p>
      ${costTable}
      <p>Chi phí hoạt động (mặt bằng, lương và phúc lợi văn phòng và bán hàng, marketing và quảng cáo, vật tư, tiện ích, bảo trì, bảo hiểm) thường là cố định. Trong hình, chi phí cố định của ${N} giữ ở mức ${$(M.FIXED)} một tháng trong khi tổng chi phí tăng ${$(M.VC)} với mỗi chiếc cốc.</p>
      <p><b>Bảo hiểm</b> bảo vệ doanh nghiệp và người tiêu dùng trước những tổn thất tài chính do tai nạn, thương tích hoặc thiệt hại tài sản. Một số loại bảo hiểm là bắt buộc, chẳng hạn <b>bồi thường cho người lao động</b>, mà luật của các bang yêu cầu hầu hết người sử dụng lao động phải có; phần lớn còn lại là tùy chọn. Doanh nghiệp và người tiêu dùng khác nhau ở mức rủi ro họ sẵn sàng chấp nhận và số tiền họ chịu trả để giảm rủi ro.</p>`,
    cam: cam('costs', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'tc', look: {}, scene: 'costs',
    fig: "Chi phí cố định và biến đổi",
  },
  {
    kicker: '3.5', title: "Hòa vốn", sub: "và vì sao doanh nghiệp mới tìm kiếm vốn",
    body: `
      <p class="lede">Nhiều doanh nhân lúc đầu trả cho việc khởi sự bằng <b>bootstrapping</b> (tự bỏ tiền tiết kiệm của mình), vay ngân hàng cá nhân hoặc dùng tín dụng cá nhân. Như vậy có đủ hay không phụ thuộc vào hai con số: chi phí khởi sự, và thời gian cần để <b>hòa vốn</b>.</p>
      <p>Doanh nghiệp hòa vốn khi trong một kỳ nó bán vừa đủ để trang trải toàn bộ chi phí của kỳ đó. Mỗi chiếc cốc bán với giá ${$(M.PRICE)} và có chi phí biến đổi ${$(M.VC)}, nên còn lại ${$(M.CM)} để đóng góp vào chi phí cố định ${$(M.FIXED)} một tháng:</p>
      <p class="eq">sản lượng hòa vốn = chi phí cố định ÷ (giá − chi phí biến đổi trên mỗi đơn vị) = ${$(M.FIXED)} ÷ ${$(M.CM)} = <b>${M.BE} chiếc cốc một tháng</b></p>
      <p>Dưới ${M.BE} chiếc cốc, xưởng lỗ (màu đỏ trong hình); trên mức đó, mỗi chiếc cốc thêm mang lại ${$(M.CM)} lợi nhuận (màu xanh).</p>
      <p>Một doanh nhân so sánh số tiền cá nhân với nhu cầu ban đầu của doanh nghiệp, và tìm kiếm <b>vốn tài chính bên ngoài</b> (tiền từ người khác) nếu không thể trả chi phí khởi sự cùng chi phí hoạt động đủ lâu để đạt điểm hòa vốn. Người sáng lập ${N} có ${$(M.OWNER)} tiền tiết kiệm so với ${$(M.STARTUP_TOTAL)} chi phí khởi sự, thiếu ${$(M.SHORT)} trước cả khi hoạt động được một tháng.</p>
      <p>Các doanh nghiệp <b>đã hoạt động ổn định</b> cũng tìm kiếm vốn: để phát triển sản phẩm mới, thay thế tài sản cố định, và tăng sản lượng bán cùng doanh thu. Doanh nghiệp mới và doanh nghiệp lâu năm đều đi vay để quản lý <b>dòng tiền</b>, vì doanh thu có thể về không đều trong khi chi phí lúc nào cũng phải trả.</p>`,
    cam: cam('breakeven', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'be', look: {}, scene: 'breakeven',
    fig: "Doanh thu gặp tổng chi phí",
  },
  {
    kicker: '3.5', title: "Khoản vay và vốn cổ phần", sub: "vốn tài chính đến từ đâu",
    body: `
      <p class="lede">Phần lớn vốn tài chính là <b>khoản vay</b> hoặc <b>tài trợ bằng vốn cổ phần</b>.</p>
      <ul>
        <li>Một <b>khoản vay kinh doanh</b>, giống như khoản vay cá nhân, phải được hoàn trả kèm lãi. Lãi là một chi phí kinh doanh, và lãi suất cao hơn hay khoản vay lớn hơn làm tăng chi phí vay.</li>
        <li><b>Tài trợ bằng vốn cổ phần</b> nghĩa là phát hành (bán) các <b>cổ phần</b> sở hữu. Doanh nghiệp nhường một phần quyền kiểm soát các quyết định và một phần lợi nhuận tương lai cho các nhà đầu tư, những người trở thành đồng sở hữu.</li>
      </ul>
      <p>Ai có thể cung cấp loại nào phụ thuộc vào tuổi đời của doanh nghiệp:</p>
      <ul>
        <li><b>Doanh nghiệp mới</b>, thường dưới hai năm tuổi, thường vay từ bạn bè và gia đình của chủ sở hữu, hoặc bán cổ phần cho bạn bè, gia đình hay nhà đầu tư bên ngoài.</li>
        <li><b>Doanh nghiệp đã hoạt động ổn định</b>, thường ít nhất hai năm tuổi, có doanh thu đã được chứng minh và khả năng trả nợ, có thể vay ngân hàng kinh doanh.</li>
        <li><b>Các công ty cổ phần</b> có thể phát hành <b>trái phiếu</b> hoặc <b>cổ phiếu</b>. Trái phiếu là khoản vay từ một nhà đầu tư cho doanh nghiệp. Một cổ phiếu là một phần quyền sở hữu, có thể được bán riêng tư hoặc công khai.</li>
      </ul>
      <p>${N} cần ${$(M.NEED)}: ${$(M.STARTUP_TOTAL)} chi phí khởi sự và một khoản dự trữ tiền mặt ${$(M.RESERVE)} để trụ cho đến khi doanh số vượt điểm hòa vốn. Người sáng lập bỏ ${$(M.OWNER)} tiền tiết kiệm của mình để lấy cổ phần; một nhà đầu tư thiên thần trả ${$(M.INVESTOR)} để lấy ${pc(M.STAKE, 0)} cổ phần; và dì của người sáng lập cho vay ${$(M.LOAN)} với lãi suất ${pc(M.RATE, 0)} một năm, trong đó ${$(M.REPAY)} được trả vào cuối mỗi năm. Ngân hàng chưa phải là một lựa chọn: xưởng chưa có lịch sử doanh thu.</p>`,
    cam: cam('capital', { dy: 0.4, dist: 50 }), lit: 'investor', look: {}, scene: 'capital',
    fig: "Khởi sự cần gì, và ai đã trả",
  },
  {
    kicker: '3.5', title: "Bên cho vay và nhà đầu tư nhận được gì", sub: "thu nhập, lãi vốn, tỷ suất sinh lời và rủi ro",
    body: `
      <p class="lede">Đổi lại vốn của mình, bên cho vay và nhà đầu tư nhận được <b>tài sản tài chính</b>: các khoản vay (gồm cả trái phiếu) hoặc cổ phiếu. Chúng có thể được bán lại cho người khác trên một <b>thị trường thứ cấp</b>.</p>
      <ul>
        <li><b>Bên cho vay</b> nhận lãi. Một trái phiếu trả lãi cho bất kỳ ai nắm giữ nó; một người tiêu dùng mua trái phiếu doanh nghiệp trên thị trường thứ cấp trở thành bên cho vay của doanh nghiệp đó.</li>
        <li><b>Nhà đầu tư</b> có thể nhận <b>cổ tức</b>, phần lợi nhuận của họ, dù một số công ty tái đầu tư thu nhập thay vì trả cổ tức. Một người tiêu dùng mua một cổ phiếu trên thị trường thứ cấp trở thành cổ đông.</li>
        <li>Bán một tài sản với giá cao hơn giá đã trả mang lại <b>lãi vốn</b>. Giá trái phiếu và cổ phiếu biến động theo hiệu quả hoạt động của doanh nghiệp, nhu cầu của nhà đầu tư và các lực lượng PESTEL.</li>
      </ul>
      <p class="eq">tỷ suất sinh lời hằng năm = (thu nhập + lãi vốn) ÷ giá đã trả</p>
      <p>Một cổ phiếu mua với giá ${$2(S.buy)} trả cổ tức ${$2(S.div)} và được bán một năm sau với giá ${$2(S.sell)} (hình, giả định): (${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = <b>${pc(S.ret)}</b>. Một trái phiếu ${$(Bd.face)} trả lãi ${pc(Bd.coupon, 0)}, mua với giá ${$(Bd.buy)} và bán với giá ${$(Bd.sell)}: (${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = <b>${pc(Bd.ret)}</b>. Một cổ phiếu mua với giá ${$2(M.SHARE_LOSS.buy)}, không trả gì và giảm xuống ${$2(M.SHARE_LOSS.sell)}, có tỷ suất sinh lời <b>${pc(M.SHARE_LOSS.ret)}</b>.</p>
      <p>Cả hai đều có nguy cơ thua lỗ nếu doanh nghiệp làm ăn kém. Bên cho vay thua lỗ nếu doanh nghiệp không thể trả lãi hoặc hoàn trả gốc; nhà đầu tư mất cổ tức và giá trị cổ phiếu khi lợi nhuận giảm, và có thể mất toàn bộ phần vốn góp nếu doanh nghiệp đóng cửa. Mỗi người có <b>mức chấp nhận rủi ro</b> khác nhau: có người tài trợ cho những ý tưởng rủi ro, chưa được kiểm chứng, người khác thì thận trọng. Ai cũng kỳ vọng <b>tỷ suất sinh lời cao hơn cho tài sản rủi ro hơn</b>, đó là lý do vốn cổ phần trong một công ty khởi nghiệp phải hứa hẹn nhiều hơn hẳn một khoản vay cho một công ty đã ổn định.</p>`,
    cam: cam('returns', { dx: -2.2, dy: 0.2, dist: 70 }), lit: 'rets', look: {}, scene: 'returns',
    fig: "Lợi suất một năm của một cổ phiếu",
  },
  {
    kicker: '3.5', title: "Buổi thuyết trình gọi vốn", sub: "thuyết phục bên cho vay và nhà đầu tư",
    body: `
      <p class="lede">Bên cho vay và nhà đầu tư thường yêu cầu một <b>kế hoạch kinh doanh</b> trước khi tài trợ: đề xuất giá trị, nghiên cứu thị trường, chiến lược marketing và các dự báo tài chính biện minh cho một yêu cầu cụ thể, tỷ suất sinh lời và mức rủi ro. Sau đó chủ sở hữu cô đọng nó thành một bài <b>pitch</b> trau chuốt.</p>
      <p>Một yêu cầu dễ thành công hơn khi doanh nghiệp cho thấy bằng chứng về <b>mức độ phù hợp giữa sản phẩm và thị trường</b> (khách hàng muốn thứ nó làm ra) và có cơ sở cho các dự báo của mình. Bên tài trợ thích rủi ro thấp hơn và lợi nhuận dự kiến cao hơn. Họ cũng cân nhắc trình độ của đội ngũ lãnh đạo và việc đề xuất giá trị cùng sứ mệnh của doanh nghiệp có phù hợp với mục tiêu của chính họ hay không.</p>
      <p>Với một doanh nghiệp <b>đã hoạt động ổn định</b>, bên cho vay và nhà đầu tư dựa vào các báo cáo và dự báo tài chính của nó, cùng dữ liệu ngành bên ngoài, để ước tính <b>định giá kinh tế</b>: doanh nghiệp, và do đó một phần cổ phần của nó, đáng giá bao nhiêu, và liệu nó có thể trả một khoản vay hay không.</p>
      <p>Nhà đầu tư của ${N} đã trả ${$(M.INVESTOR)} để lấy ${pc(M.STAKE, 0)} cổ phần. Mức giá đó định giá cả xưởng, sau khoản đầu tư, ở mức ${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = <b>${$(M.POST)}</b>, cao hơn nhiều so với ${$(M.STOCK)} đã góp vào cổ phần. Phần chênh lệch là điều nhà đầu tư tin rằng tay nghề, thiết kế và những khách hàng đầu tiên của người sáng lập sẽ đáng giá.</p>`,
    cam: cam('pitch', { dx: -1.8, dist: 64 }), lit: 'stake', look: {}, scene: 'pitch',
    fig: "Kế hoạch, và phần vốn góp hàm ý điều gì",
  },
  {
    kicker: '3.6', title: "Báo cáo kết quả hoạt động kinh doanh", sub: "doanh thu, chi phí và dòng cuối cùng",
    body: `
      <p class="lede"><b>Báo cáo kết quả hoạt động kinh doanh</b>, hay <b>báo cáo lãi lỗ</b>, so sánh tổng doanh thu của doanh nghiệp với tổng chi phí trong một kỳ để tìm ra lợi nhuận hoặc khoản lỗ ròng. Nó thường trình bày nhiều kỳ cạnh nhau để so sánh.</p>
      ${isTable}
      <ul>
        <li><b>Doanh thu</b>: thu nhập từ các hoạt động cốt lõi của doanh nghiệp, tức doanh số bán hàng hóa và dịch vụ.</li>
        <li><b>Lợi nhuận gộp</b> = doanh thu − giá vốn hàng bán: lợi nhuận sau khi chỉ trừ các chi phí sản xuất trực tiếp.</li>
        <li><b>Chi phí hoạt động</b> là các chi phí gián tiếp, được nhóm thành chi phí bán hàng (quảng cáo, lương nhân viên bán hàng) và chi phí quản lý chung (lương văn phòng, tiền thuê văn phòng, bảo hiểm). Nghiên cứu và phát triển cũng được tính vào.</li>
        <li><b>Lợi nhuận hoạt động</b> = lợi nhuận gộp − chi phí hoạt động: thu nhập trước lãi vay và thuế.</li>
        <li><b>Chi phí lãi vay</b> là chi phí đi vay, qua các khoản vay hoặc trái phiếu. <b>Thu nhập trước thuế</b> = lợi nhuận hoạt động − chi phí lãi vay.</li>
        <li>Nếu thu nhập trước thuế là số dương, doanh nghiệp phải nộp <b>thuế</b> trên đó (ở đây giả định là ${pc(M.TAX, 0)}).</li>
        <li><b>Lợi nhuận ròng</b> (thu nhập sau thuế) = thu nhập trước thuế − thuế: <b>dòng cuối cùng</b>, phần chủ sở hữu kiếm được trong kỳ.</li>
      </ul>
      <p>Báo cáo cũng nêu riêng lãi vay, thuế và các chi phí <b>không lặp lại</b>, chẳng hạn ${$(M.FEES)} phí khởi sự của ${N} trong Năm 1, sẽ không phát sinh nữa.</p>`,
    cam: cam('income', { dx: 0.6, dy: 0.3, dist: 52 }), lit: 'net', look: {}, scene: 'income',
    fig: "Từ doanh thu đến dòng cuối cùng",
  },
  {
    kicker: '3.6', title: "Biên lợi nhuận", sub: "đánh giá hiệu quả từ báo cáo kết quả hoạt động kinh doanh",
    body: `
      <p class="lede">Các nhà quản lý, chủ sở hữu, bên cho vay và nhà đầu tư dùng báo cáo kết quả hoạt động kinh doanh để theo dõi xu hướng doanh thu và chi phí, đánh giá khả năng sinh lời, và quyết định cách cải thiện nó. Ba biên lợi nhuận đặt từng loại lợi nhuận trên doanh thu.</p>
      <ul>
        <li><b>Biên lợi nhuận gộp</b> = lợi nhuận gộp ÷ doanh thu: doanh nghiệp định giá và quản lý chi phí trực tiếp tốt đến mức nào.</li>
        <li><b>Biên lợi nhuận hoạt động</b> = lợi nhuận hoạt động ÷ doanh thu: doanh nghiệp làm marketing và bán hàng, vận hành hành chính và kiểm soát chi phí hoạt động tốt đến mức nào.</li>
        <li><b>Biên lợi nhuận ròng</b> = lợi nhuận ròng ÷ doanh thu: khả năng sinh lời tổng thể, phần doanh thu chảy đến chủ sở hữu dưới dạng thu nhập.</li>
      </ul>
      ${mTable}
      <p>Biên lợi nhuận gộp của Năm 2 tăng dù đất sét đắt hơn ${$(Y2.vc - Y1.vc)} mỗi chiếc cốc, vì tiền thuê xưởng cố định được chia cho nhiều chiếc cốc hơn. Biên lợi nhuận ròng tăng từ ${pc(Y1.npm)} lên ${pc(Y2.npm)}, nhờ phí khởi sự một lần đã chấm dứt. Các biên lợi nhuận được <b>đối chiếu chuẩn</b> với dự báo, kết quả quá khứ và đối thủ cạnh tranh, để đánh giá doanh nghiệp có đạt kỳ vọng hay không.</p>
      <p>Mọi thay đổi đều có thể đo bằng <b>phần trăm thay đổi</b>:</p>
      <p class="eq">phần trăm thay đổi = (giá trị hiện tại − giá trị ban đầu) ÷ giá trị ban đầu × 100</p>
      <p>Doanh thu của ${N} tăng (${$(Y2.rev)} − ${$(Y1.rev)}) ÷ ${$(Y1.rev)} × 100 = <b>${M.CHG.rev.toFixed(1)}%</b>; lợi nhuận ròng của nó tăng ${M.CHG.net.toFixed(0)}%, từ ${$(Y1.net)} lên ${$(Y2.net)}.</p>`,
    cam: cam('margins', { dx: -0.4, dy: 0.2, dist: 46 }), lit: 'my2', look: {}, scene: 'margins',
    fig: "Ba biên lợi nhuận, hai năm",
  },
  {
    kicker: '3.6', title: "Ngân sách và dự báo", sub: "lập kế hoạch cho thu nhập và chi phí",
    body: `
      <p class="lede">Doanh nghiệp và người tiêu dùng đều đối mặt với sự bất định tài chính: thu nhập và chi phí thay đổi theo nhu cầu và mong muốn thay đổi, cạnh tranh và các lực lượng PESTEL. Lập kế hoạch giúp cả hai đạt được mục tiêu.</p>
      <p>Doanh nghiệp lập <b>báo cáo kết quả hoạt động kinh doanh dự kiến</b> và <b>ngân sách</b>: ước tính mọi chi phí và doanh thu của một kỳ, dựa trên kế hoạch sản xuất và bán hàng. Chúng giúp doanh nghiệp lên kế hoạch cho các chi phí dự kiến, nhận ra khi nào cần tài trợ, và giữ đủ tiền mặt để đáp ứng các nghĩa vụ. Để lập một bản:</p>
      <ul>
        <li><b>doanh thu</b> được ước tính từ giá dự kiến và từ nghiên cứu thị trường về nhu cầu khách hàng và xu hướng ngành;</li>
        <li><b>COGS và chi phí hoạt động</b> từ các quy trình sản xuất dự kiến, chi phí đầu vào của chuỗi cung ứng và các chi phí dự kiến khác: mặt bằng, marketing, lương văn phòng và bán hàng, nghiên cứu và phát triển theo kế hoạch;</li>
        <li><b>thuế</b> được ước tính trên thu nhập trước thuế dự kiến.</li>
      </ul>
      ${projTable}
      <p>Một <b>ngân sách tiêu dùng</b> trình bày <b>lương thực nhận</b> dự kiến (thu nhập sau thuế và các khoản khấu trừ khác) cho một tháng hoặc một năm, cùng mọi khoản tiết kiệm và chi tiêu đã lên kế hoạch, kể cả các khoản trả nợ. Nó cho thấy mô hình chi tiêu và việc hộ gia đình có đang đạt mục tiêu hay không: quản lý nợ, tiết kiệm cho các khoản chi trong tương lai, đóng góp cho những mục đích mình ủng hộ. Một ví dụ giả định:</p>
      ${budgetTable}`,
    cam: cam('plan', { dx: -0.2, dy: 0.2, dist: 47 }), lit: 'proj', look: {}, scene: 'plan',
    fig: "Thực tế Năm 2, dự kiến Năm 3",
  },
  {
    kicker: '3.7', title: "Bảng cân đối kế toán", sub: "doanh nghiệp sở hữu, nợ và đáng giá bao nhiêu",
    body: `
      <p class="lede">Một <b>bảng cân đối kế toán</b> so sánh tài sản của doanh nghiệp với nợ phải trả và vốn chủ sở hữu tại một thời điểm cụ thể. Theo <b>phương trình bảng cân đối</b> (phương trình kế toán cơ bản), tài sản = nợ phải trả + vốn chủ sở hữu.</p>
      <p><b>Tài sản</b> được nhóm theo <b>tính thanh khoản</b>, tức mức độ dễ chuyển từng loại thành tiền mặt:</p>
      <ul>
        <li><b>tài sản ngắn hạn</b> (tiền mặt, khoản đầu tư ngắn hạn, <b>khoản phải thu</b> (tiền khách hàng còn nợ), hàng tồn kho) có tính thanh khoản cao và tài trợ cho hoạt động hằng ngày;</li>
        <li><b>tài sản dài hạn</b> (tài sản cố định như thiết bị và nhà máy, cùng các khoản đầu tư dài hạn) có tính thanh khoản thấp hơn;</li>
        <li><b>tài sản vô hình</b> (bằng sáng chế, tên thương hiệu, nhãn hiệu) không có hình thái vật chất nhưng có giá trị vì chúng đại diện cho doanh thu tiềm năng.</li>
      </ul>
      <p><b>Nợ phải trả</b> được nhóm theo thời điểm đến hạn. <b>Nợ ngắn hạn</b> phải trả trong vòng một năm: <b>khoản phải trả</b> (tiền nợ nhà cung cấp), nợ ngắn hạn, các khoản phải trả trong năm nay của nợ dài hạn, và chi phí hoạt động phải trả dồn tích (chưa thanh toán). <b>Nợ dài hạn</b> (thế chấp, vay ngân hàng, trái phiếu dài hạn) đến hạn sau hơn một năm.</p>
      <p><b>Vốn chủ sở hữu</b>, giá trị ròng của doanh nghiệp, bằng tài sản trừ nợ phải trả: thường là cổ phiếu cộng với <b>lợi nhuận giữ lại</b>, tức phần lợi nhuận được giữ lại thay vì chi trả làm cổ tức. Lợi nhuận giữ lại của ${N} tăng thêm lợi nhuận ròng ${$(Y2.net)} của Năm 2 trừ đi ${$(Y2.div)} cổ tức.</p>
      ${bsTable}`,
    cam: cam('balance', { dy: 0.6, dist: 50 }), lit: 'bsequal', look: {}, scene: 'balance',
    fig: "Tài sản = nợ phải trả + vốn chủ sở hữu",
  },
  {
    kicker: '3.7', title: "Đọc một bảng cân đối kế toán", sub: "giá trị ròng, vốn lưu động và nợ",
    body: `
      <p class="lede">Các nhà quản lý và chủ sở hữu bên trong doanh nghiệp, cùng bên cho vay và nhà đầu tư bên ngoài, đọc bảng cân đối kế toán để đánh giá tình hình tài chính của doanh nghiệp tại một thời điểm, chẳng hạn cuối năm hoặc cuối quý. So sánh nó với cùng ngày của những năm trước cho thấy xu hướng.</p>
      <p>Một bảng cân đối kế toán cho biết:</p>
      <ul>
        <li>doanh nghiệp có <b>giá trị ròng dương</b> hay không (vốn chủ sở hữu lớn hơn không): giá trị ròng của ${N} tăng từ ${$(BS1.EQ)} lên ${$(BS2.EQ)};</li>
        <li>nó có đủ <b>vốn lưu động</b> để tài trợ cho hoạt động hằng ngày hay không, nghĩa là tài sản ngắn hạn bằng hoặc lớn hơn nợ ngắn hạn: vốn lưu động của ${N} là ${$(BS1.CA)} − ${$(BS1.CL)} = ${$(BS1.WC)} vào cuối Năm 1 và ${$(BS2.WC)} vào cuối Năm 2;</li>
        <li><b>nợ</b> của nó có tương xứng với các doanh nghiệp tương tự hay không: nợ phải trả là ${$(BS2.L)}, khoảng ${BS2.DE.toFixed(2)} đô la cho mỗi đô la vốn chủ sở hữu.</li>
      </ul>
      <p>Trường hợp thứ ba trong hình là một xưởng đối thủ giả định có ${$(M.DISTRESS.CA)} tài sản ngắn hạn so với ${$(M.DISTRESS.CL)} nợ ngắn hạn: vốn lưu động là ${$(M.DISTRESS.WC)}. Nó không thể trả các hóa đơn đến hạn trong năm nay từ những gì nó có thể chuyển thành tiền mặt trong năm nay.</p>
      <p>Khi một doanh nghiệp không thể có đủ tài sản ngắn hạn để tài trợ cho hoạt động, chủ sở hữu có thể đóng cửa nó hoặc theo đuổi <b>phá sản</b>: một quy trình pháp lý qua đó doanh nghiệp có thể thanh lý tài sản, xóa hoặc trả nợ, rồi đóng cửa hoặc tái cấu trúc dưới sự giám sát của pháp luật. (Ở Hoa Kỳ, Chương 7 của Bộ luật Phá sản quy định việc thanh lý và Chương 11 quy định việc tái cấu trúc.)</p>`,
    cam: cam('wc', { dy: 0.6, dist: 42 }), lit: 'cl', look: {}, scene: 'wc',
    fig: "Vốn lưu động",
  },
  {
    kicker: '3.7', title: "Giá trị ròng cá nhân", sub: "một bảng cân đối kế toán cho hộ gia đình",
    body: `
      <p class="lede">Một hộ gia đình cũng có bảng cân đối kế toán. <b>Giá trị ròng cá nhân</b> cộng tất cả tài sản của hộ gia đình (tiền tiết kiệm và đầu tư, bất động sản, đồ dùng cá nhân) rồi trừ đi tất cả nợ phải trả. Nó thường được tính cho một hộ gia đình, có thể gồm nhiều hơn một người.</p>
      ${nwTable}
      <p>Giá trị ròng của hộ gia đình giả định này là ${$(HH.A)} − ${$(HH.L)} = <b>${$(HH.NW)}</b>. Trả hết ${$(L(M.HH_L, "dư nợ thẻ tín dụng"))} dư nợ thẻ tín dụng từ tiền tiết kiệm sẽ không làm nó thay đổi (tiền mặt và nợ cùng giảm một lượng như nhau); tiết kiệm nhiều hơn từ mỗi kỳ lương, hoặc giá trị tài khoản hưu trí tăng, thì sẽ làm thay đổi.</p>
      <p>Giá trị ròng đặc biệt quan trọng vào hai thời điểm:</p>
      <ul>
        <li><b>Vay mượn</b>: bên cho vay có thể yêu cầu giá trị ròng của hộ gia đình như một phần của hồ sơ vay, như dấu hiệu cho thấy họ có thể trả nợ.</li>
        <li><b>Nghỉ hưu</b>: người tiêu dùng và các nhà hoạch định tài chính dùng giá trị ròng để đánh giá một người đã tiết kiệm đủ để ngừng làm việc hay chưa.</li>
      </ul>`,
    cam: cam('networth', { dy: 0.5, dist: 48 }), lit: 'nw', look: {}, scene: 'networth',
    fig: "Tài sản trừ nợ phải trả",
  },
  {
    kicker: '3.8', title: "Báo cáo lưu chuyển tiền tệ", sub: "tiền vào, tiền ra, trong một kỳ",
    body: `
      <p class="lede">Một <b>báo cáo lưu chuyển tiền tệ</b> cho thấy dòng tiền vào và ra đã làm thay đổi số dư tiền mặt của doanh nghiệp như thế nào trong một kỳ báo cáo. Doanh nghiệp theo dõi sát tiền mặt để chắc chắn có thể trả các chi phí thường xuyên (lương, tiền thuê), hoàn trả bên cho vay và ứng phó với điều bất ngờ.</p>
      <ul>
        <li><b>Dòng tiền vào</b> làm tăng số dư: thanh toán từ khách hàng, lãi hoặc cổ tức kiếm được từ các khoản đầu tư, tiền từ việc bán tài sản của doanh nghiệp, và vốn tài chính mới, chẳng hạn một khoản vay mới.</li>
        <li><b>Dòng tiền ra</b> làm giảm số dư: thanh toán cho nhân viên và nhà cung cấp, lãi vay, thuế, mua tài sản, hoàn trả nợ và cổ tức.</li>
      </ul>
      ${cfTable}
      <p>Các báo cáo thường gộp các dòng thành ba nhóm: <b>hoạt động kinh doanh</b> (hoạt động thường ngày: ${$(CF2.operating)}), <b>hoạt động đầu tư</b> (mua hoặc bán tài sản dài hạn: ${$(CF2.investing)}) và <b>hoạt động tài chính</b> (khoản vay, cổ phần và cổ tức: ${$(CF2.financing)}). Dòng tiền ròng nối hai bảng cân đối kế toán với nhau: ${$(M.CASH1)} + (${$(CF2.net)}) = ${$(M.CASH2)}, số tiền mặt trên bảng cân đối kế toán vào cuối Năm 2.</p>
      <p>Dòng tiền có thể dương hoặc âm trong một kỳ. Dòng tiền của ${N} âm trong Năm 2.</p>`,
    cam: cam('cash', { dx: 0.2, dy: 0.2, dist: 46 }), lit: 'cfo', look: {}, scene: 'cash',
    fig: "Tiền mặt của Năm 2, từ đầu đến cuối",
  },
  {
    kicker: '3.8', title: "Lợi nhuận không phải là tiền mặt", sub: "các bên liên quan dùng báo cáo lưu chuyển tiền tệ như thế nào",
    body: `
      <p class="lede">Báo cáo lưu chuyển tiền tệ cho các bên liên quan biết doanh nghiệp có thể đáp ứng các nghĩa vụ của mình hay không: trả lương nhân viên, trả nhà cung cấp, chủ nợ và cổ đông. Một doanh nghiệp có lãi vẫn có thể cạn tiền mặt.</p>
      <p>${N} kiếm được ${$(Y2.net)} trong Năm 2, nhưng tiền mặt của nó lại giảm ${$(-CF2.net)}. Hình đi từ con số này sang con số kia:</p>
      ${bridgeTable}
      <p>Doanh số bán chịu được tính là doanh thu trước khi tiền về; đất sét mua để trên kệ tốn tiền mặt trước khi nó thành giá vốn hàng bán; một lò nung được trả tiền ngay nhưng không phải là chi phí hoạt động; còn gốc khoản vay và cổ tức rời khỏi tài khoản ngân hàng mà không chạm đến báo cáo kết quả hoạt động kinh doanh.</p>
      <p><b>Dòng tiền âm</b> có thể báo hiệu doanh nghiệp không thể trả các chi phí hiện tại, và có thể dẫn đến đóng cửa hoặc phá sản <b>ngay cả khi thu nhập ròng dương</b>. Để tiếp tục hoạt động, doanh nghiệp có thể cần huy động thêm vốn, thu các khoản phải thu nhanh hơn, hoặc có điều khoản tốt hơn từ nhà cung cấp và bên cho vay. ${N} có thể yêu cầu khách hàng bán sỉ thanh toán trong 15 ngày thay vì 30, hoặc xin nhà cung cấp đất sét thời hạn trả dài hơn.</p>`,
    cam: cam('bridge', { dx: 0.2, dy: 0.0, dist: 48 }), lit: 'bnet', look: {}, scene: 'bridge',
    fig: "Từ lợi nhuận ròng đến thay đổi tiền mặt",
  },
  {
    kicker: '3.9', title: "Đạo đức và báo cáo tài chính", sub: "vì sao gian lận cám dỗ, và điều gì ngăn được nó",
    body: `
      <p class="lede">Các hành vi tài chính phi đạo đức gồm <b>lạm dụng quỹ</b>, <b>trốn thuế</b>, <b>biển thủ</b> (ăn cắp tiền mà mình được tin cậy quản lý), <b>hối lộ</b>, <b>thiếu minh bạch</b>, và <b>gian lận</b>, có thể bao gồm làm giả báo cáo tài chính.</p>
      <p>Vì sao có người làm vậy? Việc tiếp cận những khoản tiền mặt lớn của doanh nghiệp cám dỗ người ta biển thủ, lạm dụng quỹ hoặc làm giả sổ sách để trục lợi cá nhân. Và một doanh nghiệp hay các nhà quản lý tài chính của nó có thể cố gắng tác động đến giá cổ phiếu, giành điều khoản vay tốt hơn, hoặc trốn thuế bằng cách trình bày tình hình tài chính với các bên liên quan và chính phủ tốt hơn hoặc xấu hơn thực tế. Trong hình, ${$(M.FAKE)} doanh số bịa đặt sẽ nâng lợi nhuận ròng được báo cáo của ${N} từ ${$(Y2.net)} lên ${$(M.COOKED.net)} (giả định), cho đến khi một cuộc kiểm toán tìm ra những khách hàng không tồn tại.</p>
      <p>Điều gì khuyến khích sự trung thực:</p>
      <ul>
        <li><b>Luật pháp.</b> Lạm dụng quỹ, trốn thuế, biển thủ, hối lộ và gian lận là bất hợp pháp ở hầu hết các nước, dù luật và hình phạt khác nhau. Theo luật Hoa Kỳ, các công ty đại chúng phải được <b>kiểm toán hồ sơ tài chính mỗi năm bởi các công ty kế toán độc lập</b>. Các quy định về thị trường tài chính nhằm cung cấp cho nhà đầu tư thông tin chính xác và bảo vệ họ khỏi gian lận. Sau các vụ gian lận tại Enron (phá sản năm 2001) và WorldCom (2002), Quốc hội đã thông qua Đạo luật Sarbanes-Oxley năm 2002, buộc các giám đốc điều hành cấp cao phải xác nhận các báo cáo tài chính của công ty mình.</li>
        <li><b>Quy tắc nghề nghiệp.</b> Các tổ chức của kế toán viên và nhà quản lý tài chính duy trì các bộ quy tắc đạo đức nhấn mạnh sự trung thực, liêm chính, minh bạch, khách quan và bảo mật.</li>
        <li><b>Kiểm soát nội bộ.</b> Doanh nghiệp đặt ra quy tắc ứng xử, yêu cầu kiểm toán và quy định xử lý tiền mặt, chẳng hạn để hai người cùng đếm tiền và tách người ghi nhận các khoản thanh toán khỏi người thực hiện chúng.</li>
      </ul>`,
    cam: cam('ethics', { dx: 1.2, dy: 0.2, dist: 60 }), lit: 'controls', look: {}, scene: 'ethics',
    fig: "Lợi nhuận thật và lợi nhuận được báo cáo",
  },
];

export const PLATES = {
  is: { text: "Báo cáo kết quả hoạt động kinh doanh: doanh thu trừ chi phí trong một kỳ, đến lợi nhuận ròng.", facts: () => [["doanh thu, Năm 2", $(Y2.rev)], ["lợi nhuận ròng", $(Y2.net)], ["biên lợi nhuận ròng", pc(Y2.npm)]] },
  bs: { text: "Bảng cân đối kế toán: ảnh chụp nhanh tài sản, nợ phải trả và vốn chủ sở hữu tại một ngày.", facts: () => [['assets', $(BS2.A)], ['liabilities', $(BS2.L)], ["vốn chủ sở hữu", $(BS2.EQ)]] },
  cfs: { text: "Báo cáo lưu chuyển tiền tệ: tiền vào và ra trong một kỳ, từ số dư đầu kỳ đến số dư cuối kỳ.", facts: () => [["đầu Năm 2", $(M.CASH1)], ["dòng tiền ròng", $(CF2.net)], ["cuối Năm 2", $(M.CASH2)]] },
  ledgerbase: { text: "Sổ sách: mọi giao dịch đều được ghi lại để cả hai vế của phương trình thay đổi cùng nhau.", facts: () => [["các giao dịch đã hiển thị", `${M.TXNS.length}`]] },
  assets: { text: "Tài sản: mọi thứ có giá trị mà doanh nghiệp sở hữu, ở đây lúc đầu chủ yếu là tiền mặt, rồi đến lò nung, nhãn hiệu và đất sét.", facts: s => [["tài sản hiện tại", $(M.LEDGER[M.txNow(M.clk(s)).k][0])]] },
  liabilities: { text: "Nợ phải trả: những gì doanh nghiệp nợ, ở đây là khoản vay và hóa đơn của nhà cung cấp.", facts: s => [["nợ phải trả hiện tại", $(M.LEDGER[M.txNow(M.clk(s)).k][1])]] },
  equity: { text: "Vốn chủ sở hữu: giá trị của doanh nghiệp đối với chủ sở hữu, tăng lên nhờ bán cổ phần và nhờ lợi nhuận.", facts: s => [["vốn chủ sở hữu hiện tại", $(M.LEDGER[M.txNow(M.clk(s)).k][2])]] },
  equals: { text: "Tài sản = nợ phải trả + vốn chủ sở hữu, sau mỗi giao dịch.", facts: s => { const [A, L2, E] = M.LEDGER[M.txNow(M.clk(s)).k]; return [['assets', $(A)], ["nợ phải trả + vốn chủ sở hữu", `${$(L2)} + ${$(E)}`]]; } },
  records: { text: "Các giao dịch tài chính: mua tài nguyên, thanh toán của khách hàng, lợi nhuận chia cho chủ sở hữu, tiết kiệm và vay mượn.", facts: () => [] },
  acct: { text: "Bộ phận kế toán xác định và ghi lại mọi giao dịch trong một kỳ và lập các báo cáo tài chính.", facts: () => [['serves', "các nhà quản lý (kế toán quản trị) và người bên ngoài (kế toán tài chính)"]] },
  statements: { text: "Các báo cáo tài chính: báo cáo kết quả hoạt động kinh doanh, bảng cân đối kế toán và báo cáo lưu chuyển tiền tệ.", facts: () => [["các công ty đại chúng báo cáo", "hằng quý hoặc hằng năm (GAAP)"]] },
  finance: { text: "Bộ phận tài chính phân tích dữ liệu của kế toán viên và đề xuất các chiến lược để duy trì hoặc cải thiện hiệu quả hoạt động.", facts: () => [] },
  internal: { text: "Các bên liên quan nội bộ, tức nhà quản lý và chủ sở hữu, dùng kế toán quản trị để lập kế hoạch và quyết định.", facts: () => [] },
  external: { text: "Các bên liên quan bên ngoài, tức cổ đông, nhà đầu tư và bên cho vay, dựa vào kế toán tài chính.", facts: () => [] },
  startbase: { text: `Chi phí khởi sự của ${N}, trước khi chiếc cốc đầu tiên được bán.`, facts: () => [['one-time', $(M.ONE_TIME)], ["chi phí ban đầu", $(M.INITIAL)], ['total', $(M.STARTUP_TOTAL)]] },
  onetime: { text: "Các khoản chi một lần: phí pháp lý, phí thành lập công ty và cấp phép, và thiết bị.", facts: () => M.STARTUP.filter(s => s.kind === 'one').map(s => [s.what, $(s.v)]) },
  initial: { text: "Các chi phí ban đầu, trở thành chi phí thường xuyên khi doanh nghiệp hoạt động.", facts: () => M.STARTUP.filter(s => s.kind === 'init').map(s => [s.what, $(s.v)]) },
  fc: { text: "Chi phí cố định không thay đổi theo sản lượng: tiền thuê xưởng (trực tiếp) và các chi phí hoạt động (gián tiếp).", facts: () => [["tiền thuê xưởng", $(M.RENT)], ["chi phí hoạt động", $(M.OPEX)], ["chi phí cố định một tháng", $(M.FIXED)]] },
  tc: { text: `Tổng chi phí = chi phí cố định + chi phí biến đổi mỗi chiếc cốc × số cốc.`, facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ["tổng chi phí", $(M.tc(q))]]; } },
  vc: { text: "Chi phí của tháng này, chia thành phần cố định và phần biến đổi, tăng theo từng chiếc cốc.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['fixed', $(M.FIXED)], ['variable', `${q} × ${$(M.VC)} = ${$(q * M.VC)}`]]; } },
  tr: { text: "Doanh thu = giá × số cốc đã bán.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ['revenue', $(M.tr(q))]]; } },
  tc2: { text: "Tổng chi phí: chi phí cố định cộng chi phí biến đổi.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [["tổng chi phí", $(M.tc(q))]]; } },
  be: { text: "Hòa vốn: sản lượng mà tại đó doanh thu vừa đủ trang trải mọi chi phí của kỳ.", facts: () => [["chi phí cố định ÷ (giá − chi phí biến đổi)", `${$(M.FIXED)} ÷ ${$(M.CM)}`], ['break-even', `${M.BE} chiếc cốc một tháng`]] },
  gap: { text: "Lợi nhuận (màu xanh) hoặc khoản lỗ (màu đỏ): doanh thu trừ tổng chi phí tại sản lượng này.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], [q < M.BE ? 'loss' : 'profit', $(Math.abs(M.tr(q) - M.tc(q)))]]; } },
  capbase: { text: "Vốn tài chính: số tiền mặt doanh nghiệp huy động để khởi sự và vận hành cho đến khi hòa vốn.", facts: () => [['needed', $(M.NEED)], ['raised', $(M.RAISED)]] },
  need: { text: "Điều khởi sự cần: chi phí khởi sự cộng một khoản dự trữ tiền mặt để trang trải chi phí hoạt động cho đến khi doanh số vượt điểm hòa vốn.", facts: () => [["chi phí khởi sự", $(M.STARTUP_TOTAL)], ["dự trữ tiền mặt", $(M.RESERVE)]] },
  owner: { text: "Bootstrapping: tiền tiết kiệm của chính người sáng lập, bỏ vào để lấy cổ phần.", facts: () => [['savings', $(M.OWNER)], ['ownership', pc(1 - M.STAKE, 0)]] },
  investor: { text: "Tài trợ bằng vốn cổ phần: nhà đầu tư trở thành đồng sở hữu, chia sẻ lợi nhuận tương lai và một phần quyền kiểm soát.", facts: () => [['paid', $(M.INVESTOR)], ['shares', pc(M.STAKE, 0)]] },
  loan: { text: "Một khoản vay từ gia đình: hoàn trả kèm lãi, và lãi là một chi phí kinh doanh.", facts: () => [['principal', $(M.LOAN)], ['interest', `${pc(M.RATE, 0)} một năm`], ['repaid', `${$(M.REPAY)} một năm`]] },
  price: { text: "Giá một cổ phiếu trong năm nắm giữ (giả định). Giá biến động theo hiệu quả hoạt động, nhu cầu của nhà đầu tư và các lực lượng PESTEL.", facts: s => { const m = M.monthAt(M.clk(s)); return [['month', m.toFixed(1)], ['price', $2(M.priceAt(m))]]; } },
  rets: { text: "Tỷ suất sinh lời hằng năm = (thu nhập + lãi vốn) ÷ giá đã trả.", facts: () => [['share', `(${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = ${pc(S.ret)}`], ['bond', `(${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = ${pc(Bd.ret)}`], ["cổ phiếu đã giảm giá", pc(M.SHARE_LOSS.ret)]] },
  plan: { text: "Kế hoạch kinh doanh: đề xuất giá trị, nghiên cứu thị trường, chiến lược marketing, các dự báo tài chính, và đội ngũ đứng sau nó.", facts: () => [] },
  stake: { text: "Cơ cấu sở hữu sau khoản đầu tư. Mức giá của nhà đầu tư hàm ý một định giá cho cả xưởng.", facts: () => [['founder', pc(1 - M.STAKE, 0)], ['investor', pc(M.STAKE, 0)], ['valuation', `${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = ${$(M.POST)}`]] },
  isbars: { text: "Phần còn lại ở mỗi giai đoạn: doanh thu, lợi nhuận gộp, lợi nhuận hoạt động.", facts: () => [["lợi nhuận gộp, Năm 2", $(Y2.gp)], ["lợi nhuận hoạt động, Năm 2", $(Y2.op)]] },
  isded: { text: "Mỗi loại chi phí lấy đi bao nhiêu: giá vốn hàng bán, chi phí hoạt động, lãi vay, thuế.", facts: () => [["COGS, Năm 2", $(Y2.cogs)], ["chi phí hoạt động", $(Y2.opexT)], ['interest', $(Y2.interest)], ['taxes', $(Y2.tax)]] },
  net: { text: "Lợi nhuận ròng, dòng cuối cùng: thu nhập trước thuế trừ thuế.", facts: () => [["Năm 1", $(Y1.net)], ["Năm 2", $(Y2.net)]] },
  my1: { text: "Các biên lợi nhuận của Năm 1.", facts: () => [['gross', pc(Y1.gpm)], ['operating', pc(Y1.opm)], ['net', pc(Y1.npm)]] },
  my2: { text: "Các biên lợi nhuận của Năm 2: cái nào cũng cao hơn.", facts: () => [['gross', pc(Y2.gpm)], ['operating', pc(Y2.opm)], ['net', pc(Y2.npm)]] },
  actual: { text: "Năm 2 như đã diễn ra.", facts: () => [['revenue', $(Y2.rev)], ["lợi nhuận ròng", $(Y2.net)]] },
  proj: { text: "Năm 3 dự kiến: các ước tính từ kế hoạch giá, nghiên cứu thị trường và chi phí dự kiến.", facts: () => [['revenue', $(Y3.rev)], ["lợi nhuận ròng", $(Y3.net)], ["biên lợi nhuận ròng", pc(Y3.npm)]] },
  bsbase: { text: `Bảng cân đối kế toán của ${N} vào cuối Năm 1 và Năm 2.`, facts: () => [["tổng tài sản", `${$(BS1.A)} → ${$(BS2.A)}`]] },
  bsa: { text: "Tài sản theo tính thanh khoản: ngắn hạn (tiền mặt, khoản phải thu, hàng tồn kho), dài hạn (thiết bị), vô hình (nhãn hiệu).", facts: () => [['current', $(BS2.CA)], ['long-term', $(BS2.LA)], ['intangible', $(BS2.IA)]] },
  bsl: { text: "Nợ phải trả theo ngày đến hạn: ngắn hạn (trong vòng một năm) và dài hạn.", facts: () => [['current', $(BS2.CL)], ['long-term', $(BS2.LL)]] },
  bse: { text: "Vốn chủ sở hữu: cổ phiếu cộng lợi nhuận giữ lại.", facts: () => [['stock', $(L(BS2.eq, "cổ phiếu (cổ phần của chủ sở hữu)"))], ["lợi nhuận giữ lại", $(M.RE2)]] },
  bsequal: { text: "Phương trình bảng cân đối đúng tại mọi ngày.", facts: () => [["cuối Năm 1", `${$(BS1.A)} = ${$(BS1.L)} + ${$(BS1.EQ)}`], ["cuối Năm 2", `${$(BS2.A)} = ${$(BS2.L)} + ${$(BS2.EQ)}`]] },
  wcbase: { text: "Vốn lưu động = tài sản ngắn hạn − nợ ngắn hạn.", facts: () => M.WC_CASES.map(([n, a, b]) => [n, $(a - b)]) },
  ca: { text: "Tài sản ngắn hạn: tiền mặt và những gì chuyển thành tiền mặt trong vòng một năm.", facts: () => M.WC_CASES.map(([n, a]) => [n, $(a)]) },
  cl: { text: "Nợ ngắn hạn: những gì phải trả trong vòng một năm.", facts: () => M.WC_CASES.map(([n, , b]) => [n, $(b)]) },
  hhbase: { text: "Bảng kê giá trị ròng của một hộ gia đình giả định.", facts: () => [["giá trị ròng", $(HH.NW)]] },
  hha: { text: "Tài sản của hộ gia đình: tiền tiết kiệm và đầu tư, bất động sản, đồ dùng.", facts: () => M.HH_A.map(([n, v]) => [n, $(v)]) },
  hhl: { text: "Nợ phải trả của hộ gia đình.", facts: () => M.HH_L.map(([n, v]) => [n, $(v)]) },
  nw: { text: "Giá trị ròng = tổng tài sản − tổng nợ phải trả.", facts: () => [['assets', $(HH.A)], ['liabilities', $(HH.L)], ["giá trị ròng", $(HH.NW)]] },
  cashbal: { text: "Số dư tiền mặt vào đầu và cuối Năm 2: cùng những con số như hai bảng cân đối kế toán.", facts: () => [['start', $(M.CASH1)], ['end', $(M.CASH2)]] },
  cfo: { text: "Dòng tiền hoạt động kinh doanh: tiền từ khách hàng trừ tiền chi để vận hành doanh nghiệp.", facts: () => [['customers', $(CF2.customers)], ["nhà cung cấp và nhân viên", $(-CF2.supEmp)], ["lãi vay và thuế", $(-CF2.interest - CF2.tax)], ['operating', $(CF2.operating)]] },
  cfi: { text: "Dòng tiền đầu tư: mua hoặc bán tài sản dài hạn.", facts: () => [["lò nung thứ hai", $(CF2.investing)]] },
  cff: { text: "Dòng tiền tài chính: khoản vay, cổ phần và cổ tức.", facts: () => [["gốc khoản vay", $(-M.REPAY)], ['dividend', $(-Y2.div)]] },
  bni: { text: "Lợi nhuận ròng từ báo cáo kết quả hoạt động kinh doanh: nơi cầu nối bắt đầu.", facts: () => [["lợi nhuận ròng", $(Y2.net)]] },
  badj: { text: "Lợi nhuận bị giữ lại trong vốn lưu động: doanh số bán chịu chưa thu, hàng tồn kho chưa bán, trừ các hóa đơn chưa trả.", facts: () => M.BRIDGE.slice(1, 4).map(([n, v]) => [n, $(v)]) },
  bother: { text: "Tiền mặt rời đi mà không đi qua báo cáo kết quả hoạt động kinh doanh.", facts: () => M.BRIDGE.slice(4).map(([n, v]) => [n, $(v)]) },
  bnet: { text: "Thay đổi tiền mặt: âm trong một năm có lãi.", facts: () => [["dòng tiền hoạt động kinh doanh", $(CF2.operating)], ["dòng tiền ròng", $(CF2.net)]] },
  truth: { text: "Lợi nhuận ròng thật, từ doanh số thật.", facts: () => [["lợi nhuận ròng", $(Y2.net)], ["biên lợi nhuận ròng", pc(Y2.npm)]] },
  cooked: { text: "Lợi nhuận ròng được báo cáo với doanh số bịa đặt: gian lận bằng cách làm giả các báo cáo (giả định).", facts: s => [["doanh số bịa đặt", $(M.FAKE * M.fakeAt(M.clk(s)))], ["lợi nhuận ròng như được báo cáo", $(Y2.net + (M.COOKED.net - Y2.net) * M.fakeAt(M.clk(s)))]] },
  controls: { text: "Kiểm soát nội bộ và kiểm tra bên ngoài giữ cho sổ sách trung thực.", facts: () => M.CONTROLS.map((c, i) => [`${i + 1}`, c]) },
};
