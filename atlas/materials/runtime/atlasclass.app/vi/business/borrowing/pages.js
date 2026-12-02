// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APY ở mức APR 6%", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["quy tắc 72", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["số tiền tối thiểu để mở", ...M.VEH.map(v => money(v.min))],
  ["phí hằng tháng", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "rút bất cứ lúc nào", "rút bất cứ lúc nào, có một số séc", `khóa ${M.VEH[2].lock} tháng; phạt nếu rút trước hạn`],
  [`một năm trên ${money(M.VEH_BIG)}`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`một năm trên ${money(M.VEH_SMALL)}`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `lãi trong năm đầu trên ${money(M.KIND_PRINC)}`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["điểm FICO", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["APR được đề nghị", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "khoản thanh toán hằng tháng", "tổng tiền lãi"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "khoản thanh toán đầu tiên", "số tháng để trả hết", "tổng tiền lãi"], [
  [`mức tối thiểu (${pc(C.minPct, 0)}, ít nhất ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months} (${Math.floor(M.CARD_MIN.months / 12)} năm ${M.CARD_MIN.months % 12} tháng)`, m2(M.CARD_MIN.interest)],
  [`${money(C.fixed)} mỗi tháng`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "khoản trả trước", 'borrowed', 'APR', "khoản thanh toán hằng tháng", "tổng tiền lãi"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "Chương 3", title: "Tiết kiệm và vay mượn cá nhân", sub: "lãi nhận được, lãi phải trả",
    body: `
      <p class="lede">Lãi suất là cái giá của tiền theo thời gian. Người gửi tiết kiệm được trả lãi; người đi vay phải trả lãi. Cùng một phép tính chạy theo cả hai chiều.</p>
      <p>Hình đưa ${money(M.OPEN.d)} mỗi tháng vào một tài khoản trả ${pc(M.OPEN.apr, 0)} một năm, ghép lãi hằng tháng, trong ${M.OPEN.years} năm. Tiền gửi lên tới ${money(M.OPEN_IN)} (màu xanh). Số dư đạt ${money(M.OPEN_END)}: ${money(M.OPEN_INT)} còn lại là lãi (màu đỏ), phần lớn là lãi sinh ra từ lãi đã kiếm trước đó.</p>
      <p>Lật ngược lại, số dư thẻ tín dụng với lãi suất ${pc(C.apr, 0)} cũng tăng theo cách đó nhưng chống lại người đi vay: chỉ trả mức tối thiểu cho ${money(C.B)} mất ${Math.floor(M.CARD_MIN.months / 12)} năm và tốn ${money(M.CARD_MIN.interest)} tiền lãi.</p>
      <p>Chương này theo chân một người tiêu dùng đi qua hệ thống tài chính: trước hết là một <b>người tiết kiệm</b>, chọn tiết kiệm bao nhiêu và cất ở đâu; rồi là một <b>người đi vay</b>, chọn khoản vay, xây dựng tín dụng và quản lý nợ.</p>
      <p>Đây là Unit 3, Phần 1 của AP Business with Personal Finance. Unit 3 Phần 1 và Phần 2 cộng lại chiếm 25–35% phần trắc nghiệm, và câu hỏi tự luận Personal Finance yêu cầu bạn đọc các con số của một hộ gia đình và đề xuất cách hộ đó đạt được mục tiêu.</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "Tiền gửi, và lãi trên chúng",
  },
  {
    kicker: '3.1', title: "Vì sao người ta tiết kiệm", sub: "thu nhập, chi tiêu và mục tiêu",
    body: `
      <p class="lede">Hầu hết người tiêu dùng <b>kiếm thu nhập</b> bằng cách làm việc cho một tổ chức: một doanh nghiệp, một tổ chức phi lợi nhuận hay một cơ quan chính phủ. Những người khác kiếm thu nhập từ tự kinh doanh, bất động sản cho thuê, các chương trình của chính phủ, đầu tư hoặc tài khoản hưu trí.</p>
      <p>Thu nhập được chi cho các sản phẩm giải quyết vấn đề, nhu cầu và mong muốn, và phần không chi có thể được <b>tiết kiệm</b>. Hình chia lương thực nhận ${money(P.net)} của một tháng giả định: ${money(P.spend)} chi tiêu và ${money(M.SAVE)} tiết kiệm, tức ${pc(M.SAVE_RATE, 0)}.</p>
      <p>Mọi người tiết kiệm cho:</p>
      <ul>
        <li><b>những khoản mua lớn trong tương lai</b>: một chiếc xe, một căn nhà, học phí đại học;</li>
        <li><b>trường hợp khẩn cấp</b>: mất việc, bệnh tật, sửa xe;</li>
        <li><b>hưu trí</b>: một nguồn thu nhập khi họ ngừng làm việc.</li>
      </ul>
      <p>${money(M.SAVE)} được chia cho ba mục tiêu mỗi tháng: ${P.goals.map(([n, a]) => `${money(a)} tới ${n}`).join(', ')}. Sau ${P.months} tháng đó là ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}.</p>
      <p>Tiết kiệm với một mục tiêu trong đầu dễ hơn là tiết kiệm phần còn dư: mục tiêu đặt ra một số tiền, một thời hạn và một lý do để tiếp tục.</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "Lương của một tháng, và ba mục tiêu",
  },
  {
    kicker: '3.1', title: "Lãi đơn và lãi kép", sub: "tiết kiệm xây nên một tài sản sinh lãi",
    body: `
      <p class="lede">Tiền tiết kiệm là một <b>tài sản</b> cá nhân, và nó có thể sinh <b>lãi</b>: khoản ngân hàng hay quỹ tín dụng trả cho việc sử dụng tiền, và là nguồn thu nhập hiện tại hoặc tương lai.</p>
      <p>Khoản lãi mà người tiết kiệm kiếm được phụ thuộc vào <b>lãi suất</b>, <b>số tiền tiết kiệm</b>, <b>loại hình tiết kiệm</b> (ở phần sau của chương này), và <b>điều kiện của nền kinh tế</b>, vốn làm lãi suất tăng giảm.</p>
      <p><b>Lãi đơn</b> chỉ được trả trên tiền gốc: ${money(S.P)} với lãi suất ${pc(S.r, 0)} kiếm được ${money(S.P * S.r)} mỗi năm, tức ${money(M.SI_SIMPLE)} sau ${S.years} năm.</p>
      <p><b>Lãi kép</b> được trả trên toàn bộ số dư, gồm cả lãi đã kiếm. Năm thứ nhất ${money(S.P)} kiếm được ${money(S.P * S.r)}, lên ${m2(M.SI_Y1)}; năm thứ hai nó kiếm được ${m2(M.SI_Y1 * S.r)}, lên ${m2(M.SI_Y2)}. Sau ${S.years} năm:</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>Nói chung, <i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>, trong đó <i>P</i> là tiền gốc, <i>r</i> là lãi suất hằng năm, <i>n</i> là số lần ghép lãi trong một năm và <i>t</i> là số năm. Dải màu đỏ là lãi trên lãi: ${m2(M.SI_COMP - M.SI_SIMPLE)} vào năm thứ ${S.years}. Thời gian làm phần lớn công việc, đó là lý do bắt đầu sớm quan trọng.</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "Lãi đơn so với lãi kép",
  },
  {
    kicker: '3.1', title: "APR, APY và thời gian", sub: "lãi ghép bao nhiêu lần, và tiền mất bao lâu để nhân đôi",
    body: `
      <p class="lede">Lãi suất của một tài khoản có thể được nêu theo hai cách. <b>APR</b> (lãi suất phần trăm hằng năm) là lãi suất hằng năm trước khi ghép lãi. <b>APY</b> (lợi suất phần trăm hằng năm) là số dư thực sự kiếm được trong một năm, đã tính cả ghép lãi.</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>Lãi càng được ghép thường xuyên, APY càng cao với cùng một APR. Tài khoản tiết kiệm và chứng chỉ tiền gửi (CD) quảng cáo APY của mình, nên các đề nghị có thể so sánh trực tiếp; các khoản vay và thẻ tín dụng được nêu bằng APR.</p>
      <p><b>Quy tắc 72</b> ước tính thời gian để tiền nhân đôi: 72 chia cho lãi suất hằng năm tính theo phần trăm. Hình làm ${money(S.P)} tăng ở ba mức lãi suất:</p>
      ${dblTable}
      <p>Nhân đôi lãi suất thì thời gian nhân đôi giảm xấp xỉ một nửa. Trong cả một đời làm việc, sự khác biệt rất lớn: ở mức ${pc(M.DBL[1], 0)}, tiền nhân đôi khoảng bốn lần trong ${4 * M.DBL72[1]} năm, gấp mười sáu lần ban đầu; ở mức ${pc(M.DBL[0], 0)}, chỉ hai lần.</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "Nhân đôi ở mức 3, 6 và 9 phần trăm",
  },
  {
    kicker: '3.1', title: "Các ưu đãi để tiết kiệm", sub: "kế hoạch tự động, kế hoạch hưu trí, tài khoản tiết kiệm y tế",
    body: `
      <p class="lede">Các chương trình có thể làm cho việc tiết kiệm dễ hơn, hoặc rẻ hơn.</p>
      <ul>
        <li><b>Kế hoạch tiết kiệm tự động</b> chuyển một khoản thu nhập cố định vào tiết kiệm mỗi kỳ lương, trước khi nó kịp bị chi tiêu.</li>
        <li><b>Kế hoạch tiết kiệm hưu trí</b>, chẳng hạn 401(k) của người sử dụng lao động hay IRA, cho phép cá nhân tiết kiệm thuế khi tiết kiệm cho hưu trí. Nhiều người sử dụng lao động bổ sung một <b>khoản đóng góp tương ứng</b>.</li>
        <li><b>Tài khoản tiết kiệm y tế</b> (HSA) cho phép cá nhân tiết kiệm thuế trên số tiền để dành cho các chi phí liên quan đến sức khỏe.</li>
      </ul>
      <p>Trong một trường hợp giả định, một người lao động bỏ ${money(I.contrib)} từ mỗi kỳ lương vào một kế hoạch hưu trí trước thuế. Thuế thu nhập ${pc(I.tax, 0)} không bị tính trên ${money(I.contrib)} đó, nên lương thực lĩnh chỉ giảm ${money(M.INC_TAKE)}: ${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}.</p>
      <p>Người sử dụng lao động đóng góp tương ứng ${pc(I.match, 0)} khoản đóng góp, tức ${money(M.INC_MATCH)}. Như vậy ${money(M.INC_TOTAL)} vào tiết kiệm với ${money(M.INC_TAKE)} lương thực lĩnh: gần ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} đô la tiết kiệm được cho mỗi đô la từ bỏ.</p>
      <p>Khoản đóng góp tương ứng không nhận là tiền bỏ lại trên bàn, đó là lý do một hộ gia đình còn chút dư địa trong ngân sách thường đóng góp ít nhất đủ để nhận trọn phần tương ứng.</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "Một khoản đóng góp $200",
  },
  {
    kicker: '3.1', title: "Những rào cản đối với tiết kiệm", sub: "thu nhập, chi phí và tâm lý",
    body: `
      <p class="lede">Một số rào cản đối với tiết kiệm liên quan đến tiền: <b>thu nhập không ổn định</b> (công việc theo mùa, việc làm tự do theo hợp đồng ngắn, hoa hồng) hoặc <b>chi phí thường xuyên vượt quá thu nhập</b>, khiến không còn gì để tiết kiệm.</p>
      <p>Những rào cản khác thuộc về tâm lý:</p>
      <ul>
        <li><b>Thỏa mãn tức thì</b>: một phần thưởng ngay bây giờ cảm giác lớn hơn một phần thưởng to hơn về sau.</li>
        <li><b>Mua sắm bốc đồng</b>: những khoản mua không dự tính lấn át kế hoạch.</li>
        <li><b>Lạm phát lối sống</b>: chi tiêu tăng khi thu nhập tăng, nên một lần tăng lương không bao giờ trở thành tiền tiết kiệm.</li>
      </ul>
      <p>Hình theo dõi một người lao động giả định kiếm ${money(L.inc0)} một năm, với mức tăng lương ${pc(L.g, 0)} mỗi năm. Chi tiêu bắt đầu ở mức ${money(L.spend0)}. Nếu chi tiêu theo kịp thu nhập (màu đỏ), người đó tiết kiệm ${money(L.inc0 - L.spend0)} trong năm đầu và ${money(M.LIFE_SAVED_A)} trong ${L.years} năm. Nếu chi tiêu được giữ ở mức tăng ${pc(L.held, 0)}, xấp xỉ tốc độ của giá cả (màu xanh), phần lớn mỗi lần tăng lương được tiết kiệm: ${money(M.LIFE_SAVED_B)} trong cùng ${L.years} năm đó.</p>
      <p>Tự động hóa việc tiết kiệm, đặt mục tiêu và chờ đợi trước những khoản mua không dự tính đều chống lại các lực này.</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "Lạm phát lối sống",
  },
  {
    kicker: '3.1', title: "Các yếu tố PESTEL và tiết kiệm", sub: "nền kinh tế, lạm phát, thuế và pháp luật",
    body: `
      <p class="lede">Các yếu tố bên ngoài hộ gia đình làm thay đổi cả giá trị của việc tiết kiệm lẫn mức độ khó khăn của nó.</p>
      <p><b>Kinh tế.</b> Sự ổn định và hiệu quả của nền kinh tế ảnh hưởng đến thu nhập và chi phí sinh hoạt. Trong một nền kinh tế yếu, người ta có thể mất thu nhập; trong một nền kinh tế mạnh, chi phí sinh hoạt có thể tăng. Cả hai đều có thể để lại ít tiền hơn sau các chi phí cần thiết để tiết kiệm.</p>
      <p><b>Lạm phát</b>, sự tăng giá của hàng hóa và dịch vụ, làm xói mòn <b>sức mua</b> của tiền tiết kiệm: cùng số đô la mua được ít hơn về sau. Hình giữ ${money(F.P)} trong một tài khoản trả ${pc(F.rate, 0)} trong khi giá tăng ${pc(F.infl, 0)} một năm. Sau ${F.years} năm số dư là ${money(M.INF_NOM)} (màu xanh), nhưng nó mua được thứ mà ${money(M.INF_REAL)} mua được ngày nay (màu đỏ). Khoản mất mát dự kiến có thể làm nản lòng việc tiết kiệm, hoặc đẩy người tiết kiệm sang các hình thức trả cao hơn.</p>
      <p><b>Chính trị.</b> Chính sách thuế của chính phủ có thể khuyến khích tiết kiệm: cá nhân có thể loại khỏi thu nhập chịu thuế số tiền họ bỏ vào các tài khoản được chỉ định cho hưu trí, chăm sóc sức khỏe, chăm sóc trẻ em hoặc các mục đích khác.</p>
      <p><b>Pháp lý.</b> Các cơ quan chính phủ quản lý các tổ chức tài chính như ngân hàng thương mại và quỹ tín dụng, để bảo vệ người tiêu dùng và giữ cho các tổ chức ổn định. FDIC bảo hiểm tiền gửi tại ngân hàng, NCUA bảo hiểm tại quỹ tín dụng, và Cục Bảo vệ Tài chính Người tiêu dùng (Consumer Financial Protection Bureau) thực thi luật tài chính tiêu dùng.</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "Đô la, và thứ chúng mua được",
  },
  {
    kicker: '3.1', title: "Một kế hoạch tiết kiệm", sub: "bao nhiêu, cho việc gì, trước khi nào",
    body: `
      <p class="lede">Mức một người tiêu dùng tiết kiệm phụ thuộc vào các <b>mục tiêu</b> cá nhân và tài chính, cùng <b>thu nhập và chi phí</b> hiện tại. Những người có mục tiêu rõ ràng và ít rào cản hơn có khả năng tiết kiệm nhiều hơn.</p>
      <p>Một kế hoạch biến mục tiêu thành số tiền hằng tháng. Một người tiết kiệm giả định muốn có ${money(G.amt)} làm khoản trả trước mua xe trong ${G.months} tháng, trong một tài khoản trả APR ${pc(G.apr, 0)} ghép lãi hằng tháng. Với lãi ${pc(G.apr, 0)} ÷ 12 mỗi tháng, khoản gửi mỗi tháng là</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>Tiền gửi tổng cộng ${m2(M.GOAL_IN)} (màu xanh); lãi thêm ${m2(M.GOAL_INT)} (màu đỏ). Không có lãi thì sẽ cần ${m2(G.amt / G.months)} mỗi tháng. Một khung thời gian ngắn để lãi làm được rất ít: phần lớn một mục tiêu ngắn hạn là tiền gửi của chính người tiết kiệm.</p>
      <p><b>Quỹ khẩn cấp</b> thường đi trước. Một quy tắc ngón tay cái phổ biến là ${M.EMERG.lo} đến ${M.EMERG.hi} tháng chi phí thiết yếu: với ${money(M.EMERG.essentials)} chi phí thiết yếu mỗi tháng, tức ${money(M.EMERG.lo * M.EMERG.essentials)} đến ${money(M.EMERG.hi * M.EMERG.essentials)}, giữ ở nơi có thể lấy nhanh và an toàn.</p>
      <p>Sau đó kế hoạch kiểm tra ngân sách: ${m2(M.GOAL_DEP)} mỗi tháng có thể lấy ra từ thu nhập sau chi phí không? Nếu không, số tiền của mục tiêu, thời hạn của nó hoặc khoản chi tiêu phải thay đổi.</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "Tiền gửi hướng tới một mục tiêu",
  },
  {
    kicker: '3.1', title: "Các hình thức tiết kiệm", sub: "tài khoản tiết kiệm, tài khoản thị trường tiền tệ và chứng chỉ tiền gửi",
    body: `
      <p class="lede">Người tiêu dùng chọn cách thức và nơi giữ tiền tiết kiệm dựa vào số tiền họ tiết kiệm, mục tiêu, khung thời gian, các yếu tố PESTEL, cùng lợi ích và chi phí của các <b>hình thức tiết kiệm</b> mà ngân hàng và quỹ tín dụng cung cấp.</p>
      <ul>
        <li><b>Tài khoản tiết kiệm</b> là một tài khoản tiền gửi thường trả lãi. Nó có thể thu phí hằng tháng.</li>
        <li><b>Tài khoản thị trường tiền tệ</b> tương tự, nhưng có thể yêu cầu khoản gửi tối thiểu lớn hơn, thu phí hằng tháng cao hơn, trả lãi suất cao hơn và cho phép rút tiền mặt dễ dàng hơn.</li>
        <li><b>Chứng chỉ tiền gửi</b> (CD) thường trả lãi suất cao nhất trong ba loại và không thu phí hằng tháng, nhưng tiền bị khóa trong một thời gian nhất định, thường từ một tháng đến năm năm, và thường yêu cầu khoản gửi tối thiểu lớn hơn.</li>
      </ul>
      <p>Các điều khoản giả định tại một ngân hàng:</p>
      ${vehTable}
      <p>Sự đánh đổi: lãi cao hơn đi kèm mức tối thiểu cao hơn hoặc khả năng rút tiền kém hơn. Với ${money(M.VEH_BIG)}, CD kiếm được nhiều nhất. Với ${money(M.VEH_SMALL)}, dưới mức tối thiểu của tài khoản thị trường tiền tệ, phí của nó vượt quá lãi, và tài khoản tiết kiệm thắng trừ khi tiền có thể bị khóa lại.</p>
      <p>Người tiêu dùng cũng cân nhắc rủi ro, vị trí, sự tiện lợi và danh tiếng. Cả ba đều được <b>bảo hiểm liên bang</b>: nếu ngân hàng phá sản, người gửi không mất khoản tiền gửi, tối đa ${money(M.FDIC.limit)} cho mỗi người gửi, mỗi ngân hàng, mỗi loại quyền sở hữu. Một người có ${money(M.FDIC.bal)} đứng tên một mình tại một ngân hàng có ${money(M.FDIC_OVER)} không được bảo hiểm.</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "Lãi một năm, trừ phí",
  },
  {
    kicker: '3.1', title: "Tài khoản vãng lai, ứng dụng thanh toán và tiền mã hóa", sub: "phần tiền còn lại nằm ở đâu",
    body: `
      <p class="lede">Tiền không tiết kiệm có thể được giữ dưới dạng <b>tiền mặt</b> hoặc trong một <b>tài khoản vãng lai</b>, một tài khoản tiền gửi cũng được bảo hiểm liên bang.</p>
      <p>Tài khoản vãng lai được thiết kế cho các giao dịch thường xuyên: gửi tiền, rút tiền, mua hàng bằng thẻ ghi nợ và thanh toán. Chúng thường trả ít hoặc không trả lãi và có thể thu phí, chẳng hạn phí duy trì hằng tháng và <b>phí thấu chi</b> khi chi nhiều hơn số dư. Người tiêu dùng chọn một tài khoản theo phí, khả năng tiếp cận (máy ATM, ngân hàng trực tuyến) và sự tiện lợi cho chi tiêu hằng ngày.</p>
      <p>Một số người giữ tiền tiết kiệm trong:</p>
      <ul>
        <li><b>tài khoản thanh toán di động</b>, giúp dễ dàng tiêu tiền;</li>
        <li><b>tài khoản tiền mã hóa</b>, mà người dùng hy vọng sẽ tăng giá trị như một tài sản, dù giá của nó cũng có thể giảm mạnh.</li>
      </ul>
      <p>Trừ khi do một tổ chức tài chính được bảo hiểm cung cấp, những loại này <b>không được bảo hiểm liên bang</b> và thường không trả lãi.</p>
      <p>Hình lập bản đồ nơi tiền có thể nằm theo mức độ dễ lấy ra và mức lãi nó trả: màu xanh được bảo hiểm, màu đỏ không. Không hình thức nào tốt nhất ở cả hai mặt: càng dễ lấy thì lãi càng ít. Một hộ gia đình thường chia tiền của mình ra: tài khoản vãng lai cho chi tiêu, tài khoản tiết kiệm cho quỹ khẩn cấp, CD hoặc tài khoản thị trường tiền tệ cho số tiền chưa cần dùng sớm.</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "Khả năng rút tiền so với lãi",
  },
  {
    kicker: '3.2', title: "Vì sao người ta vay, và ai cho vay", sub: "ngân hàng, quỹ tín dụng và các bên cho vay khác",
    body: `
      <p class="lede">Người tiêu dùng thường vay để mua hàng hóa hoặc dịch vụ có giá cao hơn thu nhập và tiền tiết kiệm hiện tại: một chiếc xe, một căn nhà, học phí đại học. Họ cũng có thể vay để ứng phó với trường hợp khẩn cấp, để giữ nguyên tiền tiết kiệm khi mua sắm, hoặc vì sự tiện lợi.</p>
      <p><b>Ngân hàng thương mại</b> và <b>quỹ tín dụng</b> cho người tiêu dùng, doanh nghiệp, tổ chức phi lợi nhuận và chính phủ vay từ nguồn tiền gửi họ nhận được từ người tiết kiệm. Trong hình, tiền gửi chảy vào từ người tiết kiệm (màu xanh) và chảy ra dưới dạng các khoản vay cho người đi vay (màu đỏ). Người đi vay hoàn trả kèm lãi; ngân hàng trả cho người tiết kiệm lãi suất thấp hơn và giữ phần chênh lệch.</p>
      <p>Với ${money(M.BANK.amt)} tiền gửi được cho vay, một ngân hàng giả định trả ${pc(M.BANK.dep, 0)} và thu ${pc(M.BANK.loan, 0)} trả cho người tiết kiệm ${money(M.BANK_PAYS)} một năm và thu về ${money(M.BANK_EARNS)}: chênh lệch ${money(M.BANK_SPREAD)} để trang trải chi phí, các khoản lỗ do khoản vay không được hoàn trả, và lợi nhuận của nó.</p>
      <p>Các bên cho vay khác:</p>
      <ul>
        <li><b>các công ty thẻ tín dụng</b>;</li>
        <li><b>các cửa hàng bán lẻ</b>, với thẻ cửa hàng và tài trợ tại quầy thanh toán;</li>
        <li><b>các bên cho vay thế chấp</b>, cho nhà ở;</li>
        <li><b>các dịch vụ tài chính thay thế</b>: vay ngắn hạn chờ lương, dịch vụ đổi séc và hoàn thuế ứng trước, ứng tiền với chi phí cao.</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "Tiền gửi trở thành khoản vay",
  },
  {
    kicker: '3.2', title: "Nợ có bảo đảm và nợ không có bảo đảm", sub: "nghĩa vụ nợ, lãi và tài sản thế chấp",
    body: `
      <p class="lede">Vay mượn tạo ra một <b>nghĩa vụ nợ</b> cá nhân, hay khoản nợ. Khoản vay phải được hoàn trả kèm lãi.</p>
      <p>Lãi suất và điều khoản hoàn trả thay đổi theo:</p>
      <ul>
        <li><b>bên cho vay</b>;</li>
        <li><b>loại khoản vay</b>;</li>
        <li><b>số tiền vay</b>;</li>
        <li><b>lịch sử tín dụng</b> của người vay.</li>
      </ul>
      <p>Các khoản vay cho những thứ có thể làm <b>tài sản thế chấp</b>, chẳng hạn xe và nhà, là <b>khoản vay có bảo đảm</b>: nếu người vay không trả, bên cho vay có thể lấy chiếc xe hoặc căn nhà. Bên cho vay chịu ít rủi ro hơn, nên các khoản vay có bảo đảm thường tính lãi suất thấp hơn các khoản vay tiêu dùng thông thường, vốn là khoản vay <b>không có bảo đảm</b>.</p>
      <p>APR giả định cho một người vay có tín dụng tốt:</p>
      ${kindTable}
      <p>Cùng ${money(M.KIND_PRINC)} đó tốn ${money(M.kindInt(M.KINDS[0][1]))} một năm nếu là khoản thế chấp và ${money(M.kindInt(M.KINDS[3][1]))} nếu là dư nợ thẻ tín dụng. Khoảng cách đó là lý do dùng thẻ để trả cho một khoản mua lớn rồi mang dư nợ là một trong những cách vay đắt nhất.</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "APR theo loại khoản vay",
  },
  {
    kicker: '3.2', title: "Bảo vệ người tiêu dùng", sub: "điều khoản rõ ràng, thu nợ công bằng, tiếp cận bình đẳng",
    body: `
      <p class="lede">Các luật bảo vệ người tiêu dùng yêu cầu bên cho vay nêu các điều khoản tín dụng một cách rõ ràng và minh bạch, điều chỉnh cách thu hồi nợ, và cấm cho vay phân biệt đối xử.</p>
      <ul>
        <li>Đạo luật <b>Truth in Lending Act</b> (1968) yêu cầu bên cho vay công bố chi phí tín dụng trước khi người vay ký, trong một bảng tiêu chuẩn. Với một khoản vay mua xe giả định ${money(LN.P)} với lãi suất ${pc(LN.apr, 0)} trong ${LN.n} tháng, hình cho thấy: <b>APR</b> ${pc(LN.apr, 2)}, <b>phí tài chính</b> ${m2(M.LOAN_INT)}, <b>số tiền được tài trợ</b> ${m2(LN.P)} và <b>tổng số tiền thanh toán</b> ${m2(M.LOAN_TOTAL)}.</li>
        <li>Đạo luật <b>Fair Debt Collection Practices Act</b> (1977) hạn chế những gì người thu nợ được phép làm: không quấy rối, đe dọa hay đưa ra tuyên bố sai sự thật, và không gọi điện vào giờ bất hợp lý.</li>
        <li>Đạo luật <b>Equal Credit Opportunity Act</b> (1974, mở rộng năm 1976) cấm bên cho vay phân biệt đối xử dựa trên chủng tộc, màu da, tôn giáo, nguồn gốc quốc gia, giới tính, tình trạng hôn nhân hoặc tuổi tác, hoặc vì thu nhập đến từ trợ cấp công.</li>
      </ul>
      <p>Việc công bố làm cho các đề nghị có thể so sánh được: hai khoản vay cùng số tiền có thể đặt cạnh nhau theo APR và phí tài chính của chúng, bất kể phí và điều khoản khác nhau ra sao.</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "Bảng Truth in Lending",
  },
  {
    kicker: '3.2', title: "Khả năng tín dụng", sub: "bên cho vay đánh giá rủi ro vỡ nợ như thế nào",
    body: `
      <p class="lede">Bên cho vay đối mặt rủi ro người vay sẽ <b>vỡ nợ</b>: không hoàn trả khoản vay. Vì vậy bên cho vay thích cho những người ít rủi ro hơn vay: nợ hiện có thấp, thu nhập và tiền tiết kiệm cao, và lịch sử trả nợ đúng hạn.</p>
      <p>Để đánh giá <b>khả năng tín dụng</b> của người vay, bên cho vay thu thập thông tin về thu nhập, tiền tiết kiệm và nợ hiện có, và đọc <b>báo cáo tín dụng</b> của người vay, bản ghi chép về việc sử dụng tín dụng trong quá khứ.</p>
      <p>Một thước đo là <b>tỷ lệ nợ trên thu nhập</b>: các khoản trả nợ hằng tháng trên tổng thu nhập hằng tháng. Một người vay trả ${money(M.DTI.debt)} mỗi tháng cho các khoản nợ với thu nhập ${money(M.DTI.gross)} mỗi tháng có tỷ lệ ${pc(M.DTI_R, 0)}. Tỷ lệ càng thấp, người vay càng có nhiều dư địa để nhận thêm một khoản trả mới.</p>
      <p>Các bên cho vay sẵn sàng cho những người vay rủi ro cao hơn vay sẽ tính lãi suất cao hơn. Hình cho thấy lãi suất vay mua xe giả định theo các khoảng điểm FICO:</p>
      ${tierTable}
      <p>Các dịch vụ tài chính thay thế cho vay những người vay rủi ro nhất, với chi phí cao nhất. Một khoản vay ngắn hạn chờ lương với phí ${money(M.PAYDAY.fee)} cho mỗi ${money(M.PAYDAY.per)} vay trong ${M.PAYDAY.days} ngày có APR là ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}.</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "Điểm tốt hơn, lãi suất thấp hơn",
  },
  {
    kicker: '3.2', title: "Báo cáo và điểm tín dụng", sub: "các văn phòng tín dụng ghi lại gì, và ai nhìn thấy",
    body: `
      <p class="lede"><b>Các văn phòng tín dụng</b> (cơ quan báo cáo tín dụng) lập các báo cáo tín dụng. Ba văn phòng quốc gia là Equifax, Experian và TransUnion.</p>
      <p>Họ thu thập thông tin mỗi khi người tiêu dùng giao dịch với một tổ chức tài chính: mở tài khoản, vay ngân hàng, đăng ký thẻ tín dụng, thanh toán (hoặc bỏ lỡ một lần thanh toán). Một báo cáo liệt kê các tài khoản, số dư, hạn mức tín dụng, lịch sử thanh toán và các đơn xin tín dụng gần đây của người tiêu dùng.</p>
      <p>Một báo cáo bao gồm, hoặc là cơ sở cho, một <b>điểm tín dụng</b> tóm tắt việc sử dụng tín dụng trong quá khứ của người tiêu dùng. Điểm được dùng rộng rãi nhất, điểm FICO, chạy từ 300 đến 850. Các trọng số chung của FICO cho năm yếu tố của nó:</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>“Số tiền nợ” bao gồm <b>tỷ lệ sử dụng tín dụng</b>: số dư trên hạn mức tín dụng. Số dư ${money(M.UTIL.bal)} trên hạn mức ${money(M.UTIL.limit)} là tỷ lệ sử dụng ${pc(M.UTIL_R, 0)}; trả bớt nợ làm giảm tỷ lệ và thường làm tăng điểm.</p>
      <p>Báo cáo có thể được chia sẻ với <b>bên cho vay</b>, <b>nhà tuyển dụng</b>, <b>chủ nhà cho thuê</b>, <b>công ty bảo hiểm</b> và <b>cơ quan chính phủ</b> tiềm năng. Người tiêu dùng có thể nhận báo cáo của chính mình miễn phí từ mỗi văn phòng, với tần suất tối đa hằng tuần, tại AnnualCreditReport.com và khiếu nại các sai sót trong đó.</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "Điều gì tạo nên điểm FICO",
  },
  {
    kicker: '3.2', title: "Khoản trả góp của khoản vay", sub: "trả dần, và sức nặng của nợ",
    body: `
      <p class="lede">Một khoản vay <b>trả dần</b> được hoàn trả bằng các khoản thanh toán hằng tháng bằng nhau. Mỗi khoản thanh toán trước hết trả lãi của tháng trên số dư còn nợ; phần còn lại giảm tiền gốc.</p>
      <div class="eq">khoản thanh toán = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>với <i>P</i> là số tiền vay, <i>i</i> là APR ÷ 12 và <i>n</i> là số tháng. Với ${money(LN.P)} ở mức ${pc(LN.apr, 0)} trong ${LN.n} tháng, khoản thanh toán là ${m2(M.LOAN_PAY)}. Lãi của tháng đầu là ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}, nên chỉ ${m2(M.LOAN_FIRST.prin)} làm giảm số dư; đến lần thanh toán cuối, lãi là ${m2(M.LOAN_LAST.int)}. Tổng cộng người vay trả ${m2(M.LOAN_TOTAL)}, trong đó ${m2(M.LOAN_INT)} là lãi.</p>
      <p><b>Khoản nợ lớn hơn và lãi suất cao hơn đòi hỏi các khoản thanh toán hằng tháng cao hơn</b>: khoản vay gấp đôi, ${m2(M.LOAN_X2)} một tháng; cùng khoản vay đó ở mức ${pc(M.LOAN_HI.apr, 0)}, ${m2(M.LOAN_HI.pay)}. Kỳ hạn dài hơn làm giảm khoản thanh toán nhưng làm tăng tổng tiền lãi:</p>
      ${termTable}
      <p>Mức nợ cao gây hại cho tài chính của một hộ gia đình: các khoản thanh toán lấy đi thu nhập lẽ ra có thể được tiết kiệm hoặc chi cho các khoản khác. Người vay có thể gặp khó khăn khi trả nợ lúc mất thu nhập, hoặc khi các khoản thanh toán vượt quá khả năng của họ.</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "Từng khoản thanh toán, và số dư",
  },
  {
    kicker: '3.2', title: "Thẻ tín dụng", sub: "khoản thanh toán tối thiểu, và trả nợ lãi cao trước",
    body: `
      <p class="lede">Thẻ tín dụng là một khoản vay xoay vòng: chủ thẻ có thể vay đến một hạn mức, hoàn trả, rồi vay lại. Số dư mang qua ngày đến hạn bị tính lãi, thường ở mức cao và không có bảo đảm.</p>
      <p>Thẻ chỉ yêu cầu một <b>khoản thanh toán tối thiểu</b>. Với số dư giả định ${money(C.B)} ở mức APR ${pc(C.apr, 0)} (${pc(M.CARD_I, 0)} một tháng), khoản tối thiểu là ${pc(C.minPct, 0)} số dư hoặc ${money(C.floor)}, lấy số nào lớn hơn, và không mua thêm gì mới:</p>
      ${cardTable}
      <p>Lãi của tháng đầu là ${money(M.CARD_INT1)}, nên phần lớn khoản tối thiểu ${m2(M.CARD_M1)} đi vào tiền lãi, và khi số dư giảm thì khoản tối thiểu cũng giảm. Trả ${money(C.fixed)} một tháng thì xóa hết nợ trong ${M.CARD_FIX.months} tháng và tiết kiệm ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)} tiền lãi.</p>
      <p>Người vay kiểm soát tác động của nợ bằng cách giữ điểm tín dụng cao, tìm điều khoản tốt hơn, và <b>trả nợ lãi cao</b>, chẳng hạn dư nợ thẻ tín dụng, <b>càng nhanh càng tốt</b>. Khi có nhiều khoản nợ, dồn thêm tiền vào khoản có lãi suất cao nhất trước (phương pháp <b>avalanche</b>) tốn ít tiền lãi nhất.</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "Mức tối thiểu so với $150 một tháng",
  },
  {
    kicker: '3.2', title: "Điều khoản tốt hơn, và một lối thoát", sub: "điểm tín dụng, khoản trả trước, xóa nợ",
    body: `
      <p class="lede">Người tiêu dùng có thể cải thiện điểm tín dụng bằng cách <b>trả hóa đơn đúng hạn</b>, <b>trả hết nợ hiện có</b> và <b>dùng thẻ tín dụng một cách dè dặt</b>.</p>
      <p>Điều khoản tốt hơn (lãi suất và phí thấp hơn) đến từ điểm tốt hơn, từ việc <b>so sánh các đề nghị</b> của nhiều bên cho vay, và từ một <b>khoản trả trước</b> cho một khoản mua lớn như xe hay nhà: thu nhập hoặc tiền tiết kiệm trả vào giá, nên vay ít hơn và bên cho vay chịu ít rủi ro hơn. Một chiếc xe giả định ${money(M.CAR.price)} trong ${M.CAR.n} tháng:</p>
      ${carTable}
      <p>Điểm tốt hơn tiết kiệm ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)} tiền lãi; thêm khoản trả trước ${pc(M.CAR.down, 0)} tiết kiệm thêm ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)}, và giảm khoản thanh toán ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)} mỗi tháng.</p>
      <p>Nợ không thể kiểm soát có hậu quả: phí trả chậm, bị thu hồi nợ, điểm tụt xuống, và tài sản bị tịch thu, chẳng hạn một chiếc xe bị thu hồi. Người vay có thể tìm <b>hỗ trợ quản lý nợ</b>, ví dụ từ một chuyên viên tư vấn tín dụng phi lợi nhuận sắp xếp một khoản thanh toán hằng tháng duy nhất, đôi khi với lãi suất thấp hơn.</p>
      <p>Như một biện pháp cuối cùng, <b>phá sản</b> là một quy trình pháp lý xóa một số khoản nợ và lập kế hoạch trả nợ cho các khoản khác: Chương 7 bán một số tài sản và xóa hầu hết các khoản nợ còn lại; Chương 13 lập kế hoạch trả nợ từ ba đến năm năm. Một số khoản nợ, chẳng hạn hầu hết các khoản vay sinh viên và tiền cấp dưỡng nuôi con, thường vẫn còn sau đó, và một vụ phá sản có thể nằm trong báo cáo tín dụng tới mười năm.</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "Chi phí của một chiếc xe",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `${money(M.OPEN.d)} được gửi mỗi tháng: ${money(M.OPEN.d * 12)} một năm. Mỗi cột là số dư vào cuối một quãng ${M.OPEN.step} năm, phần màu xanh là tiền gửi trong đó.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["tiền gửi đến nay", money(M.openIn(y))]]; } },
  interest: { text: "Lãi: được trả trên tiền gửi và trên lãi đã kiếm. Sau khoảng 25 năm nó vượt qua tiền gửi.", facts: s => { const y = yrOf(s, M.OPEN.years); return [["tiền lãi cho đến nay", money(M.openBal(y) - M.openIn(y))], [`sau ${M.OPEN.years} năm`, money(M.OPEN_INT)]]; } },
  balance: { text: `Số dư: tiền gửi cộng lãi, ở mức APR ${pc(M.OPEN.apr, 0)} ghép lãi hằng tháng.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`sau ${M.OPEN.years} năm`, money(M.OPEN_END)]]; } },
  pay: { text: "Lương thực nhận: phần còn lại của thu nhập sau thuế và các khoản khấu trừ khác.", facts: () => [["một tháng", money(P.net)]] },
  spend: { text: "Chi tiêu cho nhu cầu và mong muốn. Mọi thứ không chi có thể được tiết kiệm.", facts: () => [["một tháng", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "Phần lương mỗi tháng được để dành, chia cho ba mục tiêu.", facts: () => [["một tháng", money(M.SAVE)], ["tỷ lệ trên lương thực nhận", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `Tiền tiết kiệm cho ${n}, tăng dần từng tháng. Chiếc cốc thủy tinh là một năm tiết kiệm.`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["một tháng", money(a)], ["đã tiết kiệm đến nay", money(a * m)], [`sau ${P.months} tháng`, money(a * P.months)]]; } }])),
  simple: { text: `Lãi đơn: ${pc(S.r, 0)} của ${money(S.P)} ban đầu mỗi năm, không bao giờ tính trên lãi.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `Lãi kép: ${pc(S.r, 0)} của toàn bộ số dư mỗi năm, gồm cả lãi.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "Lãi kiếm được trên lãi trước đó: khoảng cách giữa lãi kép và lãi đơn.", facts: s => { const y = yrOf(s, S.years); return [["khoảng trống hiện tại", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`đến năm ${S.years}`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} tăng ở mức ${pc(r, 0)} một năm, ghép lãi hằng năm.`, facts: () => [["quy tắc 72", `${M.DBL72[i]} years`], ["thời gian nhân đôi chính xác", `${M.dblExact(r).toFixed(2)} years`], ["sau 24 năm", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "Tiền của chính người lao động: khoản đóng góp trừ đi thuế thu nhập mà nó tiết kiệm được. Đây là mức lương thực lĩnh giảm đi.", facts: () => [['contribution', money(I.contrib)], ["lương thực lĩnh giảm", money(M.INC_TAKE)]] },
  taxsave: { text: `Thuế thu nhập không phải trả: khoản đóng góp được loại khỏi thu nhập chịu thuế, ở mức thuế suất ${pc(I.tax, 0)}.`, facts: () => [["thuế tiết kiệm được", money(M.INC_TAXSAVE)]] },
  match: { text: `Khoản đóng góp tương ứng của người sử dụng lao động: ${pc(I.match, 0)} số tiền người lao động bỏ vào.`, facts: () => [['match', money(M.INC_MATCH)], ["tổng số đã tiết kiệm", money(M.INC_TOTAL)], ["tiết kiệm được trên mỗi $1 từ bỏ", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `Thu nhập: ${money(L.inc0)} một năm, tăng ${pc(L.g, 0)} mỗi năm.`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "Chi tiêu tăng theo mỗi lần tăng lương: lạm phát lối sống. Dải màu đỏ là phần được tiết kiệm.", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["tiết kiệm năm nay", money(M.lifeInc(y) - M.lifeA(y))], [`đã tiết kiệm trong ${L.years} năm`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `Chi tiêu được giữ ở mức tăng ${pc(L.held, 0)}. Dải màu xanh là phần các lần tăng lương thêm vào tiền tiết kiệm.`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["tiết kiệm năm nay", money(M.lifeInc(y) - M.lifeB(y))], [`đã tiết kiệm trong ${L.years} năm`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `Số dư tính bằng đô la: ${money(F.P)} sinh lãi ${pc(F.rate, 0)} một năm.`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `Thứ mà số dư mua được, tính theo đô la hôm nay, khi giá tăng ${pc(F.infl, 0)} một năm.`, facts: s => { const y = yrOf(s, F.years); return [["sức mua", money(M.infReal(y))], [`sau ${F.years} năm`, money(M.INF_REAL)]]; } },
  lost: { text: "Sức mua bị mất: giá tăng nhanh hơn lãi kiếm được.", facts: s => { const y = yrOf(s, F.years); return [["đã mất đến nay", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "Tiền gửi của chính người tiết kiệm, mỗi tháng một lần.", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["tiền gửi đến nay", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `Lãi ở mức APR ${pc(G.apr, 0)}, ghép lãi hằng tháng, trên số dư.`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["tiền lãi cho đến nay", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`sau ${G.months} tháng`, m2(M.GOAL_INT)]]; } },
  goal: { text: "Mục tiêu: một khoản trả trước mua xe.", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["khoản gửi cần có", `${m2(M.GOAL_DEP)} mỗi tháng`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `Một ${v.name}: lãi một năm trừ phí, trên ${money(M.VEH_BIG)} và trên ${money(M.VEH_SMALL)}.`, facts: () => [['APY', pc(v.apy, 2)], ["số tiền tối thiểu để mở", money(v.min)], ["phí hằng tháng", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `Tiền gửi được bảo hiểm liên bang: tài khoản vãng lai, tài khoản tiết kiệm, tài khoản thị trường tiền tệ hoặc CD tại một ngân hàng hay quỹ tín dụng được bảo hiểm, tối đa ${money(M.FDIC.limit)} cho mỗi người gửi, mỗi tổ chức, mỗi loại quyền sở hữu.`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "Không được bảo hiểm liên bang, và thường không trả lãi: tiền mặt, số dư trong các tài khoản thanh toán di động và tiền mã hóa, trừ khi được giữ tại một tổ chức được bảo hiểm.", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "không được bảo hiểm"]) },
  savers: { text: "Người tiết kiệm gửi tiền và được trả lãi trên đó.", facts: () => [["lãi suất được trả", pc(M.BANK.dep, 0)], [`một năm trên ${money(M.BANK.amt)}`, money(M.BANK_PAYS)]] },
  borrowers: { text: "Người đi vay nhận các khoản vay và hoàn trả chúng kèm lãi.", facts: () => [["lãi suất được tính", pc(M.BANK.loan, 0)], [`một năm trên ${money(M.BANK.amt)}`, money(M.BANK_EARNS)]] },
  bank: { text: "Một ngân hàng hoặc quỹ tín dụng cho vay số tiền gửi mà nó nhận được. Chênh lệch giữa các lãi suất trang trải chi phí, khoản lỗ và lợi nhuận của nó.", facts: () => [['spread', money(M.BANK_SPREAD)], ["trên tiền gửi", money(M.BANK.amt)]] },
  others: { text: "Các bên cho vay khác: công ty thẻ tín dụng, cửa hàng bán lẻ, bên cho vay thế chấp, và các dịch vụ tài chính thay thế (vay ngắn hạn chờ lương, đổi séc, hoàn thuế ứng trước), hiển thị màu xám.", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "Các khoản vay có bảo đảm, được hỗ trợ bằng tài sản thế chấp: bên cho vay có thể lấy căn nhà hoặc chiếc xe nếu khoản vay không được hoàn trả.", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "Các khoản vay không có bảo đảm, chỉ dựa vào lời hứa của người vay, nên tính lãi cao hơn.", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "Lãi suất phần trăm hằng năm: chi phí tín dụng dưới dạng lãi suất hằng năm, đã gồm phí. Con số để so sánh các đề nghị.", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "Phí tài chính: số tiền đô la mà khoản tín dụng sẽ tốn, toàn bộ lãi và phí.", facts: () => [["phí tài chính", m2(M.LOAN_INT)]] },
  financed: { text: "Số tiền được tài trợ: khoản tín dụng thực sự được cung cấp.", facts: () => [["số tiền được tài trợ", m2(LN.P)]] },
  totalpay: { text: "Tổng số tiền thanh toán: số tiền người vay sẽ đã trả sau mọi khoản thanh toán theo lịch.", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "Các luật tín dụng tiêu dùng liên bang: Truth in Lending Act (1968), Equal Credit Opportunity Act (1974) và Fair Debt Collection Practices Act (1977).", facts: () => [["công bố điều khoản", "Truth in Lending Act"], ["thu nợ công bằng", "Fair Debt Collection Practices Act"], ["không phân biệt đối xử", "Equal Credit Opportunity Act"]] },
  tiers: { text: "APR vay mua xe giả định theo năm khoảng điểm FICO: người vay càng rủi ro, lãi suất càng cao.", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "Một người vay đi lên qua các khoảng điểm.", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["APR được đề nghị", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["các hóa đơn trước đây có được trả đúng hạn hay không; thanh toán trễ, thu hồi nợ và phá sản đều bất lợi", "số tiền nợ, và mức tín dụng khả dụng đang được dùng", "các tài khoản đã mở được bao lâu", "gần đây đã mở hoặc xin mở bao nhiêu tài khoản", "sự đa dạng của tín dụng: thẻ, khoản vay trả góp, thế chấp mua nhà"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "Phần của mỗi khoản thanh toán làm giảm số dư. Lúc đầu nhỏ, nó tăng khi lãi thu hẹp.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `Lãi: APR ÷ 12 trên số dư còn nợ, ${pc(M.LOAN_I, 3)} một tháng.`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["tổng cộng", m2(M.LOAN_INT)]]; } },
  lbal: { text: "Số dư còn nợ, giảm chậm lúc đầu và nhanh hơn khi ngày càng nhiều phần của mỗi khoản thanh toán đi vào tiền gốc.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["sau tháng", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `Chỉ trả mức tối thiểu: ${pc(C.minPct, 0)} số dư, ít nhất ${money(C.floor)}. Khi số dư giảm, khoản thanh toán cũng giảm.`, facts: () => [['months', `${M.CARD_MIN.months}`], ["tổng tiền lãi", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `Trả ${money(C.fixed)} mỗi tháng.`, facts: () => [['months', `${M.CARD_FIX.months}`], ["tổng tiền lãi", m2(M.CARD_FIX.interest)]] },
  down: { text: "Một khoản trả trước từ tiền tiết kiệm: vay ít hơn, và lãi ít hơn.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "Số tiền vay: giá trừ khoản trả trước.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `Tiền lãi đã trả trong ${M.CAR.n} tháng.`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
