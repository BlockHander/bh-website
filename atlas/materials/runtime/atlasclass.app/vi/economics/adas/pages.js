// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>mức giá</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>GDP thực có cầu</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "Chương 3", title: "Thu nhập quốc dân và xác định mức giá", sub: "tổng cầu và tổng cung",
    body: `
      <p class="lede">Điều gì quyết định tổng sản lượng và mức giá của nền kinh tế, và điều gì kéo chúng lệch khỏi vị trí đúng của mình?</p>
      <p><b>Mô hình AD–AS</b> trả lời bằng ba đường trên cùng một đồ thị: <b>mức giá</b> ở trục đứng, <b>GDP thực</b> ở trục ngang. <b>Tổng cầu</b> (AD) là lượng mà mọi người cùng muốn mua ở mỗi mức giá; <b>tổng cung ngắn hạn</b> (SRAS) là lượng doanh nghiệp sản xuất ở mỗi mức giá khi tiền lương cố định; <b>tổng cung dài hạn</b> (LRAS) đứng tại <b>sản lượng toàn dụng</b>.</p>
      <p>Hình này mô tả một nền kinh tế giả định có sản lượng toàn dụng là $${YF} tỉ. Chi tiêu giảm và AD dịch sang trái: điểm cân bằng trượt xuống dọc theo SRAS đến $${LO.y} tỉ, và đoạn màu đỏ là <b>chênh lệch suy thoái</b> $${n0(-LO.gap)} tỉ. Chi tiêu phục hồi rồi vượt quá: sản lượng tăng quá mức toàn dụng lên $${HI.y} tỉ, tạo ra <b>chênh lệch lạm phát</b>.</p>
      <p>Chương này xây dựng từng đường (3.1–3.4), ghép chúng lại với nhau (3.5–3.6), cho thấy nền kinh tế tự thu hẹp chênh lệch trong dài hạn như thế nào (3.7), và chi tiêu chính phủ cùng thuế có thể thu hẹp nó sớm hơn ra sao (3.8–3.9). Trong kì thi, bạn sẽ vẽ đồ thị này nhiều hơn bất kì đồ thị nào khác.</p>
    `,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Tổng cầu và tổng cung",
  },
  {
    kicker: '3.1', title: "Tổng cầu", sub: "vì sao đường cong dốc xuống",
    body: `
      <p class="lede"><b>Tổng cầu</b> là tổng lượng GDP thực mà hộ gia đình, doanh nghiệp, chính phủ và người nước ngoài muốn mua ở mỗi mức giá chung: <i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>.</p>
      <p>AD dốc xuống, nhưng không phải vì lí do như cầu của một hàng hóa riêng lẻ: không có hàng thay thế rẻ hơn cho <i>mọi thứ</i>. Ba hiệu ứng làm chi tiêu giảm khi mức giá chung tăng:</p>
      <ul>
        <li><b>Hiệu ứng của cải thực.</b> Mức giá cao hơn làm tiền và tiết kiệm của mọi người mua được ít hơn, nên họ tiêu dùng ít đi (<i>C</i> giảm).</li>
        <li><b>Hiệu ứng lãi suất.</b> Khi giá cao, người ta cần nhiều tiền hơn cho cùng lượng hàng mua; họ vay nhiều hơn và cho vay ít hơn, nên lãi suất tăng và chi tiêu nhạy cảm với lãi suất giảm (chủ yếu là <i>I</i>).</li>
        <li><b>Hiệu ứng tỉ giá</b> (hiệu ứng mua hàng nước ngoài). Hàng trong nước trở nên đắt hơn so với hàng nước ngoài, nên xuất khẩu giảm và nhập khẩu tăng (<i>NX</i> giảm).</li>
      </ul>
      <p>Trong nền kinh tế giả định (đơn vị: tỉ $):</p>
      ${demandTable}
      <p>Điểm đỏ trượt dọc theo AD: thay đổi của mức giá chung là một <b>dịch chuyển dọc theo</b> AD, không bao giờ là một sự dịch chuyển của đường AD.</p>`,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "Chi tiêu phản ứng theo mức giá chung",
  },
  {
    kicker: '3.1', title: "Điều gì làm dịch chuyển tổng cầu", sub: "thay đổi chi tiêu ở mọi mức giá",
    body: `
      <p class="lede">AD <b>dịch chuyển</b> khi <i>C</i>, <i>I</i>, <i>G</i> hoặc <i>NX</i> thay đổi vì bất kì lí do nào ngoài mức giá chung.</p>
      <ul>
        <li><b>Tiêu dùng</b>: của cải của hộ gia đình (giá cổ phiếu và nhà), niềm tin và kì vọng của người tiêu dùng, nợ hộ gia đình, thuế thu nhập cá nhân và các khoản chuyển giao.</li>
        <li><b>Đầu tư</b>: lãi suất (do thị trường tiền tệ quyết định, Chương 4), niềm tin của doanh nghiệp và lợi nhuận kì vọng, thuế doanh nghiệp, công nghệ mới, mức công suất dư thừa của doanh nghiệp.</li>
        <li><b>Chi mua hàng hóa và dịch vụ của chính phủ</b>: chi tiêu của mọi cấp chính quyền cho hàng hóa và dịch vụ.</li>
        <li><b>Xuất khẩu ròng</b>: thu nhập ở nước ngoài (các đối tác thương mại giàu hơn mua nhiều hàng xuất khẩu của ta hơn), tỉ giá (đồng đô la mạnh hơn làm giảm <i>NX</i>), thị hiếu.</li>
      </ul>
      <p>Chi tiêu nhiều hơn ở mọi mức giá làm AD dịch <b>sang phải</b>; ít hơn thì dịch <b>sang trái</b>. Trong hình, AD dịch $${M.SHIFT} tỉ mỗi bên: sang trái, như khi niềm tin giảm làm cắt giảm tiêu dùng và đầu tư, và sang phải, như trong thời kì bùng nổ chi tiêu.</p>
      <p>Hãy chú ý các từ chỉ chiều: đô la mạnh hơn là một sự <i>giảm</i> của AD; lãi suất thấp hơn là một sự <i>tăng</i>.</p>`,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD dịch sang trái và sang phải",
  },
  {
    kicker: '3.2', title: "Số nhân chi tiêu", sub: "một đô la chi tiêu mới trở thành nhiều đô la thu nhập",
    body: `
      <p class="lede">Chi tiêu mới là thu nhập của ai đó. Họ chi một phần, đó lại là thu nhập của người khác, và cứ thế: tổng chi tiêu tăng gấp một bội số của thay đổi ban đầu.</p>
      <p><b>Xu hướng tiêu dùng cận biên</b>, MPC = Δ<i>C</i>/Δ<i>DI</i>, là phần của mỗi đô la thu nhập khả dụng tăng thêm được chi tiêu; <b>xu hướng tiết kiệm cận biên</b>, MPS, là phần được tiết kiệm. Mỗi đô la tăng thêm thuộc về một trong hai, nên MPC + MPS = 1.</p>
      <p>Với MPC = ${MPC}, chính phủ mua thêm $${M.DG} tỉ. Các vòng chi tiêu, được biểu diễn bằng các cột trong hình:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>Mỗi vòng bằng ${MPC} vòng trước. Cộng dồn lại, chúng tiến tới</p>
      <div class="eq">Δ GDP thực = Δ<i>G</i> × 1/(1 − MPC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p><b>Số nhân chi tiêu</b> là 1/(1 − MPC) = 1/MPS = ${KS}. Nó áp dụng cho mọi thay đổi chi tiêu ban đầu: đầu tư, tiêu dùng hay xuất khẩu ròng, cũng như <i>G</i>. MPC càng lớn thì các vòng sau càng lớn và số nhân càng lớn.</p>
      <p>Số nhân cho biết mức dịch chuyển của AD: thay đổi của GDP thực nếu mức giá chung giữ nguyên. Đó là thay đổi <i>lớn nhất</i> mà GDP thực có thể có (3.8).</p>`,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "Mỗi vòng bằng MPC nhân với vòng trước",
  },
  {
    kicker: '3.2', title: "Số nhân thuế và số nhân ngân sách cân bằng", sub: "thay đổi thuế bắt đầu với một vòng nhỏ hơn",
    body: `
      <p class="lede">Giảm thuế làm tăng thu nhập khả dụng, chứ không phải chi tiêu. Hộ gia đình tiết kiệm một phần trước khi vòng đầu tiên bắt đầu, nên số nhân của nó nhỏ hơn.</p>
      <p>Giảm thuế $${M.DT} tỉ với MPC = ${MPC}: hộ gia đình chi ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)} tỉ và tiết kiệm $${(M.MPS * M.DT).toFixed(0)} tỉ (màu xám). Từ đó các vòng diễn ra như trước, nên tổng là ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)} tỉ.</p>
      <div class="eq">số nhân thuế = −MPC/(1 − MPC) = −MPC/MPS = −${MPC}/${MPS} = ${KT}</div>
      <p>Nó là số âm: <i>tăng</i> thuế làm giảm GDP thực. Độ lớn của nó luôn nhỏ hơn số nhân chi tiêu một đơn vị (${KS} so với ${n0(-M.KT)}). Thay đổi <b>các khoản chuyển giao</b> (trợ cấp thất nghiệp, An sinh xã hội) có tác dụng như thay đổi thuế nhưng ngược dấu: chuyển giao tăng $${M.DT} tỉ làm GDP thực tăng $${M.DY_T.toFixed(0)} tỉ.</p>
      <p><b>Ngân sách cân bằng.</b> Tăng <i>G</i> và thuế cùng một lượng $${M.DG} tỉ: +${M.DY_G.toFixed(0)} từ chi tiêu, −${M.DY_T.toFixed(0)} từ thuế, nên GDP thực tăng $${M.DY_BB.toFixed(0)} tỉ, đúng bằng thay đổi của <i>G</i>. <b>Số nhân ngân sách cân bằng</b> bằng 1.</p>`,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "Giảm thuế, một phần được tiết kiệm",
  },
  {
    kicker: '3.3', title: "Tổng cung ngắn hạn", sub: "tiền lương cứng nhắc khiến đường cong dốc lên",
    body: `
      <p class="lede"><b>Tổng cung ngắn hạn</b> là lượng GDP thực mà doanh nghiệp sản xuất ở mỗi mức giá chung, trong giai đoạn một số giá đầu vào, trước hết là tiền lương danh nghĩa, được giữ cố định.</p>
      <p>Tiền lương được ấn định bằng hợp đồng và thay đổi chậm: chúng <b>cứng nhắc</b>. Khi mức giá chung tăng từ ${P0} lên ${M.SR.hi}, doanh nghiệp bán được giá cao hơn trong khi tiền lương danh nghĩa vẫn ở mức ${M.W0}. Mỗi đơn vị sản phẩm có lợi nhuận cao hơn và lao động rẻ hơn so với những gì nó làm ra (<b>tiền lương thực</b> giảm xuống ${M.realW(M.SR.hi).toFixed(1)}), nên doanh nghiệp thuê thêm lao động và sản xuất nhiều hơn: $${M.srY(M.SR.hi).toFixed(0)} tỉ thay vì $${YF} tỉ. Khi giá giảm thì ngược lại.</p>
      <p>SRAS <b>dịch chuyển</b> khi chi phí sản xuất ở mọi mức sản lượng thay đổi:</p>
      <ul>
        <li><b>Giá đầu vào</b>: tiền lương danh nghĩa, năng lượng, nguyên liệu thô. Chi phí cao hơn dịch SRAS sang trái.</li>
        <li><b>Năng suất</b>: sản lượng trên mỗi lao động nhiều hơn làm giảm chi phí trên mỗi đơn vị; SRAS sang phải.</li>
        <li><b>Kì vọng lạm phát</b>: nếu người lao động kì vọng giá cao hơn, họ đòi tiền lương cao hơn; SRAS sang trái.</li>
        <li><b>Hành động của chính phủ đối với nhà sản xuất</b>: thuế doanh nghiệp và quy định (sang trái), trợ cấp (sang phải).</li>
      </ul>
      <p>Một dịch chuyển đột ngột là một <b>cú sốc cung</b> (3.6). Dịch chuyển sang trái là sự <i>giảm</i> của SRAS, dù đường cong trông cao hơn.</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "Giá thay đổi; tiền lương bị giữ cố định",
  },
  {
    kicker: '3.4', title: "Tổng cung dài hạn", sub: "thẳng đứng tại sản lượng toàn dụng",
    body: `
      <p class="lede">Trong dài hạn, mọi giá, kể cả tiền lương, đều có thời gian để điều chỉnh. Khi đó mức giá chung không còn làm thay đổi lượng sản xuất: <b>LRAS</b> là đường thẳng đứng.</p>
      <p>Vị trí của nó là <b>sản lượng toàn dụng</b> (sản lượng tiềm năng, <i>Y</i><sub>F</sub>): lượng nền kinh tế sản xuất được với nguồn lực và công nghệ hiện có khi thất nghiệp ở <b>mức tự nhiên</b>. Ở đây là $${YF} tỉ. Nếu nhân đôi mọi giá và mọi mức lương, doanh nghiệp không có lí do gì để sản xuất nhiều hơn.</p>
      <p>LRAS và <b>đường giới hạn khả năng sản xuất</b> (Chương 1) nói lên cùng một điều. Một điểm trên PPC sử dụng toàn bộ nguồn lực: sản lượng nằm ở LRAS. Một điểm bên trong PPC để nguồn lực nhàn rỗi: sản lượng nằm bên trái LRAS, tức là có khoảng trống suy thoái.</p>
      <p>Điều làm PPC dịch ra ngoài cũng làm LRAS dịch sang phải: <b>lao động</b> nhiều hơn hoặc tốt hơn (dân số, giáo dục và đào tạo: vốn nhân lực), nhiều <b>tư bản vật chất</b> hơn, <b>công nghệ</b> tốt hơn, nhiều <b>tài nguyên thiên nhiên</b> hơn. Trong hình, sản lượng tiềm năng tăng ${(100 * M.GROW).toFixed(0)}%, từ $${YF} lên $${M.YF2.toFixed(0)} tỉ. Đây là <b>tăng trưởng kinh tế</b>; Chương 5 sẽ quay lại nguyên nhân của nó.</p>
      <p>Thay đổi của AD hoặc SRAS làm thay đổi sản lượng ngắn hạn; chỉ thay đổi về năng lực của nền kinh tế mới làm dịch LRAS.</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "Tăng trưởng: PPC dịch ra ngoài, LRAS dịch sang phải",
  },
  {
    kicker: '3.5', title: "Cân bằng trong mô hình AD–AS", sub: "ngắn hạn và dài hạn, và khoảng chênh lệch sản lượng",
    body: `
      <p class="lede"><b>Cân bằng ngắn hạn</b> là nơi AD cắt SRAS: nó xác định mức giá chung và GDP thực. Khi điểm đó cũng nằm trên LRAS, nền kinh tế ở trạng thái <b>cân bằng dài hạn</b>.</p>
      <p>Nền kinh tế bắt đầu ở đó: mức giá chung ${P0}, GDP thực $${YF} tỉ, thất nghiệp ở mức tự nhiên. Khi đó:</p>
      <ul>
        <li>Sản lượng cân bằng <b>thấp hơn</b> <i>Y</i><sub>F</sub>: <b>chênh lệch sản lượng</b> <b>suy thoái</b> (âm). Tại $${LO.y} tỉ, chênh lệch là ${LO.y} − ${YF} = −$${n0(-LO.gap)} tỉ, bằng ${n0(-100 * LO.gap / YF)}% sản lượng tiềm năng. Thất nghiệp cao hơn mức tự nhiên.</li>
        <li>Sản lượng cân bằng <b>cao hơn</b> <i>Y</i><sub>F</sub>: chênh lệch <b>lạm phát</b> (dương). Tại $${HI.y} tỉ, là +$${n0(HI.gap)} tỉ. Thất nghiệp thấp hơn mức tự nhiên và giá chịu áp lực tăng.</li>
      </ul>
      <p><b>Vẽ đồ thị trong bài thi.</b> Ghi nhãn các trục (mức giá chung; GDP thực hoặc sản lượng thực), các đường AD, SRAS và LRAS, cùng mức giá và sản lượng cân bằng trên các trục (PL<sub>1</sub>, <i>Y</i><sub>1</sub>), với <i>Y</i><sub>F</sub> dưới LRAS. Chênh lệch suy thoái cho thấy <i>Y</i><sub>1</sub> nằm bên trái <i>Y</i><sub>F</sub>; chênh lệch lạm phát thì nằm bên phải.</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Khoảng cách so với toàn dụng",
  },
  {
    kicker: '3.6', title: "Cú sốc cầu", sub: "AD dịch chuyển; giá và sản lượng cùng thay đổi",
    body: `
      <p class="lede">Khi AD dịch chuyển, điểm cân bằng trượt dọc theo SRAS: mức giá và GDP thực thay đổi <b>cùng</b> chiều.</p>
      <table class="data"><tr><th></th><th>mức giá</th><th>GDP thực</th><th>thất nghiệp</th></tr>
        <tr><td>AD sang trái (chi tiêu giảm)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>tăng</td></tr>
        <tr><td>AD sang phải (chi tiêu tăng)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>giảm</td></tr></table>
      <p>Việc AD tăng làm giá tăng gây ra <b>lạm phát do cầu kéo</b>. Hãy để ý AD dịch chuyển $${M.SHIFT} tỉ nhưng GDP thực chỉ tăng $${n0(HI.gap)} tỉ: vì SRAS dốc lên nên một phần chi tiêu tăng thêm chuyển thành giá cao hơn.</p>
      <p>Hãy trả lời các câu hỏi AD–AS theo chuỗi: sự kiện → đường nào dịch chuyển, theo hướng nào → mức giá, GDP thực và thất nghiệp mới. Thị trường chứng khoán sụp đổ: của cải giảm → tiêu dùng giảm → AD sang trái → mức giá giảm, GDP thực giảm, thất nghiệp tăng.</p>
      <p>Trong ngắn hạn, lạm phát và thất nghiệp thay đổi ngược chiều nhau sau một cú sốc cầu; Chương 5 vẽ điều này thành đường Phillips ngắn hạn.</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "Mức giá và sản lượng cùng nhau",
  },
  {
    kicker: '3.6', title: "Cú sốc cung", sub: "SRAS dịch chuyển; giá và sản lượng đi theo hai hướng khác nhau",
    body: `
      <p class="lede">Khi SRAS dịch chuyển, điểm cân bằng trượt dọc theo AD: mức giá và GDP thực thay đổi <b>ngược</b> chiều.</p>
      <p><b>Cú sốc cung tiêu cực</b>, chẳng hạn giá dầu tăng vọt, làm chi phí tăng ở mọi mức sản lượng: SRAS dịch sang trái. Trong hình, mức giá tăng từ ${P0} lên ${ST2.p} trong khi GDP thực giảm xuống $${ST2.y} tỉ. Giá tăng cùng lúc với sản lượng giảm là <b>lạm phát đình trệ</b>; lạm phát này là <b>lạm phát do chi phí đẩy</b>.</p>
      <p>Trường hợp nổi tiếng nhất: lệnh cấm vận dầu mỏ của các nước Ả Rập đối với Hoa Kỳ bắt đầu vào tháng 10 năm 1973, và đến tháng 1 năm 1974 giá dầu đã gần gấp bốn lần trước đó. Một cuộc suy thoái kéo dài từ tháng 11 năm 1973 đến tháng 3 năm 1975, với lạm phát hai chữ số trong năm 1974; thất nghiệp đạt 9.0% vào tháng 5 năm 1975.</p>
      <p><b>Cú sốc cung tích cực</b> (năng lượng rẻ hơn, năng suất tăng vọt) làm SRAS dịch sang phải: giá thấp hơn <i>và</i> sản lượng nhiều hơn, ở đây là ${BOON.p} và $${BOON.y} tỉ.</p>
      <p><b>Cả hai đường cùng lúc.</b> Nếu AD dịch sang phải trong khi SRAS dịch sang trái, mức giá chắc chắn tăng, nhưng GDP thực có thể tăng hoặc giảm: điều đó phụ thuộc vào dịch chuyển nào lớn hơn. Khi hai tác động lên một biến mâu thuẫn nhau, thay đổi đó là <b>không xác định được</b> nếu thiếu thêm thông tin.</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "Lạm phát đình trệ",
  },
  {
    kicker: '3.7', title: "Tự điều chỉnh trong dài hạn", sub: "tiền lương điều chỉnh, và nền kinh tế quay về LRAS",
    body: `
      <p class="lede">Nếu để yên, một nền kinh tế đang ở trong tình trạng chênh lệch sản lượng sẽ quay về sản lượng toàn dụng, vì trong dài hạn tiền lương danh nghĩa và các giá đầu vào khác điều chỉnh.</p>
      <p><b>Chênh lệch suy thoái.</b> AD giảm; sản lượng là $${LO.y} tỉ và thất nghiệp cao. Khi có nhiều người lao động tìm việc, tiền lương danh nghĩa cuối cùng sẽ giảm. Chi phí thấp hơn làm SRAS dịch sang phải, cho đến khi điểm cân bằng trở lại LRAS: GDP thực lại là $${LR2.y} tỉ, ở mức giá thấp hơn, ${LR2.p}.</p>
      <p><b>Chênh lệch lạm phát.</b> Sau đó AD phục hồi: từ SRAS mới, sản lượng vượt lên $${B2.y} tỉ. Lao động khan hiếm nên tiền lương danh nghĩa tăng; SRAS dịch sang trái cho đến khi sản lượng quay về $${YF} tỉ, với mức giá là ${P0}.</p>
      <p>Dù theo cách nào, dài hạn cũng kết thúc trên LRAS. Một cú sốc cầu thay đổi mức giá vĩnh viễn, nhưng không thay đổi sản lượng thực.</p>
      <p>Vấn đề là thời gian. Tiền lương giảm chậm: người lao động chống lại việc cắt lương và các hợp đồng kéo dài nhiều năm, nên một cuộc suy thoái có thể kéo dài rất lâu trước khi tự khép lại. Sự chậm trễ đó là lý do cho chính sách (3.8).</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "SRAS dịch trở lại về LRAS",
  },
  {
    kicker: '3.8', title: "Chính sách tài khóa", sub: "chi tiêu chính phủ và thuế, nhắm vào chênh lệch sản lượng",
    body: `
      <p class="lede"><b>Chính sách tài khóa</b> là việc sử dụng chi mua hàng hóa của chính phủ, thuế và các khoản chuyển giao để dịch chuyển AD. Chính sách tài khóa <b>theo quyết định</b> là một thay đổi có chủ ý, được thực hiện bằng luật mới: ở Hoa Kỳ, do Quốc hội và Tổng thống.</p>
      <ul>
        <li><b>Mở rộng</b>, cho chênh lệch suy thoái: tăng <i>G</i>, giảm thuế, tăng các khoản chuyển giao. AD dịch sang phải: GDP thực tăng, thất nghiệp giảm, mức giá tăng.</li>
        <li><b>Thu hẹp</b>, cho chênh lệch lạm phát: giảm <i>G</i>, tăng thuế, giảm các khoản chuyển giao. AD dịch sang trái: mức giá giảm (hoặc lạm phát thấp hơn), GDP thực giảm.</li>
      </ul>
      <p>Trong hình, nền kinh tế bắt đầu ở chênh lệch suy thoái tại $${LO.y} tỉ. Chi mua hàng hóa của chính phủ tăng $${M.POLICY_G.toFixed(0)} tỉ; với số nhân là ${KS}, AD dịch sang phải ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT} tỉ, trở lại toàn dụng. Sau đó, một đợt bùng nổ tạo ra chênh lệch lạm phát, và việc cắt <i>G</i> với cùng quy mô sẽ xóa nó.</p>
      <p>Chính sách mở rộng thường làm tăng <b>thâm hụt ngân sách</b> của chính phủ (chi tiêu trừ thu thuế) hoặc làm giảm thặng dư; chính sách thu hẹp làm ngược lại.</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "Chính sách dịch AD về LRAS",
  },
  {
    kicker: '3.8', title: "Thay đổi lớn đến mức nào?", sub: "khoảng trống chia cho số nhân",
    body: `
      <p class="lede">Để xóa chênh lệch sản lượng, mức thay đổi của chi tiêu hoặc thuế bằng chênh lệch chia cho số nhân phù hợp.</p>
      <p>Một chênh lệch suy thoái $${n0(-LO.gap)} tỉ, MPC = ${MPC}:</p>
      <ul>
        <li><b>Với <i>G</i></b>: ${n0(-LO.gap)} ÷ ${KS} = tăng $${M.GAP_MIN.toFixed(0)} tỉ.</li>
        <li><b>Với thuế</b>: ${n0(-LO.gap)} ÷ ${n0(-M.KT)} = giảm $${(-LO.gap / -M.KT).toFixed(0)} tỉ. Cần thay đổi lớn hơn, vì một phần của khoản giảm thuế được tiết kiệm.</li>
      </ul>
      <p>Đây là những đáp án mà kì thi AP mong đợi, và đề thường hỏi mức thay đổi <b>tối thiểu</b>. Từ đó rất quan trọng: số nhân giả định mức giá giữ nguyên. Với SRAS dốc lên, một phần dịch chuyển của AD làm tăng giá thay vì sản lượng, nên AD trong hình phải dịch $${M.SHIFT} tỉ (Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} tỉ) để làm GDP thực tăng $${n0(-LO.gap)} tỉ. Vì cùng lý do, số nhân cho mức thay đổi <b>tối đa</b> của GDP thực từ một thay đổi trong chi tiêu.</p>
      <p><b>Độ trễ</b> làm yếu chính sách theo quyết định: cần thời gian để nhận ra chênh lệch, để thông qua luật, và để chi tiêu diễn ra. Đến lúc đó chênh lệch có thể đã thay đổi.</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG và mức dịch chuyển mà nó tạo ra",
  },
  {
    kicker: '3.9', title: "Các công cụ ổn định tự động", sub: "chính sách tài khóa không cần luật mới",
    body: `
      <p class="lede"><b>Các bộ ổn định tự động</b> là các khoản thuế và chuyển giao tự vận động ngược chiều chu kì kinh doanh, theo các luật đã có sẵn.</p>
      <ul>
        <li><b>Thuế thu nhập lũy tiến.</b> Khi thu nhập tăng, mỗi đô la tăng thêm bị đánh thuế nhiều hơn, nên thu thuế tăng nhanh hơn thu nhập khi kinh tế bùng nổ và giảm nhanh hơn khi suy thoái.</li>
        <li><b>Các khoản chuyển giao</b> như bảo hiểm thất nghiệp và trợ cấp thực phẩm (SNAP): nhiều người đủ điều kiện hơn khi suy thoái, ít hơn khi bùng nổ.</li>
      </ul>
      <p>Khi suy thoái, thuế giảm và chuyển giao tăng, nên thu nhập khả dụng, và chi tiêu phụ thuộc vào nó, giảm ít hơn sản lượng. Khi bùng nổ, điều ngược lại kìm hãm chi tiêu. Mỗi vòng của số nhân bị rò rỉ vào thuế hoặc quay lại dưới dạng chuyển giao, nên số nhân nhỏ hơn và mọi dao động đều nhẹ hơn.</p>
      <p>Trong hình là một chu kì giả định: màu xám là mức GDP thực sẽ dao động nếu không có các bộ ổn định, màu đen là mức dao động khi có chúng. Khi nền kinh tế rơi xuống dưới <i>Y</i><sub>F</sub>, thuế thu được (màu đỏ) giảm và chuyển giao (màu xanh lam) tăng.</p>
      <p>Chúng hoạt động mà không có độ trễ quyết định, nhưng chỉ <b>làm dịu</b> chênh lệch chứ không xóa nó. Chúng cũng làm thâm hụt ngân sách tăng khi suy thoái và giảm khi bùng nổ mà không cần biểu quyết nào.</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "Đi ngược chu kì kinh tế",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["GDP thực", `$${q.y.toFixed(0)} tỉ`], ["mức giá chung", q.p.toFixed(1)], ["chênh lệch sản lượng", `${n0(q.gap)} ($ tỉ)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `Tổng cung dài hạn: thẳng đứng tại sản lượng toàn dụng. Trong dài hạn, tiền lương và giá điều chỉnh hoàn toàn, nên sản lượng do nguồn lực và công nghệ quyết định, không phải mức giá.`, facts: () => [['Y_F', `$${YF} tỉ`], ['unemployment', "ở mức tự nhiên"]] };
const adPlate = sA => [["dịch chuyển của AD", `${n0(sA / E.b)} ($ tỉ)`]];
const srPlate = sS => [["dịch chuyển của SRAS", `${n0(-sS / E.d)} ($ tỉ)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "Tổng cầu. Nó dịch sang trái khi chi tiêu giảm ở mọi mức giá (của cải hoặc niềm tin thấp hơn, đồng đô la mạnh hơn), sang phải khi chi tiêu tăng.", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "Tổng cung ngắn hạn, không đổi ở trang này: các cú sốc ở đây là cú sốc cầu.", facts: () => [['slope', `${E.d} trên mỗi $ tỉ`]] },
  gap: { text: "Điểm cân bằng ngắn hạn (xanh lam) nơi AD cắt SRAS; màu đỏ là khoảng cách của nó so với sản lượng toàn dụng: chênh lệch sản lượng. Đoạn màu xanh lam trên trục giá là mức thay đổi của mức giá so với 100.", facts: s => eqFacts(open(s)) },
  adcurve: { text: "Tổng cầu: GDP thực được cầu ở mỗi mức giá. Nó dốc xuống vì hiệu ứng của cải, hiệu ứng lãi suất và hiệu ứng tỉ giá hối đoái.", facts: () => [["tại PL 100", `$${M.yOf(100).toFixed(0)} tỉ`], ["mỗi điểm của PL", `−$${(1 / E.b).toFixed(0)} tỉ`]] },
  slide: { text: "Một sự di chuyển dọc theo AD: chỉ có mức giá thay đổi. Một dịch chuyển của AD cần có thay đổi trong chi tiêu ở mọi mức giá.", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["mức giá chung", p.toFixed(1)], ["GDP thực được cầu", `$${M.yOf(p).toFixed(0)} tỉ`]]; } },
  spend: { text: "GDP thực được cầu, theo từng thành phần. G cố định; C giảm theo mức giá qua hiệu ứng của cải, I qua hiệu ứng lãi suất, NX qua hiệu ứng tỉ giá hối đoái.", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `Chính phủ mua thêm $${M.DG} tỉ (màu đỏ). Đó là thu nhập của ai đó, người này chi tiêu ${MPC} trong đó; và cứ thế, mỗi vòng bằng ${MPC} của vòng trước. Chồng cột tiến gần tới ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["tổng cộng đến nay", `$${M.sumG(Math.max(n, 0)).toFixed(1)} tỉ`], ['multiplier', KS]]; } },
  taxcut: { text: `Giảm thuế $${M.DT} tỉ. Các hộ gia đình tiết kiệm ${MPS} (màu xám) và chi tiêu ${(M.MPC * M.DT).toFixed(0)}; các vòng sau đó diễn ra như với chi tiêu. Chồng cột tiến gần tới ${M.DY_T.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["tổng cộng đến nay", `$${M.sumT(Math.max(n, 0)).toFixed(1)} tỉ`], ["số nhân thuế", KT]]; } },
  balanced: { text: `G và thuế cùng tăng $${M.DG} tỉ: chi tiêu thêm ${M.DY_G.toFixed(0)}, thuế lấy đi ${M.DY_T.toFixed(0)}. GDP thực tăng bằng mức thay đổi của G: số nhân ngân sách cân bằng bằng 1.`, facts: () => [["từ G", `+${M.DY_G.toFixed(0)}`], ["từ thuế", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "Tổng cung ngắn hạn: dốc lên, vì tiền lương danh nghĩa và một số giá đầu vào khác bị cố định trong một thời gian.", facts: () => [['slope', `${E.d} trên mỗi $ tỉ`], ["tại PL 100", `$${YF} tỉ`]] },
  srlras: lrasPlate,
  srpoint: { text: "Một sự di chuyển dọc theo SRAS: mức giá thay đổi trong khi tiền lương danh nghĩa không đổi, nên sản lượng thay đổi.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["mức giá chung", p.toFixed(1)], ["GDP thực được cung", `$${M.srY(p).toFixed(0)} tỉ`]]; } },
  wages: { text: "Giá mà doanh nghiệp bán hàng (xanh lam) và mức họ trả cho người lao động (xám). Trong ngắn hạn tiền lương bị cố định, nên tiền lương thực, W/P, vận động ngược chiều với mức giá.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["mức giá chung", p.toFixed(1)], ["tiền lương danh nghĩa", `${M.W0}`], ["tiền lương thực", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "Đường giới hạn khả năng sản xuất. Một điểm trên đường này sử dụng hết mọi nguồn lực, tức là phiên bản của sản lượng tại LRAS trên PPC.", facts: () => [["trên đường cong", "toàn dụng"], ["bên trong nó", "khoảng trống suy thoái"]] },
  growth: { text: "Tăng trưởng: thêm lao động, vốn, vốn nhân lực, tài nguyên thiên nhiên hoặc công nghệ tốt hơn sẽ đẩy PPC ra ngoài và dịch LRAS sang phải cùng lúc.", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["sản lượng tiềm năng", `$${(YF + (M.YF2 - YF) * u).toFixed(0)} tỉ`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "Tổng cầu, không đổi: một cú sốc cung làm điểm cân bằng di chuyển dọc theo nó.", facts: () => [["tại PL 100", `$${YF} tỉ`]] },
  shsras: { text: "SRAS, dịch chuyển do cú sốc cung: sang trái khi chi phí tăng (giá dầu tăng vọt), sang phải khi chi phí giảm.", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "Cú sốc cung tiêu cực: mức giá cao hơn và sản lượng thấp hơn, tức là lạm phát đình trệ. Cú sốc cung tích cực: mức giá thấp hơn và sản lượng cao hơn.", facts: s => eqFacts(shock(s)) },
  adjad: { text: "Tổng cầu: giảm, tạo ra chênh lệch suy thoái; sau đó phục hồi, tạo ra chênh lệch lạm phát.", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "SRAS dịch chuyển khi tiền lương danh nghĩa điều chỉnh: sang phải khi thất nghiệp cao và tiền lương giảm, sang trái khi lao động khan hiếm và tiền lương tăng. Quá trình dừng lại khi sản lượng trở về mức toàn dụng.", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "Điểm cân bằng. Mọi sự điều chỉnh đều kết thúc trên LRAS; chỉ có mức giá là thay đổi.", facts: s => eqFacts(adj(s)) },
  fisad: { text: `Tổng cầu, dịch chuyển do chính sách: mỗi $1 của G làm nó dịch $${KS}. Chính sách nhằm đưa điểm cân bằng về LRAS.`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "Tổng cung ngắn hạn, không thay đổi do chính sách tài khóa ở đây.", facts: () => [['slope', `${E.d} trên mỗi $ tỉ`]] },
  fiseq: { text: "Điểm cân bằng và chênh lệch của nó: chính sách tài khóa dịch AD cho đến khi chênh lệch được xóa bỏ.", facts: s => eqFacts(fis(s)) },
  gcol: { text: `Thay đổi trong chi mua hàng hóa của chính phủ. +${M.POLICY_G.toFixed(0)} là mở rộng, −${M.POLICY_G.toFixed(0)} là thu hẹp.`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))} ($ tỉ)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "GDP thực qua một chu kì kinh doanh giả định. Màu xám: các dao động khi không có các cơ chế ổn định tự động. Màu đen: khi có chúng, nhẹ hơn.", facts: () => [["dao động khi không có", `±$${M.STAB.amp} tỉ`], ["dao động khi có", `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} tỉ`]] },
  now: { text: "Vị trí hiện tại của nền kinh tế trong chu kì: chênh lệch sản lượng của nó quyết định thuế và các khoản chuyển giao.", facts: s => [["chênh lệch sản lượng", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))} ($ tỉ)`]] },
  stabilizers: { text: "Thuế thu được (đỏ) và các khoản chuyển giao chi trả (xanh lam), tính theo thay đổi so với mức toàn dụng. Khi suy thoái, thuế giảm và chuyển giao tăng; khi bùng nổ thì ngược lại. Không cần luật mới.", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))} ($ tỉ)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))} ($ tỉ)`]]; } },
};
