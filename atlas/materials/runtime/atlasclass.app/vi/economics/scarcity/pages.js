// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const usd = v => `$${v.toFixed(2)}`;
const T = M.TABLE, TR = M.TR, E0 = M.E0;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the island's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["cá (nghìn tấn)", ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ["số thuyền phải từ bỏ", '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [["Quốc gia A", TR.A.wheat, TR.A.cloth], ["Quốc gia B", TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(["số giờ cho một đơn vị", 'wheat', 'cloth'], [["Quốc gia A", g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ["Quốc gia B", g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(["chi phí cơ hội", "của 1 lúa mì", "của 1 vải"], [["Quốc gia A", `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ["Quốc gia B", `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', "khi không thương mại", "khi có thương mại", 'gain'], [
  ["Quốc gia A", `${TR.aut.A[0]} lúa mì, ${TR.aut.A[1]} vải`, `${M.CONS.A[0]} lúa mì, ${M.CONS.A[1]} vải`, `+${M.CONS.A[0] - TR.aut.A[0]} lúa mì, +${M.CONS.A[1] - TR.aut.A[1]} vải`],
  ["Quốc gia B", `${TR.aut.B[0]} lúa mì, ${TR.aut.B[1]} vải`, `${M.CONS.B[0]} lúa mì, ${M.CONS.B[1]} vải`, `+${M.CONS.B[0] - TR.aut.B[0]} lúa mì, +${M.CONS.B[1] - TR.aut.B[1]} vải`]]);
const mktTable = tbl(["giá ($ một cốc)", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [["lượng cầu", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ["lượng cung", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(["cả hai cùng dịch chuyển", 'P', 'Q'], [["cầu ↑, cung ↑", '?', '↑'], ["cầu ↓, cung ↓", '?', '↓'], ["cầu ↑, cung ↓", '↑', '?'], ["cầu ↓, cung ↑", '↓', '?']]);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Các khái niệm kinh tế cơ bản", sub: "khan hiếm, lựa chọn, thương mại và thị trường",
    body: `
      <p class="lede">Không bao giờ có đủ mọi thứ. Kinh tế học nghiên cứu cách con người chọn làm gì với những gì mình có.</p>
      <p>Hình minh họa một hòn đảo giả định có thể đánh cá hoặc đóng thuyền với cùng số công nhân, đất đai và công cụ. Đường cong là mọi tổ hợp tốt nhất mà đảo có thể làm ra. Đi dọc theo nó từ A đến F: mỗi nghìn tấn cá tăng thêm tốn một số thuyền, và mỗi lần lại tốn nhiều thuyền hơn lần trước. Các cột đỏ bên phải là những chi phí đó, ${M.OC.join(', ')}: chúng tăng dần.</p>
      <p>Một hình duy nhất đó chứa cả chương. Nguồn lực là <b>khan hiếm</b>, nên chọn một thứ nghĩa là từ bỏ một thứ khác: đó là <b>chi phí cơ hội</b>. Mỗi người và mỗi quốc gia có chi phí cơ hội khác nhau, nên họ có lợi khi <b>chuyên môn hóa và trao đổi</b>. Và trên thị trường, lựa chọn của người mua và người bán gặp nhau thành <b>cầu</b> và <b>cung</b>, rồi định ra một mức giá.</p>
      <p>Đây là Chương 1 của AP Macroeconomics, chiếm 5–10% phần trắc nghiệm. Chương này ngắn, nhưng mọi chương sau đều dựa vào nó: tổng cầu và tổng cung (Chương 3), thị trường tiền tệ (Chương 4) và thị trường ngoại hối (Chương 6) đều được vẽ và dịch chuyển theo cách chương này vẽ và dịch chuyển một thị trường.</p>
    `,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: "Mỗi đơn vị cá tốn nhiều thuyền hơn",
  },
  {
    kicker: '1.1', title: "Khan hiếm", sub: "nguồn lực hạn chế, mong muốn vô hạn",
    body: `
      <p class="lede"><b>Sự khan hiếm</b> nghĩa là nhu cầu của con người là vô hạn nhưng nguồn lực để thỏa mãn chúng thì có hạn. Đó là lý do mọi lựa chọn đều có chi phí.</p>
      <p>Các nhà kinh tế chia nguồn lực thành bốn <b>yếu tố sản xuất</b>, mỗi yếu tố nhận một khoản thu nhập riêng:</p>
      <ul>
        <li><b>Đất đai</b>: tài nguyên thiên nhiên, từ ruộng đồng đến nguồn cá và dầu mỏ. Nhận <b>tiền thuê đất</b>.</li>
        <li><b>Lao động</b>: sức lao động của con người, cả thể chất lẫn trí óc. Nhận <b>tiền lương</b>. Kĩ năng và học vấn là <b>vốn nhân lực</b>.</li>
        <li><b>Tư bản</b>: những thứ được tạo ra để làm ra những thứ khác: công cụ, máy móc, nhà xưởng. Nhận <b>tiền lãi</b>. Tiền không phải là tư bản theo nghĩa này; tiền dùng để mua tư bản.</li>
        <li><b>Tinh thần kinh doanh</b>: tổ chức ba yếu tố còn lại và chấp nhận rủi ro khi mở một doanh nghiệp mới. Nhận <b>lợi nhuận</b>.</li>
      </ul>
      <p>Hình cho hòn đảo ${M.TOK.n} đơn vị nguồn lực. Mỗi đơn vị chỉ làm một việc: đánh cá hoặc đóng thuyền, không làm cả hai. Chuyển một đơn vị sang đánh cá (màu đỏ) thì được nhiều cá hơn và ít thuyền hơn. Dù phân chia thế nào, sản lượng cũng không bao giờ đạt mức người dân đảo mong muốn (màu xám): ${M.WANT.fish} nghìn tấn cá và ${M.WANT.boats} chiếc thuyền. Khoảng cách đó không bao giờ biến mất. Đó chính là sự khan hiếm.</p>
      <p>Khan hiếm không phải là nghèo đói: một nước giàu cũng gặp khan hiếm, vì nhu cầu của họ tăng cùng với khả năng. Khan hiếm cũng không phải là tình trạng thiếu hụt, tức là khoảng chênh lệch tạm thời của thị trường ở một mức giá (1.6).</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Nguồn lực được chia theo hai cách",
  },
  {
    kicker: '1.1', title: "Ai quyết định", sub: "các hệ thống kinh tế và cách các nhà kinh tế lập luận",
    body: `
      <p class="lede">Vì nguồn lực khan hiếm, mọi xã hội đều phải trả lời ba câu hỏi: sản xuất <b>cái gì</b>, sản xuất <b>như thế nào</b> và sản xuất <b>cho ai</b>.</p>
      <ul>
        <li>Trong <b>nền kinh tế thị trường</b>, cá nhân và doanh nghiệp trả lời các câu hỏi đó thông qua giá cả, với sở hữu tư nhân và trao đổi tự nguyện. Trong <i>Của cải của các quốc gia</i> (1776), Adam Smith lập luận rằng khi theo đuổi lợi ích riêng trên thị trường, con người được dẫn dắt như bởi một <b>bàn tay vô hình</b> để phục vụ người khác.</li>
        <li>Trong <b>nền kinh tế chỉ huy</b>, chính phủ quyết định: chính phủ sở hữu nguồn lực và lập kế hoạch sản lượng.</li>
        <li>Mọi nền kinh tế thực tế đều là <b>nền kinh tế hỗn hợp</b>: chủ yếu là thị trường, trong đó chính phủ cung cấp một số hàng hóa, đặt ra luật lệ và phân phối lại thu nhập. Các nền kinh tế khác nhau ở tỉ lệ pha trộn này.</li>
      </ul>
      <p><b>Kinh tế học vi mô</b> nghiên cứu lựa chọn của từng hộ gia đình, doanh nghiệp và thị trường; <b>kinh tế học vĩ mô</b>, nội dung của khóa học này, nghiên cứu toàn bộ nền kinh tế: tổng sản lượng, thất nghiệp, lạm phát, tăng trưởng.</p>
      <p>Một phát biểu <b>thực chứng</b> nói về điều đang là, và có thể kiểm chứng: “mức lương tối thiểu cao hơn làm giảm việc làm của thanh thiếu niên.” Một phát biểu <b>chuẩn tắc</b> nói về điều nên là: “nên tăng mức lương tối thiểu.” Những từ như <i>nên</i>, <i>công bằng</i> hay <i>quá nhiều</i> cho thấy đó là phát biểu chuẩn tắc.</p>
      <p>Các mô hình kinh tế cũng giữ mọi yếu tố khác không đổi, tức <b>ceteris paribus</b>, để xét từng nguyên nhân một. Mọi đường cong trong chương này đều được vẽ theo cách đó.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: "Sản xuất cái gì, như thế nào, cho ai",
  },
  {
    kicker: '1.2', title: "Chi phí cơ hội", sub: "đường giới hạn khả năng sản xuất",
    body: `
      <p class="lede"><b>Chi phí cơ hội</b> của một lựa chọn là giá trị của phương án tốt nhất tiếp theo mà ta từ bỏ.</p>
      <p><b>Đường giới hạn khả năng sản xuất</b> (PPC) cho biết lượng tối đa của hai hàng hóa mà một nền kinh tế có thể làm ra, khi nguồn lực và công nghệ không đổi và được sử dụng hết. PPC của hòn đảo:</p>
      ${ppcTable}
      <p>Đi từ C đến D được thêm 1 nghìn tấn cá và mất ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} chiếc thuyền. Chi phí cơ hội của chỗ cá đó là ${M.OC[2]} chiếc thuyền. Đi ngược lại, từ D về C, chi phí cơ hội của mỗi chiếc trong ${M.OC[2]} chiếc thuyền đó là 1/${M.OC[2]} nghìn tấn cá: số này là nghịch đảo của số kia.</p>
      <p>Hình vẽ từng bước: màu xanh, thêm một đơn vị cá; màu đỏ, số thuyền phải từ bỏ. Giữa hai điểm, chi phí cơ hội là độ dốc của đường cong (bỏ qua dấu): lượng giảm trên trục tung ứng với mỗi đơn vị tăng trên trục hoành.</p>
      <p>Các bước màu đỏ ngày càng lớn, ${M.OC.join(', ')}: đó là <b>chi phí cơ hội tăng dần</b>. Những nguồn lực được chuyển sang đánh cá đầu tiên là những nguồn lực giỏi đánh cá nhất và kém đóng thuyền nhất; những nguồn lực cuối cùng là các thợ đóng tàu lành nghề, đánh được ít cá và để lại nhiều chiếc thuyền chưa được đóng. Vì các nguồn lực không phù hợp như nhau với cả hai hàng hóa nên PPC <b>lồi ra ngoài</b> (lõm về phía gốc tọa độ).</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: "Số thuyền phải từ bỏ cho mỗi đơn vị cá",
  },
  {
    kicker: '1.2', title: "Trên, trong và ngoài đường cong", sub: "hiệu quả và chi phí không đổi",
    body: `
      <p class="lede">Vị trí của một điểm so với PPC cho biết nền kinh tế sử dụng nguồn lực tốt đến đâu.</p>
      <ul>
        <li><b>Trên</b> đường cong: <b>hiệu quả sản xuất</b>. Làm nhiều hàng hóa này hơn nghĩa là làm ít hàng hóa kia hơn.</li>
        <li><b>Bên trong</b> đường cong: <b>không hiệu quả</b>, hay nguồn lực bị <b>bỏ không</b>. Tại (${M.STOPS[0].fish}, ${M.STOPS[0].boats}), hòn đảo có thể làm thêm ${M.STOPS[1].boats - M.STOPS[0].boats} chiếc thuyền mà không mất cá. Suy thoái đưa nền kinh tế đến vị trí này; nó không làm dịch chuyển đường cong.</li>
        <li><b>Bên ngoài</b> đường cong: <b>không thể đạt được</b> với nguồn lực và công nghệ hiện nay, chẳng hạn (${M.STOPS[2].fish}, ${M.STOPS[2].boats}). Tăng trưởng hoặc thương mại (1.3) có thể đưa nền kinh tế đến đó.</li>
      </ul>
      <p>Mọi điểm trên đường cong đều hiệu quả về sản xuất, nhưng chúng không tốt như nhau. Điểm duy nhất tạo ra cơ cấu hàng hóa mà xã hội đánh giá cao nhất là <b>hiệu quả phân bổ</b>.</p>
      <p>Khi các nguồn lực phù hợp như nhau với cả hai hàng hóa, chi phí cơ hội ở mọi bước đều bằng nhau và PPC là một <b>đường thẳng</b>: <b>chi phí cơ hội không đổi</b>. Trên đồ thị nhỏ, mỗi đơn vị cá luôn tốn ${M.LIN_OC} chiếc thuyền, chính là độ dốc của đường thẳng. Các câu hỏi AP dùng PPC đường thẳng cho lợi thế so sánh (1.3); dùng PPC cong cho chi phí tăng dần.</p>`,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Đạt được và không đạt được",
  },
  {
    kicker: '1.2', title: "Dịch chuyển đường cong", sub: "tăng trưởng kinh tế",
    body: `
      <p class="lede"><b>Tăng trưởng kinh tế</b> là sự dịch chuyển ra ngoài của PPC: nền kinh tế có thể làm ra nhiều hơn cả hai hàng hóa.</p>
      <p>PPC được vẽ với nguồn lực và công nghệ cho trước, nên chỉ thay đổi của chúng mới làm nó dịch chuyển:</p>
      <ul>
        <li><b>Dịch ra ngoài</b>: nhiều nguồn lực hơn (lực lượng lao động lớn hơn, nhiều tư bản hơn, tài nguyên thiên nhiên mới), vốn nhân lực nhiều hơn, hoặc công nghệ tốt hơn.</li>
        <li><b>Xoay</b>: công nghệ tốt hơn chỉ cho một hàng hóa. Lưới tốt hơn làm đầu cá dịch ra ngoài; đầu thuyền vẫn ở nguyên chỗ cũ, vì sản lượng khi chỉ làm thuyền không đổi. Dù vậy, hòn đảo giờ vẫn có thể có nhiều thuyền hơn: làm ra cá tốn ít nguồn lực hơn, nên còn lại nhiều hơn cho thuyền.</li>
        <li><b>Dịch vào trong</b>: nguồn lực bị phá hủy hoặc mất đi, do chiến tranh, thiên tai hoặc di cư.</li>
      </ul>
      <p>Không làm dịch chuyển PPC: thất nghiệp và suy thoái (một điểm nằm bên trong đường cong), và thay đổi về nhu cầu của con người (một sự di chuyển dọc theo đường cong).</p>
      <p>Lựa chọn hôm nay làm dịch chuyển đường cong của ngày mai. Thuyền là <b>tư liệu sản xuất</b>; cá là <b>hàng tiêu dùng</b>. Một hòn đảo đóng nhiều thuyền hơn bây giờ thì bây giờ ăn ít hơn, nhưng có nhiều thuyền hơn nên sau này PPC dịch ra xa hơn. Một nền kinh tế chọn nhiều tư liệu sản xuất hơn sẽ tăng trưởng nhanh hơn.</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Dịch ra, xoay, dịch vào",
  },
  {
    kicker: '1.3', title: "Lợi thế so sánh", sub: "ai nên sản xuất cái gì",
    body: `
      <p class="lede">Một nhà sản xuất có <b>lợi thế so sánh</b> về một hàng hóa khi có thể làm ra nó với chi phí cơ hội thấp hơn nhà sản xuất khác. Thương mại dựa trên lợi thế so sánh, không phải lợi thế tuyệt đối.</p>
      <p>Hai quốc gia giả định, mỗi nước dùng hết nguồn lực của mình (một bảng <b>sản lượng</b>):</p>
      ${outTable}
      <p>Quốc gia A có <b>lợi thế tuyệt đối</b> về cả hai hàng hóa: với nguồn lực của mình, A làm ra nhiều hơn mỗi loại. Điều đó chưa quyết định ai nên làm gì. Chi phí cơ hội mới quyết định. A từ bỏ ${TR.A.cloth} vải để có ${TR.A.wheat} lúa mì, nên 1 lúa mì tốn của A ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} vải. Với số liệu sản lượng, hãy chia hàng hóa <i>còn lại</i> cho hàng hóa đang tính chi phí (“còn lại trên”).</p>
      ${ocTable}
      <p>A làm lúa mì rẻ hơn (${g(M.OCW.A)} so với ${g(M.OCW.B)} vải): A có lợi thế so sánh về lúa mì. B làm vải rẻ hơn (${g(M.OCC.B)} so với ${g(M.OCC.A)} lúa mì): B có lợi thế so sánh về vải. Các chi phí cơ hội là nghịch đảo của nhau, nên mỗi nước luôn có lợi thế so sánh về một hàng hóa (trừ khi chi phí của hai nước bằng nhau).</p>
      <p>Cũng những dữ kiện đó, trình bày thành bảng <b>đầu vào</b>, là số giờ mỗi nước cần cho một đơn vị (với ${TR.hours} giờ lao động):</p>
      ${inTable}
      <p>Ít giờ hơn là lợi thế tuyệt đối. Bây giờ hãy chia số giờ của chính hàng hóa đó cho số giờ của hàng hóa kia (“đầu vào: chính nó trên”): 1 lúa mì tốn của A ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} vải. Kết quả vẫn như vậy.</p>
      <p>David Ricardo đã đưa ra lập luận này năm 1817 với cùng tình huống đặc biệt đó: Bồ Đào Nha cần ít nhân công hơn Anh cho cả rượu vang lẫn vải, vậy mà cả hai nước đều có lợi khi Bồ Đào Nha làm rượu vang còn Anh làm vải.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Tuyệt đối và so sánh",
  },
  {
    kicker: '1.3', title: "Lợi ích từ thương mại", sub: "chuyên môn hóa, trao đổi và tiêu dùng vượt ra ngoài đường cong",
    body: `
      <p class="lede">Khi mỗi quốc gia chuyên môn hóa vào hàng hóa mà mình có lợi thế so sánh rồi trao đổi với nhau, cả hai có thể tiêu dùng một tổ hợp nằm ngoài PPC của chính mình.</p>
      <p>Khi không có thương mại, mỗi quốc gia tiêu dùng những gì mình sản xuất, tức là một điểm trên PPC của mình: A tại (${TR.aut.A.join(', ')}), B tại (${TR.aut.B.join(', ')}), lúa mì viết trước. Cộng lại: ${TR.aut.A[0] + TR.aut.B[0]} lúa mì và ${TR.aut.A[1] + TR.aut.B[1]} vải.</p>
      <p>Bây giờ A chỉ sản xuất lúa mì (${TR.A.wheat}) và B chỉ sản xuất vải (${TR.B.cloth}). Cộng lại: ${TR.A.wheat} lúa mì và ${TR.B.cloth} vải, nhiều hơn ở cả hai hàng hóa. A gửi cho B ${TR.sent} lúa mì để đổi lấy ${M.GOT} vải: ${TR.terms} vải cho mỗi đơn vị lúa mì.</p>
      ${gainTable}
      <p>Mỗi điểm màu đỏ nằm ngoài PPC của quốc gia đó. A tự mình chỉ có thể làm được ${M.onPPC('A', M.CONS.A[1])} lúa mì với ${M.CONS.A[1]} vải; B chỉ làm được ${M.onPPC('B', M.CONS.B[1])}.</p>
      <p><b>Tỉ lệ trao đổi</b>, tức giá của một hàng hóa tính bằng hàng hóa kia, phải nằm giữa hai chi phí cơ hội, ở đây là giữa ${g(M.OCW.A)} và ${g(M.OCW.B)} vải cho mỗi đơn vị lúa mì. Tại ${TR.terms}, A nhận được nhiều vải hơn cho số lúa mì của mình so với ${g(M.OCW.A)} mà A phải từ bỏ nếu tự làm vải, còn B trả ít hơn ${g(M.OCW.B)} vải mà lúa mì đó sẽ tốn của B ở trong nước. Ngoài khoảng này, một trong hai quốc gia sẽ muốn tự sản xuất hàng hóa đó hơn.</p>
`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Cả hai tiêu dùng vượt ra ngoài đường giới hạn của mình",
  },
  {
    kicker: '1.4', title: "Yêu sách", sub: "luật cầu",
    body: `
      <p class="lede"><b>Cầu</b> là lượng hàng người mua sẵn lòng và có khả năng mua ở mỗi mức giá, các yếu tố khác không đổi. <b>Luật cầu</b>: khi giá tăng, lượng cầu giảm.</p>
      <p>Một thị trường cà phê giả định, lượng tính bằng nghìn cốc mỗi ngày:</p>
      ${mktTable}
      <p>Đường cầu dốc xuống vì ba lí do:</p>
      <ul>
        <li><b>Hiệu ứng thay thế</b>: giá cao hơn làm các hàng hóa khác trở nên tương đối rẻ hơn, nên người mua chuyển sang chúng.</li>
        <li><b>Hiệu ứng thu nhập</b>: giá cao hơn khiến cùng một mức thu nhập mua được ít hơn.</li>
        <li><b>Thỏa dụng biên giảm dần</b>: mỗi cốc thêm vào mang lại ít thỏa mãn hơn cốc trước, nên người mua trả ít hơn cho lượng nhiều hơn.</li>
      </ul>
      <p>Trong hình, giá trước tiên thay đổi từ ${usd(LO)} đến ${usd(HI)}: điểm trượt <b>dọc theo</b> đường cong. Đó là một <b>thay đổi của lượng cầu</b>, từ ${M.qd(LO)} đến ${M.qd(HI)}. Thay đổi giá của chính hàng hóa đó không bao giờ làm dịch chuyển đường cầu của nó.</p>
`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: "Dọc theo đường cong, rồi dịch chuyển",
  },
  {
    kicker: '1.4', title: "Dịch chuyển đường cầu", sub: "sự thay đổi của cầu",
    body: `
      <p class="lede">Một <b>thay đổi của cầu</b> làm dịch chuyển cả đường cong: ở mọi mức giá, người mua muốn nhiều hơn (sang phải) hoặc ít hơn (sang trái). Chỉ có thay đổi của một yếu tố khác ngoài giá của chính hàng hóa đó mới gây ra điều này.</p>
      <p><b>Các yếu tố xác định cầu</b>:</p>
      <ul>
        <li><b>Thị hiếu</b> và sở thích: một báo cáo cho rằng cà phê tốt cho sức khỏe làm cầu dịch sang phải.</li>
        <li><b>Thu nhập</b>: với <b>hàng hóa thông thường</b>, thu nhập tăng làm cầu tăng; với <b>hàng hóa thứ cấp</b> (đi xe buýt, nhãn hiệu của cửa hàng), thu nhập tăng làm cầu giảm.</li>
        <li><b>Giá của hàng hóa liên quan</b>: giá của <b>hàng hóa thay thế</b> (trà) tăng làm cầu cà phê tăng; giá của <b>hàng hóa bổ sung</b> (bánh ngọt, máy pha cà phê) tăng làm cầu cà phê giảm.</li>
        <li><b>Kì vọng</b>: người mua kì vọng giá hoặc thu nhập của mình sẽ tăng thì mua nhiều hơn ngay bây giờ.</li>
        <li><b>Số lượng người mua</b>: thị trường có nhiều người hơn thì cầu lớn hơn.</li>
      </ul>
      <p>Trong hình, giá giữ ở ${usd(E0.P)} còn đường cong tự dịch chuyển, ${M.ALONG.shift} nghìn cốc sang phải, rồi sang trái: lượng tại ${usd(E0.P)} đi từ ${E0.Q} đến ${M.qd(E0.P, M.ALONG.shift)}, rồi đến ${M.qd(E0.P, -M.ALONG.shift)}.</p>
      <p>Hãy phân biệt rõ các thuật ngữ. “Cầu” là cả đường cong; “lượng cầu” là một điểm trên đó. Thay đổi giá gây ra thay đổi của lượng cầu; một yếu tố xác định cầu gây ra thay đổi của cầu.</p>
`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: "Chính đường cong dịch chuyển",
  },
  {
    kicker: '1.5', title: "Cung", sub: "luật cung và các yếu tố làm cung dịch chuyển",
    body: `
      <p class="lede"><b>Cung</b> là lượng hàng người bán sẵn lòng và có khả năng bán ở mỗi mức giá, các yếu tố khác không đổi. <b>Luật cung</b>: khi giá tăng, lượng cung tăng.</p>
      <p>Giá cao hơn làm mỗi cốc có lợi nhuận hơn, và bù đắp chi phí cao hơn của việc sản xuất nhiều hơn: sản xuất thêm sản lượng thường tốn nhiều chi phí hơn trên mỗi đơn vị (chi phí biên tăng dần), như PPC cong lồi ra ngoài đã cho thấy. Vì vậy đường cung dốc lên. Trong hình, giá tăng từ ${usd(LO)} đến ${usd(HI)} làm lượng cung tăng từ ${M.qs(LO)} đến ${M.qs(HI)}: một sự dịch chuyển dọc theo đường cong.</p>
      <p><b>Các yếu tố xác định cung</b> làm dịch chuyển cả đường cong:</p>
      <ul>
        <li><b>Giá đầu vào</b>: hạt cà phê đắt hơn hoặc tiền lương cao hơn làm cung dịch sang trái.</li>
        <li><b>Công nghệ</b> và năng suất: một chiếc máy nhanh hơn làm cung dịch sang phải.</li>
        <li><b>Số lượng người bán</b>: nhiều quán cà phê hơn thì cung nhiều hơn.</li>
        <li><b>Thuế và trợ cấp</b>: thuế đánh trên mỗi đơn vị làm cung dịch sang trái; trợ cấp làm cung dịch sang phải. Quy định làm tăng chi phí cũng vậy.</li>
        <li><b>Kì vọng</b> của người bán: nếu họ kì vọng giá cao hơn về sau, họ có thể giữ lại hàng, giảm cung bây giờ.</li>
        <li><b>Giá của các hàng hóa khác</b> mà người bán có thể sản xuất: nếu trà sinh lời tốt hơn, một quán cà phê sẽ cung ít cà phê hơn.</li>
      </ul>
      <p>Dịch chuyển sang phải là một <b>sự tăng cung</b>: nhiều hàng hơn được chào bán ở mọi mức giá. Trên đồ thị, đó cũng là dịch chuyển <i>xuống dưới</i>: mỗi lượng giờ được chào bán ở mức giá thấp hơn. Hãy nói “phải” và “trái”, đừng bao giờ nói “lên”, để tránh nhầm lẫn.</p>
`,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: "Cung: di chuyển dọc đường và dịch chuyển",
  },
  {
    kicker: '1.6', title: "Cân bằng thị trường", sub: "thiếu hụt, dư thừa và mức giá làm thị trường cân bằng",
    body: `
      <p class="lede">Thị trường ở trạng thái <b>cân bằng</b> tại mức giá mà lượng cầu bằng lượng cung. Khi đó, thị trường được thanh toán hết.</p>
      <p>Trong thị trường cà phê, đó là <i>P</i>* = ${usd(E0.P)} và <i>Q</i>* = ${E0.Q} nghìn cốc: trong bảng tại ${usd(E0.P)}, cả hai đều bằng ${E0.Q}.</p>
      <p>Nếu giữ giá ở bất kì mức nào khác, thị trường ở trạng thái <b>mất cân bằng</b>:</p>
      <ul>
        <li><b>Trên</b> mức cân bằng, tại ${usd(HI)}: người bán chào bán ${M.qs(HI)} nhưng người mua chỉ lấy ${M.qd(HI)}. Có một <b>lượng dư thừa</b> là ${M.qs(HI) - M.qd(HI)}: cà phê không bán được. Người bán giảm giá.</li>
        <li><b>Dưới</b> mức cân bằng, tại ${usd(LO)}: người mua muốn ${M.qd(LO)} nhưng người bán chỉ chào bán ${M.qs(LO)}. Có một <b>lượng thiếu hụt</b> là ${M.qd(LO) - M.qs(LO)}: xếp hàng dài và kệ trống. Người mua trả giá cao lên.</li>
      </ul>
      <p>Thanh màu đỏ là khoảng chênh lệch, đo theo chiều ngang, tính bằng lượng; mũi tên là áp lực lên giá. Dù theo cách nào, giá cũng bị đẩy về phía ${usd(E0.P)}, và khoảng chênh lệch khép lại. Mức giá tối đa theo luật định đặt dưới mức cân bằng (<b>giá trần</b>) làm thiếu hụt kéo dài; mức giá tối thiểu theo luật định đặt trên mức cân bằng (<b>giá sàn</b>) làm dư thừa kéo dài.</p>
      <p>Lượng thực sự được bán là lượng nhỏ hơn trong hai lượng: tại ${usd(HI)} chỉ có ${M.qd(HI)} được mua, tại ${usd(LO)} chỉ có ${M.qs(LO)} được bán.</p>
`,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: "Giá bị giữ lệch khỏi mức cân bằng",
  },
  {
    kicker: '1.6', title: "Thay đổi của điểm cân bằng", sub: "một đường cong dịch chuyển",
    body: `
      <p class="lede">Khi cầu hoặc cung dịch chuyển, điểm cân bằng di chuyển dọc theo đường còn lại đến một mức giá và lượng mới.</p>
      <p>Hãy làm theo ba bước và vẽ ra: (1) đường nào dịch chuyển, và vì sao; (2) theo hướng nào; (3) đọc giao điểm mới và so với giao điểm cũ. Ghi nhãn các trục là <i>P</i> và <i>Q</i>, các đường cong là D và S, điểm cân bằng cũ là <i>P</i><sub>1</sub>, <i>Q</i><sub>1</sub> và điểm mới là <i>P</i><sub>2</sub>, <i>Q</i><sub>2</sub>, kèm một mũi tên cho sự dịch chuyển.</p>
      <ul>
        <li>Cầu <b>tăng</b> (sang phải): <i>P</i> ↑, <i>Q</i> ↑. Ở đây ${M.SHIFT.by} nghìn cốc: ${usd(E0.P)} → ${usd(SE[0].P)}, ${E0.Q} → ${SE[0].Q}.</li>
        <li>Cầu <b>giảm</b> (sang trái): <i>P</i> ↓, <i>Q</i> ↓: ${usd(SE[1].P)}, ${SE[1].Q}.</li>
        <li>Cung <b>tăng</b> (sang phải): <i>P</i> ↓, <i>Q</i> ↑: ${usd(SE[2].P)}, ${SE[2].Q}.</li>
        <li>Cung <b>giảm</b> (sang trái): <i>P</i> ↑, <i>Q</i> ↓: ${usd(SE[3].P)}, ${SE[3].Q}.</li>
      </ul>
      <p>Dịch chuyển của cầu làm giá và lượng thay đổi <i>cùng</i> chiều; dịch chuyển của cung làm chúng thay đổi <i>ngược</i> chiều.</p>
      <p>Coi chừng cái bẫy: khi cầu tăng, giá tăng, và người bán cung nhiều hơn. Đó là sự dịch chuyển <i>dọc theo</i> đường cung, một sự tăng của lượng cung, chứ không phải sự tăng cung. Đường cung không hề dịch chuyển.</p>
`,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: "Điểm cân bằng dịch chuyển",
  },
  {
    kicker: '1.6', title: "Khi cả hai đường cong dịch chuyển", sub: "một thay đổi chắc chắn, thay đổi còn lại không xác định được",
    body: `
      <p class="lede">Khi cầu và cung cùng dịch chuyển, một trong hai đại lượng giá và lượng có hướng thay đổi chắc chắn; đại lượng còn lại phụ thuộc vào dịch chuyển nào lớn hơn, và là <b>không xác định được</b> nếu không biết độ lớn.</p>
      ${dblTable}
      <p>Hãy xét riêng từng dịch chuyển. Cầu tăng làm <i>P</i> và <i>Q</i> tăng; cung tăng làm <i>P</i> giảm và <i>Q</i> tăng. Cả hai đều đẩy <i>Q</i> lên, nên <i>Q</i> chắc chắn tăng. Chúng kéo <i>P</i> theo hai hướng ngược nhau, nên <i>P</i> có thể đi theo cả hai hướng.</p>
      <p>Hình này chạy mỗi trường hợp hai lần. Một lần với cầu dịch chuyển ${M.DBL.big} và cung ${M.DBL.small}, rồi lần kia thì đảo lại. Trong trường hợp đầu, <i>Q</i> tăng đến ${DE[0][0].Q} cả hai lần, nhưng <i>P</i> đi đến ${usd(DE[0][0].P)} rồi ${usd(DE[0][1].P)}: lên, rồi xuống.</p>
      <p>Trong bài thi, câu trả lời nêu một thay đổi cụ thể cho đại lượng không xác định được là sai. Nếu đề không cho độ lớn, đáp án đúng là nói rằng “không xác định được” hoặc “không thể xác định”.</p>
`,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: "Bốn trường hợp dịch chuyển kép",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? "lượng cầu" : "lượng cung", q.toFixed(0)], ["đường cong dịch chuyển một đoạn", `${f(a.shift, 0)} nghìn cốc`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: "Đường giới hạn khả năng sản xuất: số thuyền nhiều nhất mà hòn đảo có thể đóng ứng với mỗi lượng cá đánh bắt được, khi nguồn lực và công nghệ không đổi và được sử dụng hết. Đường cong lồi ra ngoài, vì mỗi con cá thêm vào tốn nhiều thuyền hơn.", facts: () => M.TABLE.map(p => [p.name, `${p.fish} cá, ${p.boats} thuyền`]) },
  stairs: { text: "Giữa mỗi cặp điểm trong bảng: thêm một đơn vị cá (màu xanh) và số thuyền phải từ bỏ để có nó (màu đỏ). Các bậc màu đỏ dài dần: chi phí cơ hội tăng dần.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: "Tổ hợp mà hòn đảo chọn, di chuyển dọc theo đường cong. Mọi điểm trên đó đều hiệu quả về sản xuất: nhiều cá hơn nghĩa là ít thuyền hơn.", facts: s => [['fish', `${f(px(s), 1)} nghìn tấn`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: "Chi phí cơ hội của mỗi nghìn tấn cá thêm vào, tính bằng số thuyền. Mỗi lần đều cao hơn lần trước: những nguồn lực được chuyển sau cùng là những nguồn lực đánh bắt cá kém nhất.", facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: "Hai cách sử dụng nguồn lực của hòn đảo. Mỗi đơn vị chỉ làm một trong hai việc: muốn làm nhiều việc này hơn, phải lấy nguồn lực từ việc kia.", facts: s => [["trong đánh cá", `${Math.floor(tok(s))} of ${M.TOK.n}`], ["trong đóng thuyền", `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: "Bốn yếu tố sản xuất: đất đai (ô gạch), lao động (hình trụ), vốn (hình lập phương) và tinh thần kinh doanh (hình nón). Yếu tố đang di chuyển có màu đỏ.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: "Những gì nguồn lực tạo ra: cá từ phần nguồn lực dùng để đánh bắt, thuyền từ phần còn lại. Nhiều hơn một loại luôn có nghĩa là ít hơn loại kia.", facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} nghìn tấn`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: "Những gì người dân đảo muốn có. Không cách phân chia nguồn lực nào đạt được mức đó: ước muốn vượt quá nguồn lực. Đó là sự khan hiếm.", facts: () => [["lượng cá cần", `${M.WANT.fish} nghìn tấn (tối đa có thể ${M.MAXF})`], ["lượng thuyền cần", `${M.WANT.boats} (tối đa có thể ${M.MAXB})`]] },
  effcurve: { text: "PPC và các tổ hợp khả thi nằm trên hoặc bên trong đường này (phần tô bóng). Phần bên ngoài không thể đạt được với nguồn lực và công nghệ hiện nay.", facts: () => [["toàn bộ cá", `${M.MAXF} nghìn tấn`], ["toàn bộ thuyền", `${M.MAXB}`]] },
  mover: { text: "Một điểm sản xuất. Bên trong: nguồn lực bị bỏ không hoặc dùng sai. Trên đường: hiệu quả. Bên ngoài: hiện chưa thể đạt được.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: "PPC là đường thẳng: nguồn lực tốt như nhau cho cả hai hàng hóa, nên mỗi đơn vị cá có chi phí cơ hội là cùng một số thuyền.", facts: () => [["chi phí cơ hội của 1 cá", `${M.LIN_OC} boats`], ["của 1 thuyền", `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: "PPC với nguồn lực và công nghệ hiện nay.", facts: () => [["toàn bộ cá", `${M.MAXF}`], ["toàn bộ thuyền", `${M.MAXB}`]] },
  ppc1: { text: "PPC sau khi nguồn lực hoặc công nghệ thay đổi. Dịch ra ngoài: tăng trưởng. Xoay: công nghệ cải tiến cho một hàng hóa. Dịch vào trong: mất nguồn lực.", facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ["toàn bộ cá", f(M.MAXF * g0.kx, 1)], ["toàn bộ thuyền", f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `PPC thẳng của nước A: ${TR.A.wheat} lúa mì hoặc ${TR.A.cloth} vải. Nước A có lợi thế tuyệt đối ở cả hai hàng hóa và lợi thế so sánh về lúa mì.`, facts: () => [["1 lúa mì tốn", `${g(M.OCW.A)} cloth`], ["1 vải tốn", `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `PPC thẳng của nước B: ${TR.B.wheat} lúa mì hoặc ${TR.B.cloth} vải. Lợi thế so sánh của nước B là vải.`, facts: () => [["1 lúa mì tốn", `${g(M.OCW.B)} cloth`], ["1 vải tốn", `${g(M.OCC.B)} wheat`]] },
  consume: { text: "Mức tiêu dùng của mỗi nước. Màu xám: không có thương mại, nằm trên PPC của chính nước đó. Màu đỏ: chuyên môn hóa rồi trao đổi, kết quả nằm ngoài PPC.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} lúa mì, ${t.A[1].toFixed(0)} vải`], ['B', `${t.B[0].toFixed(0)} lúa mì, ${t.B[1].toFixed(0)} vải`]]; } },
  crates: { text: `Giao dịch: A gửi ${TR.sent} lúa mì; B gửi lại ${M.GOT} vải.`, facts: () => [['terms', `${TR.terms} vải cho mỗi lúa mì`], ["A xuất sang", `${TR.sent} wheat`], ["B xuất sang", `${M.GOT} cloth`]] },
  terms: { text: "Khoảng tỉ lệ trao đổi mà cả hai nước chấp nhận: nằm giữa chi phí cơ hội của lúa mì ở hai nước. Chấm đỏ là mức giá hai nước thỏa thuận.", facts: () => [["chi phí lúa mì của A", `${g(M.OCW.A)} cloth`], ["chi phí lúa mì của B", `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `Cầu ban đầu về cà phê: Qd = ${M.MK.d0} − ${M.MK.dp}P.`, facts: () => [["ở mức $2", `${M.qd(2)}`], ["ở mức $4", `${M.qd(4)}`]] },
  demand1: { text: "Cầu hiện tại. Khi một yếu tố quyết định (thị hiếu, thu nhập, giá hàng hóa liên quan, kỳ vọng, số người mua) thay đổi thì đường cầu dịch chuyển; khi giá thay đổi thì không.", facts: alongFacts('demand', true) },
  demandpt: { text: "Giá và lượng cầu: một điểm trên đường cầu.", facts: alongFacts('demand', true) },
  supply0: { text: `Cung ban đầu về cà phê: Qs = ${M.MK.sp}P − ${-M.MK.s0}.`, facts: () => [["ở mức $2", `${M.qs(2)}`], ["ở mức $4", `${M.qs(4)}`]] },
  supply1: { text: "Cung hiện tại. Thay đổi về giá đầu vào, công nghệ, số người bán, thuế hoặc trợ cấp, kỳ vọng hay giá hàng hóa khác làm đường cung dịch chuyển.", facts: alongFacts('supply', false) },
  supplypt: { text: "Giá và lượng cung: một điểm trên đường cung.", facts: alongFacts('supply', false) },
  mkt: { text: "Cung và cầu trên thị trường cà phê.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} nghìn cốc`]] },
  eqpt: { text: "Cân bằng: mức giá duy nhất tại đó lượng cầu bằng lượng cung.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: "Tại mức giá được giữ cố định, chênh lệch giữa lượng cầu và lượng cung: dư thừa nếu cao hơn mức cân bằng, thiếu hụt nếu thấp hơn. Mũi tên là áp lực lên giá.", facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ["Qd", M.qd(P).toFixed(0)], ["Qs", M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: "Mức giá được giữ cố định và điểm giá đó cắt mỗi đường: lượng cầu và lượng cung.", facts: s => [['price', usd(held(s))]] },
  ghosts: { text: "Các đường và điểm cân bằng trước khi dịch chuyển.", facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: "Cầu: màu đỏ khi đang dịch chuyển.", facts: s => [["dịch chuyển một đoạn", `${f(sh(s).a, 0)} nghìn cốc`]] },
  sshift: { text: "Cung: màu đỏ khi đang dịch chuyển.", facts: s => [["dịch chuyển một đoạn", `${f(sh(s).b, 0)} nghìn cốc`]] },
  neweq: { text: "Điểm cân bằng trượt dọc theo đường không dịch chuyển đến chỗ hai đường cắt nhau lúc này.", facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ["P₁, Q₁", `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}: ${M.dblSure[i]} Cầu màu đỏ, cung màu xanh; mỗi dịch chuyển được chạy hai lần, lần đầu cầu dịch chuyển nhiều hơn, lần sau là cung.`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ["cầu kết thúc", `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ["cung kết thúc", `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};
