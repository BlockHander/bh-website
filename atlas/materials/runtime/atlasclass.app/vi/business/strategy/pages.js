// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["giá vốn hàng bán (COGS)", usd(F0.cogs), usd(F1.cogs)],
  ["<b>lợi nhuận gộp</b>", usd(F0.gp), usd(F1.gp)],
  ["biên lợi nhuận gộp", pc(F0.gpm), pc(F1.gpm)],
  ["chi phí hoạt động", usd(F0.opex), usd(F1.opex)],
  ["<b>lợi nhuận hoạt động</b>", usd(F0.op), usd(F1.op)],
  ["biên lợi nhuận hoạt động", pc(F0.opm), pc(F1.opm)],
  ["dòng tiền (thay đổi của tiền mặt)", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "năm nay", "năm ngoái", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "cách xác định lương", `trả lương tại ${M.CROSS} đơn vị`], [
  ["lương theo giờ", `$${M.PAY.wage} một giờ × ${M.PAY.hours} giờ`, usd(M.payHourly())],
  ["lương cố định hằng năm", `${usd(M.PAY.salary)} một năm ÷ ${M.PAY.weeks} tuần`, usd(M.paySalary())],
  ["lương theo sản phẩm", `$${M.PAY.piece} cho mỗi đơn vị làm ra`, usd(M.payPiece(M.CROSS))],
  ['commission', `$${M.PAY.base} cơ bản + $${M.PAY.comm} cho mỗi đơn vị bán được`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "một năm"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>tổng thù lao</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "chi phí đầu tư", "lợi nhuận tăng thêm mỗi năm", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A: quán cà phê", "B: ứng dụng"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>tổng có trọng số</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "mạnh khi", "yếu khi"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>bên trong</b>", `<b>Điểm mạnh</b>: ${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>Điểm yếu</b>: ${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>bên ngoài</b>", `<b>Cơ hội</b>: ${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>Thách thức</b>: ${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Quản trị và chiến lược", sub: "lãnh đạo, đo lường, quyết định",
    body: `
      <p class="lede">Khởi sự kinh doanh mới chỉ là bước đầu. Khi doanh nghiệp đã chạy, các nhà lãnh đạo phải quản lý nó: tổ chức những người làm việc, đo xem nó đang hoạt động ra sao, và quyết định đưa nó đi đâu tiếp theo.</p>
      <p>Chương này theo dõi một doanh nghiệp xuyên suốt: ${M.BIZ}, một nhà rang xay cà phê khu vực giả định với ${M.CAFES} quán cà phê và một dòng cà phê giao đến các văn phòng. Hình cho thấy chu trình mà mọi nhà quản lý đều chạy, từ lập kế hoạch đến đánh giá rồi quay lại lập kế hoạch.</p>
      <p>Chương có bốn phần, theo thứ tự của khóa AP: cách nhà quản lý lãnh đạo, tuyển dụng, trả lương và giữ chân nhân viên (4.1); cách các chỉ số hiệu suất chính và các chuẩn so sánh cho thấy doanh nghiệp có đang đi đúng hướng hay không (4.2); cách chọn một chiến lược và đưa ra quyết định bằng mô hình PACED (4.3); và hai khuôn khổ để đánh giá một thị trường cùng vị trí của doanh nghiệp trong đó, Năm lực lượng của Porter và phân tích SWOT (4.4).</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "Chu trình quản lý",
  },
  {
    kicker: '4.1', title: "Chức năng của quản lý", sub: "lập kế hoạch, tổ chức, lãnh đạo, đánh giá",
    body: `
      <p class="lede"><b>Quản lý</b> là quá trình lập kế hoạch, tổ chức, lãnh đạo và đánh giá cách một doanh nghiệp sử dụng các <b>nguồn lực con người, tài chính và vật chất</b> để đạt mục tiêu và mục đích của mình.</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>: ${f.what}. Tại ${M.BIZ}: ${f.eg}.</li>`).join('')}</ul>
      <p>Quản lý không phải việc của một người. Nó gồm các quyết định, hành động và sự lãnh đạo của nhà quản lý ở <b>mọi cấp</b>: các lãnh đạo điều hành đặt hướng đi cho cả doanh nghiệp, các quản lý điều hành từng phòng ban, và các giám sát viên chỉ đạo công việc hằng ngày.</p>
      <p>Các quản lý đứng đầu <b>các phòng ban chuyên môn</b> (vận hành, marketing, tài chính, nhân sự) điều phối công việc của nhân viên để nó luôn phù hợp với <b>tầm nhìn và sứ mệnh</b> của doanh nghiệp. Trong hình, một chỉ thị chạy xuống một phòng ban bằng màu đỏ và một báo cáo đi ngược lên bằng màu xanh, dưới sứ mệnh mà mọi phòng ban phục vụ.</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "Một sơ đồ tổ chức",
  },
  {
    kicker: '4.1', title: "Lãnh đạo và giao tiếp", sub: "đội nhóm, xung đột, động lực, phản hồi",
    body: `
      <p class="lede">Các nhà lãnh đạo và quản lý dành nhiều thời gian trò chuyện với người khác: ${M.STAKE.slice(0, -1).join(', ')} và ${M.STAKE.at(-1)}. Đó là lý do giới kinh doanh coi trọng kỹ năng lãnh đạo và giao tiếp.</p>
      <p>Các <b>kỹ năng lãnh đạo</b> chính gồm:</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Động lực quan trọng vì <b>nhân viên có động lực</b> làm việc năng suất hơn, có nhiều khả năng ở lại hơn, và dễ xây dựng mối quan hệ bền chặt với khách hàng, đồng nghiệp và đội nhóm. Tất cả điều đó thể hiện trong hiệu quả hoạt động của doanh nghiệp.</p>
      <p>Các <b>kỹ năng giao tiếp</b> chính, dành cho lãnh đạo, quản lý và nhân viên như nhau, gồm ${M.TALK_SKILLS.slice(0, -1).join(', ')}, và ${M.TALK_SKILLS.at(-1)}. Trong hình, người quản lý lần lượt gửi một thông điệp đến từng bên liên quan (màu đỏ) và nhận phản hồi của họ (màu xanh): giao tiếp đi theo cả hai chiều.</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "Một nhà quản lý và các bên liên quan",
  },
  {
    kicker: '4.1', title: "Tuyển dụng theo năng lực cốt lõi", sub: "ai làm việc, và họ học cách làm như thế nào",
    body: `
      <p class="lede">Các nhà lãnh đạo và quản lý tuyển nhân viên để làm <b>công việc hằng ngày</b> của doanh nghiệp: sản xuất và cung cấp sản phẩm, tiếp thị đến khách hàng, bán hàng và quản lý tài chính.</p>
      <p>Vì các nhiệm vụ khác nhau, doanh nghiệp cần nhân viên có <b>nhiều năng lực cốt lõi</b>, kinh nghiệm và xuất thân khác nhau. ${M.BIZ} cần những người rang biết kiểm soát chất lượng, những nhân viên pha chế biết phục vụ, một nhân viên bán hàng biết đàm phán với các văn phòng. Một số nhiệm vụ có thể được <b>thuê ngoài</b> cho các công ty khác, nhất là những việc nằm ngoài năng lực cốt lõi hoặc hoạt động vận hành của doanh nghiệp: trong hình, tính lương và lái xe giao hàng nằm ngoài bức tường.</p>
      <p>Tuyển dụng hoặc phát triển nhân viên có kỹ năng là điều thiết yếu cho <b>khả năng tồn tại</b>. Nhân viên thiếu kỹ năng hoặc chưa được đào tạo có thể làm ra sản phẩm lỗi hoặc phục vụ kém, và doanh nghiệp có thể mất khách hàng, uy tín thương hiệu và doanh thu. Một số kỹ năng hiếm hoặc cần đào tạo lâu nên khó tuyển.</p>
      <p>Việc đào tạo có thể đến từ ${M.TRAINING.slice(0, -1).join(', ')} hoặc ${M.TRAINING.at(-1)}.</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "Công việc, bên trong và bên ngoài",
  },
  {
    kicker: '4.1', title: "Trả lương cho nhân viên", sub: "hình thức làm việc và các cơ chế thù lao",
    body: `
      <p class="lede">Doanh nghiệp tuyển một số nhân viên <b>toàn thời gian</b> và số khác <b>bán thời gian</b>, làm <b>tạm thời</b>, hoặc theo <b>hợp đồng</b>, và trả lương cho họ theo những cách khác nhau.</p>
      ${payTable}
      <p>Hình vẽ một tuần giả định. Lương theo giờ và lương tháng không đổi theo sản lượng; lương <b>theo sản phẩm</b> (một khoản cố định cho mỗi đơn vị làm ra) và <b>hoa hồng</b> (một phần của số nhân viên bán được) tăng theo sản lượng, nên thưởng cho nỗ lực, nhưng trả ít trong một tuần ế ẩm. Với các con số này, lương theo giờ, theo sản phẩm và hoa hồng đều trả ${usd(M.payHourly())} tại ${M.CROSS} đơn vị. <b>Chia lợi nhuận</b> trả cho nhân viên một phần lợi nhuận của doanh nghiệp: ${pc(M.SHARE.pct)} trong khoản lợi nhuận hoạt động ${usd(F1.op)} của ${M.BIZ}, chia cho ${M.SHARE.staff} nhân viên, sẽ là ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)} mỗi người.</p>
      <p>Doanh nghiệp dùng cơ chế nào tùy vào ngành, vai trò, quy định pháp luật (mức lương tối thiểu liên bang là $${M.MIN_WAGE.toFixed(2)} một giờ từ năm 2009; nhiều tiểu bang đặt mức cao hơn) và việc nó phải <b>trả giá cao hơn đối thủ</b> đến đâu để có nhân viên giỏi. Nhà tuyển dụng thường định mức lương bằng cách cân nhắc <b>trình độ học vấn, kỹ năng và năng suất</b>.</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "Lương tuần theo sản lượng",
  },
  {
    kicker: '4.1', title: "Phúc lợi và giữ chân nhân viên", sub: "tổng thù lao, và vì sao giữ người có lợi",
    body: `
      <p class="lede">Thu nhập từ công việc không chỉ là tiền lương theo giờ hay theo tháng. Thù lao có thể gồm các <b>phúc lợi</b>: khoản đóng góp cho bảo hiểm y tế, các kế hoạch tiết kiệm hưu trí và tiết kiệm y tế, bảo hiểm thương tật, hoàn trả chi phí học tập và ngày nghỉ có lương.</p>
      ${compTable}
      <p>Với người quản lý cửa hàng giả định này, phúc lợi cộng thêm ${usd(M.BENEFITS)} vào mức lương ${usd(M.COMP[0].v)}, kèm ${M.PTO_DAYS} ngày nghỉ có lương.</p>
      <p>Doanh nghiệp dùng các <b>biện pháp khuyến khích</b> như tăng lương, thăng chức và tiền thưởng để thúc đẩy và giữ chân nhân viên, vì giữ một nhân viên giỏi thường tốn ít hơn tuyển và đào tạo người mới. Trong hình, thay một quản lý tốn ${usd(M.REPLACE_TOTAL)} (${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}), trong khi một đợt tăng lương ${M.KEEP[0].k.match(/\d+%/)[0]} và một khoản thưởng tốn ${usd(M.KEEP_TOTAL)}.</p>
      <p>Không phải phần thưởng nào cũng là tiền. Doanh nghiệp còn thúc đẩy và giữ chân nhân viên bằng ${M.INTANGIBLE.slice(0, -1).join(', ')}, và ${M.INTANGIBLE.at(-1)}.</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "Tổng thù lao; thay người so với giữ người",
  },
  {
    kicker: '4.2', title: "Các chỉ số hiệu suất chính", sub: "dữ liệu đo tiến độ hướng tới mục tiêu",
    body: `
      <p class="lede">Một <b>chỉ số hiệu suất chính</b> (KPI) là một số liệu dùng để đo hiệu quả hoạt động của doanh nghiệp: tiến độ hướng tới các mục tiêu ngắn hạn và dài hạn, và chiến lược đang hiệu quả đến đâu.</p>
      <p>Các nhà quản lý chọn những KPI gắn với <b>sứ mệnh và mục tiêu</b> của họ, với <b>khả năng sinh lời</b>, và với việc giữ được <b>sức cạnh tranh và khả năng tồn tại</b> về lâu dài. Vì vậy KPI khác nhau giữa các doanh nghiệp và các ngành: một nhà rang cà phê theo dõi số cốc và số lần giao hàng, một công ty phần mềm theo dõi số người đăng ký và thời gian ngừng hoạt động.</p>
      <p>Hình là bảng điều khiển của ${M.BIZ}: mỗi loại mục tiêu có một KPI, đặt cạnh chỉ tiêu của nó. Đồng hồ màu xanh đạt chỉ tiêu; đồng hồ màu đỏ chưa đạt.</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>Một KPI chỉ hữu ích nếu lần nào cũng được đo theo cùng một cách và có người hành động dựa trên nó: một chỉ tiêu không đạt là câu hỏi cho ban quản lý, không chỉ là một con số.</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "Một bảng điều khiển KPI",
  },
  {
    kicker: '4.2', title: "KPI tài chính", sub: "doanh thu, biên lợi nhuận, dòng tiền",
    body: `
      <p class="lede">Doanh nghiệp theo dõi <b>sức khỏe tài chính</b> bằng các KPI như doanh thu, giá vốn hàng bán (COGS), lợi nhuận gộp và biên lợi nhuận gộp, chi phí hoạt động, lợi nhuận hoạt động và biên lợi nhuận hoạt động, và dòng tiền.</p>
      ${finTable}
      <p><b>Lợi nhuận gộp</b> = doanh thu − COGS; <b>biên lợi nhuận gộp</b> chia nó cho doanh thu: ${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}. <b>Lợi nhuận hoạt động</b> còn trừ thêm chi phí hoạt động (tiền lương, tiền thuê, marketing): ${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}, tức <b>biên lợi nhuận hoạt động</b> là ${pc(F1.opm)}.</p>
      <p>Cả hai biên lợi nhuận đều tăng trong năm nay, nên mỗi đô la doanh số giữ lại nhiều lợi nhuận hơn. Nhưng <b>dòng tiền</b> chuyển sang âm, vì ${M.BIZ} đã trả ${usd(M.ROASTER)} tiền mặt để mua một máy rang thứ hai. Một doanh nghiệp có lãi vẫn có thể thiếu tiền mặt, vì thế các nhà quản lý theo dõi cả hai.</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "Doanh thu hai năm, được chia ra",
  },
  {
    kicker: '4.2', title: "KPI về khách hàng và vận hành", sub: "chi phí thu hút khách hàng, giá trị vòng đời, giao hàng đúng hạn",
    body: `
      <p class="lede">Doanh nghiệp đo tiến độ hướng tới các mục tiêu <b>marketing và bán hàng</b> bằng các KPI như chi phí thu hút khách hàng, giá trị vòng đời khách hàng, mức độ hài lòng, tỷ lệ giữ chân, tổng doanh số và thị phần.</p>
      <ul>
        <li><b>Chi phí thu hút khách hàng</b> (CAC): chi tiêu marketing ÷ khách hàng mới = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}.</li>
        <li><b>Giá trị vòng đời khách hàng</b> (CLV): số tiền một khách hàng dự kiến chi tiêu trong suốt mối quan hệ, $${M.CUST.order} một đơn × ${M.CUST.visits} đơn một năm × ${M.CUST.years} năm = ${usd(M.CLV)}. Một CLV cao hơn nhiều so với CAC nghĩa là mỗi khách hàng mới đều đáng để giành lấy.</li>
        <li><b>Giữ chân khách hàng</b>: ${M.CUST.kept} trong ${M.CUST.start.toLocaleString('en-US')} thành viên thân thiết vẫn mua sau một năm, ${pc(M.RETAIN)}; <b>mức hài lòng</b> ${M.CUST.sat.toFixed(1)} trên 5.</li>
        <li><b>Thị phần</b>: ${usd(F1.rev)} trong một thị trường địa phương ${usd(M.MKT.size)}, ${pc(M.SHARE_MKT)}.</li>
      </ul>
      <p>Các mục tiêu <b>vận hành</b> có KPI riêng: <b>chi phí trên mỗi đơn vị</b> (COGS ÷ số cốc = ${M.usd2(M.UNIT_COST)} một cốc), <b>chi phí giao hàng</b> (${M.usd2(M.DELIV_EACH)} một lần giao), <b>độ chính xác của đơn hàng</b> (${M.OPS.right.toLocaleString('en-US')} trong ${M.OPS.orders.toLocaleString('en-US')} đúng, ${pc(M.ACCURACY)}) và <b>tỷ lệ phần trăm giao hàng đúng hạn</b> (${pc(M.ON_TIME)}: trong hình, ${M.LATE} trong mỗi ${M.GRID} lần bị trễ).</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "Chi phí và giá trị của một khách hàng; năm mươi lần giao hàng",
  },
  {
    kicker: '4.2', title: "Các chuẩn so sánh", sub: "so với quá khứ, so với ngành",
    body: `
      <p class="lede">Một <b>chuẩn so sánh</b> là một điểm tham chiếu dùng để so dữ liệu với một tiêu chuẩn. Nó có thể là <b>nội bộ</b>, từ lịch sử của chính doanh nghiệp, hoặc <b>bên ngoài</b>, từ các tiêu chuẩn ngành.</p>
      ${benchTable}
      <p>Doanh nghiệp so sánh KPI với các chuẩn để đánh giá hiệu quả theo một tiêu chuẩn đã biết, và hai loại có thể cho kết quả trái ngược. Biên lợi nhuận gộp của ${M.BIZ} tốt hơn năm ngoái (${pc(F0.gpm)}) nhưng thua mức ${pc(M.BENCH[0].ind)} của ngành; tỷ lệ đúng hạn của nó giảm so với năm ngoái nhưng vẫn hơn ngành. Trong hình, vạch màu mực là năm ngoái, vạch màu xanh là ngành, và thanh màu đỏ là thấp hơn chuẩn của ngành.</p>
      <p>Chiều hướng rất quan trọng: với đa số KPI, cao hơn là tốt hơn, nhưng với một khoản chi phí như chi phí thu hút khách hàng, thấp hơn là tốt hơn, nên ${usd(M.CAC)} so với mức ${usd(M.BENCH[3].ind)} của ngành là kết quả tốt dù nó đã tăng từ ${usd(M.BENCH[3].last)}.</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "Bốn KPI so với hai chuẩn so sánh",
  },
  {
    kicker: '4.3', title: "Chiến lược và chiến thuật", sub: "một kế hoạch để đạt mục tiêu",
    body: `
      <p class="lede">Một <b>chiến lược</b> là một kế hoạch hay cách tiếp cận để đạt một mục tiêu. Chiến lược kinh doanh mô tả cách doanh nghiệp sẽ đạt các mục tiêu như <b>lợi thế cạnh tranh</b>, hoàn thành sứ mệnh, tăng doanh thu, giảm chi phí hoặc tăng lợi nhuận.</p>
      <p>Các doanh nghiệp theo đuổi những chiến lược khác nhau vì họ khác nhau về năng lực, bối cảnh cạnh tranh và ngành. Mục tiêu của ${M.BIZ} là nâng biên lợi nhuận hoạt động từ ${pc(M.GOAL.from)} lên ${pc(M.GOAL.to)} trong ${M.GOAL.years} năm; chiến lược của nó là ${M.STRAT}.</p>
      <p>Một chiến lược rõ ràng cho phép doanh nghiệp <b>huy động và căn chỉnh nguồn lực</b> vào một mục tiêu hay thách thức, nhờ đó dễ thành công hơn. Chiến lược sau đó định hướng các quyết định và việc chọn <b>chiến thuật</b>, tức các hành động thúc đẩy nó:</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>Để xác định một chiến lược, đánh giá nó có hiệu quả không và thay đổi nó, doanh nghiệp nhận diện, thu thập và theo dõi <b>dữ liệu</b> về ${M.DATA.slice(0, -1).join(', ')} và ${M.DATA.at(-1)}. Trong hình, kết quả chảy ngược từ mỗi chiến thuật qua dữ liệu về chiến lược.</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "Mục tiêu, chiến lược, chiến thuật, dữ liệu",
  },
  {
    kicker: '4.3', title: "Mô hình PACED", sub: "một cách cân nhắc để quyết định",
    body: `
      <p class="lede">Các nhà quản lý, và cả cá nhân, thường dùng một <b>quy trình cân nhắc</b> cho các quyết định lớn: xác định vấn đề, phát triển các phương án, đặt tiêu chí, và đánh giá các phương án để chọn ra phương án tốt nhất. <b>Mô hình PACED</b> đặt tên cho năm bước của nó.</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>Thứ tự rất quan trọng. Đặt ra <b>tiêu chí trước</b> khi đánh giá giúp nhà quản lý không chọn trước rồi mới đi tìm lý do, và liệt kê ít nhất hai <b>phương án</b> thực sự giúp quyết định không biến thành câu trả lời có hoặc không cho ý tưởng đầu tiên.</p>
      <p>Câu hỏi Quyết định kinh doanh của kỳ thi AP cũng theo các bước này: đề cho một doanh nghiệp, một vấn đề hoặc cơ hội và hai phương án, rồi yêu cầu nêu tiêu chí, so sánh có bằng chứng và đưa ra khuyến nghị.</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "Vấn đề, phương án, tiêu chí, đánh giá, quyết định",
  },
  {
    kicker: '4.3', title: "Tiêu chí quyết định và ROI", sub: "chi phí và lợi ích định lượng được và vô hình",
    body: `
      <p class="lede"><b>Tiêu chí ra quyết định</b> là các chi phí và lợi ích chính được cân nhắc khi quyết định. Một số tiêu chí <b>định lượng được</b>, như tác động lên chi phí sản xuất, tổng doanh số và lợi nhuận; một số khác <b>vô hình</b>, như tác động lên danh tiếng, sứ mệnh và các giá trị cốt lõi.</p>
      <p>Tiêu chí thường gồm một tiêu chí tài chính: phương án nào đem lại <b>tỷ suất hoàn vốn đầu tư</b> (ROI) lớn nhất, tức lợi nhuận tăng thêm mà một khoản đầu tư tạo ra chia cho chi phí của nó.</p>
      ${roiTable}
      <p>ROI của A là ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}; của B là ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}. A thêm nhiều lợi nhuận hơn tính bằng đô la, nhưng B sinh lời nhiều hơn trên mỗi đô la đầu tư.</p>
      <p>Các tiêu chí khác là:</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "Chi phí, lợi nhuận tăng thêm và ROI",
  },
  {
    kicker: '4.3', title: "Cân nhắc các phương án", sub: "khuôn khổ phân tích, sự đánh đổi và dữ liệu chưa hoàn hảo",
    body: `
      <p class="lede">Nhà quản lý dùng các <b>khuôn khổ chiến lược</b> để đánh giá các phương án: chúng cho phép doanh nghiệp cân nhắc một cách có hệ thống các biến số bên trong và bên ngoài của mỗi lựa chọn so với mục tiêu và chiến lược dài hạn. Ma trận quyết định có trọng số là một trong những công cụ đơn giản nhất.</p>
      ${matTable}
      <p>Mỗi điểm được nhân với trọng số của tiêu chí và các tích được cộng lại: A được ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}, còn B được ${M.TOT0.B.toFixed(1)}. B thắng, sát nút.</p>
      <p>Nhưng các tiêu chí <b>mâu thuẫn</b> nhau, và ai đó phải quyết định mỗi tiêu chí quan trọng đến đâu. Trong hình, trọng số của thương hiệu và sứ mệnh tăng lên ${M.W1[1].toFixed(1)} còn trọng số của ROI giảm xuống ${M.W1[0].toFixed(1)}: tổng của A tăng lên ${M.TOT1.A.toFixed(1)} và của B giảm xuống ${M.TOT1.B.toFixed(1)}. Kết quả đảo chiều ở khoảng một phần ba quãng đường.</p>
      <p>Nhà quản lý thường phải ưu tiên các tiêu chí mâu thuẫn với <b>dữ liệu hạn chế hoặc chưa hoàn hảo</b>, ở đây là lợi nhuận dự kiến và điểm số phỏng đoán, nên ngay cả một quyết định cẩn trọng cũng có thể hóa ra sai. Một quy trình tốt làm cho lập luận hiện rõ, để có thể kiểm tra và điều chỉnh khi có thêm dữ liệu.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "Một ma trận quyết định có trọng số",
  },
  {
    kicker: '4.4', title: "Năm lực lượng của Porter", sub: "một thị trường khó sinh lời đến mức nào",
    body: `
      <p class="lede"><b>Năm lực lượng của Porter</b>, do Michael Porter của Trường Kinh doanh Harvard trình bày trên <i>Harvard Business Review</i> năm 1979, là một khuôn khổ để đánh giá mức độ cạnh tranh, sức hấp dẫn và khả năng sinh lời tiềm tàng của một thị trường. Doanh nghiệp có thể dùng nó để quyết định nên gia nhập thị trường mới nào, hoặc áp dụng chiến lược giá nào.</p>
      <p>Mỗi lực lượng mô tả quyền lực của một nhóm có thể đe dọa khả năng cạnh tranh của doanh nghiệp như thế nào:</p>
      <ul>
        <li><b>Cạnh tranh giữa các đối thủ</b>: mức độ các doanh nghiệp hiện có cạnh tranh gay gắt đến đâu, được quyết định bởi số đối thủ, mức độ khác biệt hóa sản phẩm của họ và sức mạnh định giá của họ. Đây thường là lực lượng mạnh nhất.</li>
        <li><b>Mối đe dọa từ người mới gia nhập</b>: doanh nghiệp mới dễ gia nhập đến đâu, được quyết định bởi các <b>rào cản gia nhập</b>.</li>
        <li><b>Mối đe dọa từ sản phẩm thay thế</b>: những sản phẩm đáp ứng cùng nhu cầu của khách hàng nhưng không phải đối thủ trực tiếp, như pha cà phê tại nhà đối với một quán cà phê.</li>
        <li><b>Quyền lực của khách hàng</b>: sức mạnh của người mua trong việc ép giá xuống, phụ thuộc vào số lượng khách hàng, chi phí thu hút khách hàng và <b>chi phí chuyển đổi</b>, tức chi phí tiền bạc và tâm lý khi đổi sản phẩm hoặc thương hiệu.</li>
        <li><b>Quyền lực của nhà cung cấp</b>: khả năng của các bên cung ứng nguồn lực trong việc tăng chi phí đầu vào, tức giá nguyên liệu thô và linh kiện. Mức độ cạnh tranh của thị trường nguồn lực quyết định nhà cung cấp có bao nhiêu quyền lực.</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "Năm lực lượng quanh một thị trường",
  },
  {
    kicker: '4.4', title: "Đọc năm lực lượng", sub: "lực lượng mạnh, thị trường kém hấp dẫn",
    body: `
      <p class="lede">Một thị trường <b>kém hấp dẫn hơn</b> khi các lực lượng cạnh tranh mạnh, vì chúng cắt giảm lợi nhuận tiềm năng, và <b>hấp dẫn hơn</b> khi chúng yếu.</p>
      ${forceTable}
      <p>Để đánh giá từng lực lượng, doanh nghiệp tự hỏi: có bao nhiêu đối thủ trực tiếp, và sản phẩm của họ giống nhau đến đâu? Rào cản gia nhập cao đến mức nào? Khách hàng dễ đáp ứng nhu cầu bằng cách khác đến đâu? Có bao nhiêu khách hàng, mỗi người chiếm bao nhiêu phần, và họ phải trả bao nhiêu để chuyển đổi? Doanh nghiệp có thể dùng bao nhiêu nhà cung cấp, và chuyển đổi sẽ tốn bao nhiêu?</p>
      <p>Thị trường cà phê địa phương của ${M.BIZ} được chấm ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}, mỗi mục trên 5: ${M.FORCE_SUM} trên 25. Cạnh tranh, gia nhập và sản phẩm thay thế là các lực lượng mạnh; khách hàng đông và nhỏ nên yếu; nhà cung cấp ở mức giữa. Trong hình, từng lực lượng lần lượt quét từ yếu đến mạnh, và khối ở giữa, phần còn lại để làm ra, thu hẹp lại khi các lực lượng cộng dồn.</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "Từng lực lượng, từ yếu đến mạnh",
  },
  {
    kicker: '4.4', title: "Phân tích SWOT", sub: "điểm mạnh, điểm yếu, cơ hội, thách thức",
    body: `
      <p class="lede"><b>Phân tích SWOT</b> là một khuôn khổ để đánh giá các yếu tố bên trong và bên ngoài ảnh hưởng đến khả năng đạt mục tiêu và giữ được sức cạnh tranh của doanh nghiệp.</p>
      <ul>
        <li><b>Điểm mạnh</b> là lợi thế bên trong: năng lực cốt lõi, mức độ nhận diện thương hiệu, sở hữu trí tuệ, chất lượng sản phẩm, nguồn vốn dồi dào, nhân viên có kỹ năng, chuỗi cung ứng hiệu quả.</li>
        <li><b>Điểm yếu</b> là bất lợi bên trong: thiếu năng lực cốt lõi, mức độ nhận diện thương hiệu thấp, sản phẩm có khiếm khuyết, nguồn vốn hạn chế, khó tuyển nhân viên có kỹ năng, dịch vụ khách hàng kém, công nghệ lạc hậu, rủi ro chuỗi cung ứng.</li>
        <li><b>Cơ hội</b> là các yếu tố bên ngoài ngoài tầm kiểm soát của doanh nghiệp nhưng có thể giúp ích cho nó: thị trường tăng trưởng, cạnh tranh giảm, công nghệ mới, thay đổi thuận lợi trong quy định của chính phủ.</li>
        <li><b>Thách thức</b> là các yếu tố bên ngoài ngoài tầm kiểm soát của nó và có thể gây hại: chi phí đầu vào tăng, thiên tai, quy định bất lợi, và <b>đổi mới mang tính đột phá</b> làm thay đổi cách khách hàng đáp ứng nhu cầu của họ.</li>
      </ul>
      <p>Phép thử để phân loại một yếu tố là hai câu hỏi: nó nằm bên trong hay bên ngoài doanh nghiệp, và nó có lợi hay có hại? Hình lần lượt xếp các yếu tố của ${M.BIZ} vào bảng.</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "Một bảng SWOT",
  },
  {
    kicker: '4.4', title: "Áp dụng SWOT", sub: "từ bảng phân tích đến chiến lược",
    body: `
      <p class="lede">Phân tích SWOT xem xét <b>năng lực nội tại</b> của doanh nghiệp (nguồn lực tài chính, vật chất và nhân lực, và các tài sản vô hình như mức độ nhận diện thương hiệu, danh tiếng và sở hữu trí tuệ) rồi quyết định mỗi năng lực là điểm mạnh hay điểm yếu bằng cách so với đối thủ, chuẩn mực ngành, kết quả trong quá khứ và bối cảnh bên ngoài.</p>
      <p>Nó đánh giá các <b>yếu tố bên ngoài</b> (quy mô tiềm năng của thị trường, sở thích của khách hàng, các yếu tố <b>PESTEL</b>, tức ${M.PESTEL.slice(0, -1).join(', ')} và ${M.PESTEL.at(-1)}, và Năm lực lượng của Porter) để quyết định môi trường có thuận lợi hay không.</p>
      ${swotTable}
      <p>Các kết quả định hướng các quyết định chiến lược: <b>phát huy</b> điểm mạnh, <b>khắc phục</b> điểm yếu, <b>tận dụng</b> cơ hội và <b>ứng phó</b> thách thức. Với ${M.BIZ}:</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "Từ SWOT đến hành động",
  },
];

export const PLATES = {
  functions: { text: "Bốn chức năng của quản lý, như các trạm trên một vòng lặp: đánh giá dẫn quay lại lập kế hoạch.", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "Điều mà quản lý điều hành: nguồn nhân lực (nhân viên), nguồn lực tài chính (tiền) và nguồn lực vật chất (thiết bị, tòa nhà).", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "tiền, tín dụng" : "máy rang, quán cà phê, xe tải nhỏ"]) },
  work: { text: "Quản lý trong thực tế, đi vòng quanh chu trình.", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "Tổng giám đốc điều hành lãnh đạo toàn bộ doanh nghiệp và chịu trách nhiệm trước các chủ sở hữu.", facts: () => [['level', 'executive']] },
  mission: { text: "Tầm nhìn và sứ mệnh mà công việc của mọi phòng ban đều hướng theo.", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "Các quản lý phòng ban lãnh đạo các phòng ban chuyên môn và điều phối công việc của nhân viên.", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "Các giám sát viên chỉ đạo công việc hằng ngày của những nhân viên báo cáo cho họ.", facts: () => [['level', "tuyến đầu"]] },
  links: { text: "Đường báo cáo: mỗi người báo cáo cho một quản lý ở cấp trên.", facts: () => [] },
  flow: { text: "Một chỉ thị chạy xuống một phòng ban (màu đỏ); một báo cáo đi ngược lên (màu xanh).", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "Một nhà lãnh đạo giao tiếp với mọi bên liên quan: nói rõ ràng và thuyết phục, lắng nghe, và hành động dựa trên phản hồi.", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "Những người mà các nhà lãnh đạo của doanh nghiệp làm việc cùng.", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "Một thông điệp đi (màu đỏ) và phản hồi quay lại (màu xanh).", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}: công việc tự mình làm là nơi các năng lực cốt lõi của nó nằm.`, facts: () => [["nhiệm vụ bên trong", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "Công việc hằng ngày, mỗi nhiệm vụ cần một năng lực.", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["do", t.who], ['competency', t.comp]]; } },
  staff: { text: "Nhân viên được tuyển, hoặc được đào tạo, về năng lực mà mỗi nhiệm vụ cần.", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "Công việc ngoài các năng lực cốt lõi, mua từ các công ty khác.", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "Lương theo giờ (màu mực), lương tháng (màu xám) và hoa hồng (màu xanh) cho một tuần giả định.", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `Lương theo sản phẩm: $${M.PAY.piece} cho mỗi đơn vị làm ra. Nó trả nhiều nhất trong tuần bận và ít nhất trong tuần ế.`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "Sản lượng của tuần, từ ế đến bận.", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "Tổng thù lao: lương cộng phúc lợi. Giả định.", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "Chi phí thay một quản lý nghỉ việc. Giả định.", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "Chi phí giữ một người: một đợt tăng lương và một khoản thưởng. Giả định.", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `Các KPI của ${M.BIZ}, mỗi loại mục tiêu một KPI.`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)} (chỉ tiêu ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `Một mục tiêu ${d.k}, đo bằng ${d.kpi}. ${M.met(d) ? "Đạt chỉ tiêu." : "Chưa đạt chỉ tiêu."}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "Doanh thu mỗi năm được chia thành COGS, chi phí hoạt động và lợi nhuận hoạt động.", facts: () => M.FIN.map(y => [y.yr, `doanh thu ${usd(y.rev)}, COGS ${usd(y.cogs)}, chi phí hoạt động ${usd(y.opex)}`]) },
  opprofit: { text: "Lợi nhuận hoạt động: doanh thu − COGS − chi phí hoạt động.", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}, biên lợi nhuận ${pc(y.opm)}`]) },
  cash: { text: "Dòng tiền: thay đổi của tiền mặt trong năm. Lợi nhuận và tiền mặt không phải là một.", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "Chi phí thu hút khách hàng: chi tiêu marketing ÷ khách hàng mới.", facts: () => [['spending', usd(M.CUST.spend)], ["khách hàng mới", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "Giá trị vòng đời khách hàng: đơn hàng trung bình × số đơn một năm × số năm, được dựng ở đây từng năm một.", facts: () => [['order', `$${M.CUST.order}`], ["một năm", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `Giao hàng đúng hạn, ${M.GRID} lần một nhóm: màu đỏ là những lần trễ.`, facts: () => [["đúng hạn", pc(M.ON_TIME)], ["độ chính xác của đơn hàng", pc(M.ACCURACY)], ["chi phí một lần giao", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "Các KPI của năm nay, mỗi KPI trên thang riêng của nó.", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["năm nay", b.fmt(b.v)], ["so với năm ngoái", M.beats(b, b.last) ? 'better' : 'worse'], ["so với ngành", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "Một chuẩn so sánh nội bộ: quá khứ của chính doanh nghiệp.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "Một chuẩn so sánh bên ngoài: tiêu chuẩn của ngành.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "Mục tiêu mà chiến lược phục vụ.", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "Chiến lược: cách doanh nghiệp sẽ đạt mục tiêu.", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "Chiến thuật: các hành động thực hiện chiến lược.", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "Dữ liệu xác định, đánh giá và điều chỉnh chiến lược.", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "Mô hình PACED: năm bước của một quyết định có cân nhắc.", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "Hai phương án đang được đặt lên bàn.", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "Quyết định, đi qua các bước.", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "Chi phí ban đầu của mỗi phương án.", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "Lợi nhuận tăng thêm mà mỗi phương án được dự kiến tạo ra mỗi năm.", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "Tỷ suất hoàn vốn đầu tư: lợi nhuận tăng thêm ÷ chi phí đầu tư.", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "Mỗi phương án được chấm từ 1–5 theo từng tiêu chí; 5 là tốt nhất (với rủi ro, 5 là ít rủi ro nhất).", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}, B ${M.SCORE.B[i]}`]) },
  weights: { text: "Mỗi tiêu chí quan trọng đến đâu. Chuyển trọng số từ ROI sang thương hiệu sẽ đảo ngược quyết định.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "Các tổng có trọng số: tổng cao hơn (màu đỏ) thắng.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `Thị trường cà phê địa phương của ${M.BIZ}: Juniper (màu xanh) và các đối thủ.`, facts: () => [] },
  potential: { text: "Phần lợi nhuận các lực lượng để lại cho doanh nghiệp: nó thu hẹp khi chúng mạnh lên.", facts: () => [['forces', `${M.FORCE_SUM} trên 25`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `${f.v} trên 5`], ["mạnh khi", f.strong], ["yếu khi", f.weak]] }])),
  swotboard: { text: "SWOT: các hàng là bên trong và bên ngoài doanh nghiệp, các cột là có lợi và có hại.", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `Các yếu tố của ${M.BIZ}, mỗi yếu tố được xếp vào góc phần tư của nó.`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "Việc cần làm với mỗi góc phần tư.", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
