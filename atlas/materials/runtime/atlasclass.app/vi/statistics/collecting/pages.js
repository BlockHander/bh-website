// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, MY } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
const n = M.POP.n, ph = "<i>p̂</i>";
const lic = g => M.ALL.filter(i => M.gradeOf(i) === g && M.LIC[i]).length;
const FRAME_LIC = M.FRAME.filter(i => M.LIC[i]).length;
const SHOWN = M.TRIPLES.slice(0, M.DIG.show), FIRST = SHOWN.filter(x => x.why === 'use').map(x => x.v);
const groups5 = M.DIGITS.slice(0, 3 * M.DIG.show).match(/.{1,5}/g);
const pad3 = v => String(v).padStart(3, '0');
const [SA, SB, SC] = M.STRIPS;
const R_LO = Math.min(...M.RDIFFS), R_HI = Math.max(...M.RDIFFS);
const CAF_FIRST = M.PAIR_ORDER.first;
const BL_D = M.BLOCK.drinkers, BL_N = M.BLOCK.n - M.BLOCK.drinkers;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Thu thập dữ liệu", sub: "mẫu, thí nghiệm và sai lệch",
    body: `
      <p class="lede">Dữ liệu cho bạn biết điều gì phụ thuộc vào cách chúng được thu thập. Một mẫu tốt cho phép bạn nói thay cho cả tổng thể; một thí nghiệm tốt cho phép bạn nói về quan hệ nhân quả.</p>
      <p>Hình là một trường có ${M.N} học sinh, mỗi em một quả bóng. Những quả bóng tối màu là học sinh có bằng lái xe: ${M.COUNT} em, chiếm tỉ lệ ${M.P}. Người làm khảo sát sẽ không biết con số này. Họ sẽ hỏi một mẫu.</p>
      <p>Máy tính chọn ngẫu nhiên ${n} học sinh (màu đỏ), và tỉ lệ có bằng lái của các em, ${ph}, rơi xuống biểu đồ chấm. Mỗi mẫu cho một kết quả khác nhau, nhưng các kết quả tụ lại quanh giá trị thật.</p>
      <p>Chương này nói về việc có được dữ liệu đáng tin: cách chọn đối tượng đo, những cách một mẫu bị sai lệch, cách thiết kế một thí nghiệm, và mỗi loại nghiên cứu cho phép rút ra kết luận nào.</p>`,
    cam: { target: [ST.pop, 0.6, 0], az: 0, el: 4, dist: 40 }, lit: 'sample', look: {}, scene: 'pop',
    fig: "Lấy mẫu trong một trường học",
  },
  {
    kicker: '3.1', title: "Giới thiệu về thống kê", sub: "dữ liệu chúng ta thu thập có nói lên sự thật không?",
    body: `
      <p class="lede">Dữ liệu có biến thiên. Hai mẫu ngẫu nhiên từ cùng một tổng thể cho kết quả khác nhau, và thống kê là môn nghiên cứu sự biến thiên đó.</p>
      <p>${M.KPOP} mẫu, mỗi mẫu gồm ${n}, cho các giá trị của ${ph} từ ${f2(M.PH_LO)} đến ${f2(M.PH_HI)}. Không mẫu nào làm sai: đây là <b>biến thiên mẫu</b>, sự thay đổi do ngẫu nhiên của các mẫu ngẫu nhiên. Các giá trị tập trung quanh ${f3(M.PH_MEAN)}, gần với giá trị thật ${M.P}, và độ lệch chuẩn của chúng là ${f3(M.PH_SD)}.</p>
      <p>Vì vậy kết quả của một mẫu chỉ là một ước lượng, không phải sự thật. Trước khi tin một con số, hãy hỏi nó được tạo ra như thế nào:</p>
      <table class="data">
        <tr><th>câu hỏi</th><th>vì sao quan trọng</th></tr>
        <tr><td>Ai được đo, và họ được chọn như thế nào?</td><td>Chỉ có mẫu ngẫu nhiên mới đại diện cho tổng thể.</td></tr>
        <tr><td>Có áp dụng phương pháp xử lí nào không, và ai quyết định ai nhận nó?</td><td>Chỉ có phân công ngẫu nhiên mới cho thấy quan hệ nhân quả.</td></tr>
        <tr><td>Đo cái gì, và câu hỏi được đặt ra như thế nào?</td><td>Câu hỏi gợi ý hoặc phép đo kém sẽ gây hiểu lầm, dù mẫu được chọn thế nào.</td></tr>
        <tr><td>Chỉ riêng ngẫu nhiên có thể giải thích kết quả không?</td><td>Luôn có một ít biến thiên; một quy luật phải lớn hơn mức do ngẫu nhiên tạo ra.</td></tr>
      </table>
      <p>Hai câu đầu là nội dung của chương này. Câu cuối là phần còn lại của khóa học: một kết quả có lớn hơn mức biến thiên ngẫu nhiên có thể tạo ra hay không.</p>`,
    cam: { target: [ST.pop, -2.7, 0], az: 0, el: 3, dist: 31 }, lit: 'dotplot', look: {}, scene: 'pop',
    fig: "Mỗi mẫu một kết quả khác nhau",
  },
  {
    kicker: '3.2', title: "Giới thiệu về lập kế hoạch nghiên cứu", sub: "tổng thể, mẫu và điều tra toàn bộ",
    body: `
      <p class="lede"><b>Tổng thể</b> là toàn bộ nhóm bạn muốn tìm hiểu. <b>Mẫu</b> là phần của nó mà bạn thực sự đo.</p>
      <p>Hãy nêu tổng thể thật chính xác: “tất cả ${M.N} học sinh của trường này”, chứ không phải “thanh thiếu niên”. Kết luận chỉ áp dụng cho tổng thể đã được lấy mẫu.</p>
      <p><b>Điều tra toàn bộ</b> đo mọi thành viên của tổng thể. Với một trường thì làm được; với cả một quốc gia thì chậm và tốn kém, và với một số câu hỏi thì không thể (thử mọi bóng đèn cho đến khi hỏng thì chẳng còn cái nào để bán). Một mẫu được chọn tốt rẻ hơn, nhanh hơn, và thường là đủ tốt.</p>
      <p><b>Tham số</b> là một số mô tả tổng thể; <b>thống kê mẫu</b> mô tả một mẫu, và được dùng để ước lượng tham số:</p>
      <div class="eq">${tex(String.raw`p = \frac{${M.COUNT}}{${M.N}} = ${M.P} \qquad \hat{p} = \frac{${Math.round(M.PHATS[0] * n)}}{${n}} = ${f2(M.PHATS[0])}\ \text{(sample 1)}`)}</div>
      <p>Tham số thường không biết và cố định; thống kê mẫu thì biết được và thay đổi từ mẫu này sang mẫu khác. Tỉ lệ là <i>p</i> và ${ph}; trung bình là μ và <i>x̄</i>.</p>
      <p><b>Suy rộng.</b> Một kết quả chỉ có thể mở rộng từ mẫu ra tổng thể nếu mẫu được chọn ngẫu nhiên từ tổng thể đó. Dữ liệu lấy từ những người tiện tay chỉ mô tả chính những người đó.</p>`,
    cam: { target: [ST.pop - 0.5, 4.9, 0], az: 0, el: 3, dist: 37 }, lit: 'population', look: {}, scene: 'pop',
    fig: "Quần thể",
  },
  {
    kicker: '3.2', title: "Nghiên cứu quan sát và thí nghiệm", sub: "quan sát, hoặc tác động",
    body: `      <p class="lede"><b>Nghiên cứu quan sát</b> ghi lại những gì đối tượng vốn đã làm, không thay đổi điều gì. <b>Thí nghiệm</b> chủ động áp dụng một <b>phương pháp xử lí</b> và đo đáp ứng.</p>
      <p>Uống cà phê trước khi kiểm tra có giúp ích không? Cùng ${M.OBS.n} học sinh được chia nhóm hai lần. Các quả bóng sẫm màu là học sinh ngủ từ 8 giờ trở lên.</p>
      <p><b>Trên: quan sát.</b> Học sinh tự chọn. Học sinh mệt thường tìm đến cà phê, nên nhóm uống cà phê có ${M.OBS_COUNTS.obs[0]} trên 12 người ngủ đủ, còn nhóm kia có ${M.OBS_COUNTS.obs[1]} trên 12. Nếu hai nhóm có điểm khác nhau, đó là do cà phê hay do giấc ngủ? Chúng ta không thể biết.</p>
      <p>Giấc ngủ là một <b>biến gây nhiễu</b>: nó có liên hệ với biến giải thích (cà phê) và ảnh hưởng đến đáp ứng (điểm số), nên không thể tách riêng hai tác động.</p>
      <p><b>Dưới: thí nghiệm.</b> Một lần xáo trộn ngẫu nhiên quyết định việc phân nhóm, giấc ngủ không có vai trò gì: ${M.OBS_COUNTS.exp[0]} và ${M.OBS_COUNTS.exp[1]} người ngủ đủ. Phân nhóm ngẫu nhiên có xu hướng cân bằng mọi biến khác giữa các nhóm, cả những biến bạn biết lẫn những biến bạn không biết.</p>
      <p>Vì vậy nghiên cứu quan sát có thể cho thấy một <b>mối liên hệ</b>, nhưng không bao giờ cho thấy quan hệ nhân quả. Nghiên cứu <b>hồi cứu</b> xem lại các hồ sơ trong quá khứ; nghiên cứu <b>tiền cứu</b> theo dõi các đối tượng về phía trước và ghi chép trong quá trình đó. Khảo sát mẫu cũng là nghiên cứu quan sát.</p>
      <p>Quy tắc cho cả chương: muốn khái quát cho tổng thể cần <b>chọn mẫu ngẫu nhiên</b>; muốn kết luận quan hệ nhân quả cần <b>phân nhóm ngẫu nhiên</b>.</p>`,
    cam: { target: [ST.obs, 0.0, 0], az: 0, el: 3, dist: 41 }, lit: 'obsStudy', look: {}, scene: 'obs',
    fig: "Được chọn, hoặc được phân ngẫu nhiên",
  },
  {
    kicker: '3.3', title: "Lấy mẫu ngẫu nhiên và thu thập dữ liệu", sub: "mẫu ngẫu nhiên đơn giản",
    body: `
      <p class="lede">Một <b>mẫu ngẫu nhiên đơn</b> (SRS) có kích thước <i>n</i> được chọn sao cho mọi tập hợp gồm <i>n</i> cá thể của tổng thể đều có cùng khả năng trở thành mẫu.</p>
      <p><b>Với bảng chữ số ngẫu nhiên:</b></p>
      <p>1. <b>Đánh số</b> mỗi học sinh bằng một số có ba chữ số khác nhau, từ 001 đến ${M.N}.<br>2. <b>Đọc</b> các chữ số theo từng nhóm ba.<br>3. <b>Bỏ qua</b> 000, các số lớn hơn ${M.N} và các số lặp lại, cho đến khi chọn đủ ${n} học sinh.</p>
      <table class="data"><tr>${groups5.map(g => `<td>${g}</td>`).join('')}</tr></table>
      <table class="data">
        <tr><th>chữ số</th>${SHOWN.map(x => `<td>${x.t}</td>`).join('')}</tr>
        <tr><th></th>${SHOWN.map(x => `<td>${x.why === 'use' ? '✓' : x.why === 'repeat' ? 'rep.' : '–'}</td>`).join('')}</tr>
      </table>
      <p>${FIRST.length} học sinh đầu tiên được chọn là ${FIRST.map(pad3).join(', ')}. Đọc tiếp dọc theo bảng, ${M.TRIPLES.length} nhóm ba chữ số cho đủ ${n} học sinh. Trong mẫu này có ${Math.round(M.SRS_PHAT * n)} trong ${n} học sinh có bằng lái: ${ph} = ${f2(M.SRS_PHAT)}.</p>
      <p><b>Với bộ tạo số ngẫu nhiên:</b> tạo các số nguyên từ 1 đến ${M.N}, bỏ qua các số lặp lại, cho đến khi có ${n} số. Hoặc viết mỗi tên lên một mảnh giấy giống hệt nhau, trộn đều trong một chiếc mũ rồi rút ${n}.</p>
      <p>Mẫu gồm người được lấy <b>không hoàn lại</b>: một học sinh đã được chọn thì không thể được chọn lần nữa. Lấy <b>có hoàn lại</b> là trả từng cá thể về, nên một cá thể có thể được chọn hai lần.</p>
      <p>Trong một SRS, xác suất mỗi học sinh được chọn là <i>n</i>/<i>N</i> = ${n}/${M.N} = ${n / M.N}. Tuy nhiên, các cá thể có cơ hội bằng nhau thì chưa đủ: các phương pháp ở trang sau cho mỗi học sinh cùng một ${n / M.N}, nhưng không phải tập hợp ${n} học sinh nào cũng có thể xảy ra.</p>`,
    cam: { target: [ST.methods - 0.6, MY.srs + 0.7, 0], az: 0, el: 3, dist: 36 }, lit: 'srs', look: {}, scene: 'srs',
    fig: "Một mẫu ngẫu nhiên đơn giản",
  },
  {
    kicker: '3.3', title: "Mẫu phân tầng, mẫu cụm và mẫu hệ thống", sub: "ngẫu nhiên, từng bước",
    body: `
      <p class="lede">Các phương pháp ngẫu nhiên khác dùng yếu tố ngẫu nhiên theo từng giai đoạn. Mỗi phương pháp có thể rẻ hơn SRS, hoặc chính xác hơn.</p>
      <p><b>Mẫu ngẫu nhiên phân tầng.</b> Chia tổng thể thành các nhóm gồm những cá thể giống nhau, gọi là các <b>tầng</b>; lấy một SRS từ mỗi tầng rồi gộp lại. Ở đây các tầng là các khối lớp, mỗi khối lấy ${M.STRAT_N} học sinh.</p>
      <table class="data">
        <tr><th>khối</th>${M.POP.grades.map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>có bằng lái</th>${M.POP.grades.map((_, g) => `<td>${lic(g)} trong ${M.PER}</td>`).join('')}</tr>
      </table>
      <p>Các tầng nên giống nhau bên trong và khác nhau giữa các tầng, như các khối lớp ở đây. Khi đó mỗi khối có phần của mình trong mẫu, và ước lượng ít thay đổi giữa các mẫu hơn so với một SRS cùng cỡ. Mẫu này cho ${ph} = ${f2(M.STRAT_PHAT)}.</p>
      <p><b>Mẫu cụm.</b> Chia tổng thể thành các nhóm, thường theo vị trí (phòng, đường phố, thùng): các <b>cụm</b>. Chọn ngẫu nhiên một số cụm và lấy tất cả mọi người trong đó. Ở đây chọn ${M.CLUSTER.take} trong ${M.POP.cols} nhóm cố vấn, lấy cả ${M.CL_IDX.length} học sinh trong đó: ${ph} = ${f3(M.CL_PHAT)}. Mẫu cụm hiệu quả nhất khi mỗi cụm đa dạng, như một bản thu nhỏ của tổng thể; lợi thế của chúng là chi phí, chỉ cần một lần đến mỗi cụm.</p>
      <p>Đừng nhầm lẫn: mẫu phân tầng lấy <b>một số cá thể từ mọi</b> tầng; mẫu cụm lấy <b>tất cả cá thể từ một số</b> cụm.</p>
      <p><b>Mẫu ngẫu nhiên hệ thống.</b> Lấy cá thể thứ <i>k</i> trong danh sách, bắt đầu từ một vị trí ngẫu nhiên trong <i>k</i> cá thể đầu. Ở đây <i>k</i> = ${M.N}/${n} = ${M.SYS.k}, và vị trí bắt đầu là ${M.SYS.start}: các học sinh ${M.SYS_LABELS.slice(0, 3).join(', ')}, …, ${M.SYS_LABELS.at(-1)}, cho ${ph} = ${f2(M.SYS_PHAT)}. Cách này nhanh, và không sao trừ khi danh sách lặp lại một quy luật cứ sau <i>k</i> vị trí.</p>`,
    cam: { target: [ST.methods, -3.3, 0], az: 0, el: 3, dist: 55 }, lit: 'strat', look: {}, scene: 'strat',
    fig: "Phân tầng, chùm, cứ mỗi người thứ 10",
  },
  {
    kicker: '3.4', title: "Những vấn đề có thể gặp khi lấy mẫu", sub: "các loại sai lệch",
    body: `
      <p class="lede">Một phương pháp chọn mẫu bị <b>chệch</b> nếu nó thiên vị một số kết quả một cách có hệ thống: qua nhiều mẫu, thống kê của nó luôn lệch khỏi tham số theo cùng một hướng.</p>
      <p>Cổng thông tin của trường chỉ liệt kê khối 10 đến 12; khối 9 chưa có trong đó. Danh sách thực sự dùng để lấy mẫu gọi là <b>khung lấy mẫu</b>, và việc bỏ một phần của tổng thể ra khỏi khung là <b>thiếu bao phủ</b>. Trong danh sách này có ${FRAME_LIC} trong ${M.FRAME.length} học sinh có bằng lái, tức ${f3(M.P_FRAME)}, so với ${M.P} của cả trường, nên các mẫu lấy từ đó sẽ ước lượng cao hơn tỉ lệ thực.</p>
      <table class="data">
        <tr><th>chệch</th><th>xảy ra như thế nào</th></tr>
        <tr><td>thiếu bao phủ</td><td>một phần của tổng thể ít có khả năng (hoặc không thể) được chọn</td></tr>
        <tr><td>tự nguyện trả lời</td><td>mọi người tự chọn tham gia (khảo sát trực tuyến, gọi điện vào); những người có ý kiến mạnh, thường là tiêu cực, trả lời nhiều nhất</td></tr>
        <tr><td>thuận tiện</td><td>chọn những người dễ tiếp cận nhất: phiếu khảo sát phát ở bãi đỗ xe của học sinh chủ yếu gặp người lái xe</td></tr>
        <tr><td>không phản hồi</td><td>những người được chọn không liên lạc được hoặc không chịu trả lời, và họ khác với những người trả lời</td></tr>
        <tr><td>chệch do trả lời</td><td>câu trả lời không đúng sự thật: nói dối về hành vi khó nói, muốn làm hài lòng người phỏng vấn, nhớ nhầm</td></tr>
        <tr><td>cách diễn đạt câu hỏi</td><td>câu hỏi gợi ý hoặc khó hiểu định hướng câu trả lời: “Bạn có đồng ý rằng…”</td></tr>
      </table>
      <p>Không phản hồi là vấn đề của những người được chọn nhưng không trả lời; tự nguyện trả lời là vấn đề của những người hoàn toàn không được chọn mà vẫn trả lời.</p>
      <p>Trong bài thi, hãy nêu tên loại chệch, giải thích nó xuất hiện như thế nào trong ngữ cảnh này, và cho biết nó đẩy ước lượng theo hướng nào và vì sao.</p>`,
    cam: { target: [ST.bias - 0.6, 7.0, 0], az: 0, el: 3, dist: 36 }, lit: 'frame', look: {}, scene: 'bias',
    fig: "Một khung mẫu bỏ sót một số người",
  },
  {
    kicker: '3.4', title: "Độ chệch và độ biến thiên", sub: "lệch mục tiêu và phân tán",
    body: `
      <p class="lede">Độ chệch và độ biến thiên là hai lỗi khác nhau. Độ chệch là lỗi của phương pháp; độ biến thiên khi lấy mẫu có ở mọi mẫu ngẫu nhiên.</p>
      <p>Bốn mươi mẫu cho mỗi phương pháp, tham số <i>p</i> = ${M.P} màu xanh dương:</p>
      <table class="data">
        <tr><th>phương pháp</th><th>trung bình của ${ph}</th><th>độ lệch chuẩn của ${ph}</th></tr>
        ${M.STRIPS.map(S => `<tr><td>${S.name}</td><td>${f3(S.m)}</td><td>${f3(S.s)}</td></tr>`).join('')}
      </table>
      <p><b>Trên cùng:</b> tập trung quanh <i>p</i>: không chệch, nhưng các kết quả phân tán. <b>Giữa</b> (màu đỏ): lấy từ danh sách cổng thông tin, chúng tập trung gần ${f2(SB.m)}. Mọi mẫu đều lệch cùng một hướng; đó là độ chệch. <b>Dưới cùng:</b> các mẫu cỡ ${SC.n}, tập trung quanh <i>p</i> với độ phân tán nhỏ hơn một nửa so với các mẫu cỡ ${SA.n}.</p>
      <p>Mẫu ngẫu nhiên lớn hơn làm giảm độ biến thiên. Nó không giúp gì cho độ chệch: ${SC.n} học sinh từ danh sách cổng thông tin vẫn tập trung gần ${f3(M.P_FRAME)} như vậy, chỉ là chặt hơn. Cách khắc phục độ chệch là một phương pháp tốt hơn; cách khắc phục độ biến thiên là một mẫu lớn hơn.</p>
      <p>Một lỗi thường gặp: “mẫu quá nhỏ nên bị chệch”. Một mẫu ngẫu nhiên nhỏ thì biến thiên nhiều, chứ không chệch.</p>`,
    cam: { target: [ST.bias, -6.6, 0], az: 0, el: 3, dist: 41 }, lit: 'stripB', look: {}, scene: 'bias',
    fig: "Chệch, biến thiên, cả hai, không có",
  },
  {
    kicker: '3.5', title: "Giới thiệu về thiết kế thí nghiệm", sub: "đơn vị thí nghiệm, phép xử lí, nhân tố và biến đáp ứng",
    body: `
      <p class="lede">Một thí nghiệm chủ động tác động lên các đối tượng của nó và đo cách chúng phản ứng.</p>
      <p>Caffeine có làm phản xạ nhanh hơn không? ${M.EXP.n} tình nguyện viên mỗi người uống một viên thuốc, chờ, rồi nhấn một phím khi đèn nháy.</p>
      <table class="data">
        <tr><th>thuật ngữ</th><th>ý nghĩa</th><th>ở đây</th></tr>
        <tr><td><b>đơn vị thí nghiệm</b></td><td>đối tượng được áp dụng các xử lí; nếu là người thì gọi là <b>đối tượng thí nghiệm</b></td><td>${M.EXP.n} tình nguyện viên</td></tr>
        <tr><td><b>nhân tố</b> (biến giải thích)</td><td>điều người làm thí nghiệm thay đổi</td><td>caffeine</td></tr>
        <tr><td><b>mức</b></td><td>các giá trị được đặt cho một nhân tố</td><td>viên caffeine, giả dược</td></tr>
        <tr><td><b>xử lí</b></td><td>điều kiện mà một đơn vị nhận được: một mức của mỗi nhân tố</td><td>2 xử lí</td></tr>
        <tr><td><b>biến phản hồi</b></td><td>đại lượng được đo trên mỗi đơn vị</td><td>thời gian phản xạ (ms)</td></tr>
      </table>
      <p>Với hai nhân tố, các xử lí là những tổ hợp của các mức: caffeine (có, không) và giấc ngủ (4 h, 8 h) cho 2 × 2 = 4 xử lí.</p>
      <p>Các tình nguyện viên được xáo trộn vào hai nhóm, mỗi nhóm ${M.EXP.n / 2}: một <b>thiết kế hoàn toàn ngẫu nhiên</b>. <b>Nhóm đối chứng</b> uống giả dược; nhóm này cho thấy điều xảy ra khi không có xử lí. Thời gian phản xạ trung bình: caffeine ${f1(M.MCAF)} ms, giả dược ${f1(M.MPLA)} ms.</p>
      <p>Các tình nguyện viên không phải là mẫu ngẫu nhiên của bất kì nhóm người nào: thí nghiệm hầu như luôn dùng những ai đồng ý tham gia. Điều đó giới hạn phạm vi áp dụng của kết quả (3.7).</p>`,
    cam: { target: [ST.exp, 1.8, 0], az: 0, el: 3, dist: 37 }, lit: 'units', look: {}, scene: 'exp',
    fig: "Thí nghiệm về caffeine",
  },
  {
    kicker: '3.5', title: "Các nguyên tắc thiết kế thí nghiệm", sub: "so sánh, phân chia ngẫu nhiên, đối chứng, lặp lại",
    body: `
      <p class="lede">Một thí nghiệm được thiết kế tốt dựa trên bốn nguyên tắc.</p>
      <p><b>1. So sánh.</b> Có ít nhất hai phương pháp xử lí, hoặc một phương pháp xử lí và một nhóm đối chứng. Thời gian phản ứng sau khi dùng caffeine sẽ không có ý nghĩa nếu thiếu thời gian phản ứng khi không dùng.</p>
      <p><b>2. Phân phối ngẫu nhiên.</b> Các đơn vị thí nghiệm được gán vào các phương pháp xử lí một cách ngẫu nhiên. Cách này cân bằng giữa các nhóm những biến khác ảnh hưởng đến biến phản hồi (giấc ngủ, tuổi, sự luyện tập), nên phần chênh lệch còn lại là do phương pháp xử lí hoặc do ngẫu nhiên, không phải do <b>nhiễu</b>.</p>
      <p><b>3. Kiểm soát.</b> Giữ mọi yếu tố khác giống nhau cho mọi đơn vị: cùng thời điểm trong ngày, cùng màn hình, cùng hướng dẫn. Điều đó loại bỏ các nguồn biến thiên và nhiễu.</p>
      <p><b>4. Lặp lại.</b> Có đủ số đơn vị trong mỗi nhóm để những khác biệt do ngẫu nhiên giữa các nhóm có xu hướng triệt tiêu nhau. Chỉ một tình nguyện viên mỗi nhóm thì có thể cho ra bất kì kết quả nào.</p>
      <p><b>Giả dược và làm mù.</b> Con người có phản ứng chỉ vì được điều trị: đó là <b>hiệu ứng giả dược</b>. <b>Giả dược</b> là phương pháp xử lí giả trông giống hệt thật, để cả hai nhóm có cùng kì vọng. Trong thí nghiệm <b>mù đơn</b>, đối tượng (hoặc người đo kết quả) không biết ai nhận phương pháp nào; trong thí nghiệm <b>mù đôi</b>, cả hai bên đều không biết.</p>
      <p><b>Mô tả việc phân phối ngẫu nhiên</b> (nhiệm vụ thường gặp trong bài thi): đánh số các tình nguyện viên từ 1 đến ${M.EXP.n}, viết các số lên những mẩu giấy giống hệt nhau, trộn trong một chiếc mũ và rút ${M.EXP.n / 2} mẩu; những người đó nhận caffeine, những người còn lại nhận giả dược. Hãy nói rõ cách làm, dùng gì và ai nhận phương pháp nào.</p>`,
    cam: { target: [ST.exp, 2.0, 0], az: 0, el: 3, dist: 36 }, lit: 'groups', look: {}, scene: 'exp',
    fig: "Được phân nhóm bằng cách xáo trộn",
  },
  {
    kicker: '3.6', title: "Chọn thiết kế thí nghiệm", sub: "thiết kế hoàn toàn ngẫu nhiên và thiết kế khối ngẫu nhiên",
    body: `
      <p class="lede"><b>Thiết kế hoàn toàn ngẫu nhiên</b> gán tất cả các đơn vị vào các phương pháp xử lí một cách ngẫu nhiên. <b>Thiết kế khối ngẫu nhiên</b> trước hết xếp các đơn vị giống nhau vào các <b>khối</b>, rồi gán ngẫu nhiên trong từng khối.</p>
      <p>Những người thường xuyên uống cà phê có thể hầu như không phản ứng với thêm một liều. Nếu tình cờ phần lớn họ rơi vào nhóm caffeine, tác dụng sẽ có vẻ nhỏ hơn. Vì vậy ta chia khối theo thói quen uống cà phê:</p>
      <table class="data">
        <tr><th>khối</th><th>đơn vị</th><th>caffeine</th><th>giả dược</th></tr>
        <tr><td>người uống cà phê</td><td>${BL_D}</td><td>${BL_D / 2}</td><td>${BL_D / 2}</td></tr>
        <tr><td>người không uống</td><td>${BL_N}</td><td>${BL_N / 2}</td><td>${BL_N / 2}</td></tr>
      </table>
      <p>Mỗi khối là một thí nghiệm hoàn toàn ngẫu nhiên nhỏ, và các phương pháp xử lí được so sánh trong từng khối. Biến thiên do thói quen uống cà phê được loại khỏi phép so sánh, nên hiệu quả của phương pháp xử lí được ước lượng chính xác hơn.</p>
      <p>Hãy chia khối theo biến mà bạn cho là ảnh hưởng đến biến phản hồi. Chia khối trong thí nghiệm giống như phân tầng trong chọn mẫu: trước hết nhóm các đơn vị giống nhau, rồi dùng ngẫu nhiên bên trong mỗi nhóm. Các khối được lập trước khi phân phối ngẫu nhiên, và khối không phải là phương pháp xử lí.</p>
      <p>“Kiểm soát điều có thể kiểm soát, chia khối điều không thể kiểm soát, ngẫu nhiên hóa phần còn lại.”</p>`,
    cam: { target: [ST.block, 1.5, 0], az: 0, el: 3, dist: 35 }, lit: 'blocks', look: {}, scene: 'block',
    fig: "Chia khối, rồi ngẫu nhiên hóa",
  },
  {
    kicker: '3.6', title: "Thiết kế cặp ghép", sub: "các khối gồm hai",
    body: `
      <p class="lede"><b>Thiết kế cặp ghép</b> so sánh hai phương pháp xử lí trên các cặp đơn vị rất giống nhau, hoặc trên một đơn vị nhận cả hai phương pháp.</p>
      <p>Ở đây mỗi người trong ${M.PAIRS.n} tình nguyện viên được kiểm tra hai lần, mỗi lần sau một viên thuốc, vào những ngày khác nhau. Việc tung đồng xu quyết định thứ tự: ${CAF_FIRST} người uống caffeine trước, ${M.PAIRS.n - CAF_FIRST} người uống giả dược trước. Con người nhanh hơn nhờ luyện tập, nên thứ tự cố định sẽ làm lẫn tác dụng của caffeine với tác dụng của luyện tập; ngẫu nhiên hóa thứ tự giúp cân bằng điều này.</p>
      <table class="data">
        <tr><th>tình nguyện viên</th>${M.PAIR_DATA.map((_, j) => `<td>${j + 1}</td>`).join('')}</tr>
        <tr><th>caffeine</th>${M.PAIR_DATA.map(p => `<td>${p.caf}</td>`).join('')}</tr>
        <tr><th>giả dược</th>${M.PAIR_DATA.map(p => `<td>${p.pla}</td>`).join('')}</tr>
        <tr><th>hiệu</th>${M.PAIR_DATA.map(p => `<td>${p.d}</td>`).join('')}</tr>
      </table>
      <p>Phép phân tích dùng các <b>hiệu</b>, giả dược trừ caffeine, mỗi tình nguyện viên một giá trị: trung bình ${f1(M.PD_MEAN)} ms, độ lệch chuẩn ${f1(M.PD_SD)} ms. Mỗi tình nguyện viên tự làm đối chứng cho chính mình, nên những khác biệt lớn về thời gian phản ứng giữa người với người được loại bỏ.</p>
      <p>Cặp cũng có thể là hai đơn vị được ghép sát nhau: cặp sinh đôi, hai nửa của một thửa ruộng, hai học sinh cùng điểm. Khi đó việc tung đồng xu quyết định đơn vị nào trong cặp nhận phương pháp nào.</p>`,
    cam: { target: [ST.pairs, 2.2, 0], az: 0, el: 3, dist: 33 }, lit: 'subjects', look: {}, scene: 'pairs',
    fig: "Mỗi tình nguyện viên tham gia hai lần",
  },
  {
    kicker: '3.7', title: "Suy luận và thí nghiệm", sub: "sự khác biệt có ý nghĩa thống kê không?",
    body: `
      <p class="lede">Sự khác biệt giữa các nhóm xử lí là <b>có ý nghĩa thống kê</b> khi nó quá lớn để có thể giải thích hợp lí chỉ bằng yếu tố ngẫu nhiên của việc phân phối ngẫu nhiên.</p>
      <p>Trong thí nghiệm caffeine (3.5):</p>
      <div class="eq">${tex(String.raw`\bar{x}_{\text{placebo}} - \bar{x}_{\text{caffeine}} = ${f1(M.MPLA)} - ${f1(M.MCAF)} = ${f1(M.DIFF)}\ \text{ms}`)}</div>
      <p>Ngay cả khi caffeine không có tác dụng, hai nhóm ${M.EXP.n / 2} người vẫn khác nhau đôi chút, tùy ai tình cờ rơi vào nhóm nào. Khác bao nhiêu? Giả sử mỗi tình nguyện viên sẽ có cùng thời gian phản ứng với cả hai loại viên. Chia lại ${M.EXP.n} giá trị thời gian một cách ngẫu nhiên thành hai nhóm ${M.EXP.n / 2}, rồi tính hiệu của hai trung bình. Làm như vậy ${M.RAND.R} lần.</p>
      <p>Chỉ riêng ngẫu nhiên đã cho các hiệu từ ${f1(R_LO)} đến ${f1(R_HI)} ms, tập trung quanh 0; có ${M.AS_BIG === 0 ? 'none' : M.AS_BIG} trong ${M.RAND.R} lần lớn bằng ${f1(M.DIFF)} ms. Vì vậy một sự khác biệt lớn như thế rất khó xảy ra chỉ do ngẫu nhiên: nó có ý nghĩa thống kê, và cho bằng chứng thuyết phục rằng caffeine rút ngắn thời gian phản ứng ở những tình nguyện viên như thế này.</p>
      <p>Có ý nghĩa nghĩa là “không thể do ngẫu nhiên một cách hợp lí”, không phải “lớn” hay “quan trọng”. Và một sự khác biệt không có ý nghĩa không chứng tỏ phương pháp xử lí không có tác dụng; có thể nghiên cứu quá nhỏ để nhận ra.</p>`,
    cam: { target: [ST.rand, 0.4, 0], az: 0, el: 3, dist: 34 }, lit: 'randDist', look: {}, scene: 'rand',
    fig: "Điều mà riêng yếu tố ngẫu nhiên tạo ra",
  },
  {
    kicker: '3.7', title: "Phạm vi suy luận", sub: "thiết kế của một nghiên cứu cho phép bạn kết luận điều gì",
    body: `
      <p class="lede">Chọn mẫu ngẫu nhiên cho phép bạn khái quát hóa cho tổng thể mà mẫu được lấy ra. Phân phối ngẫu nhiên cho phép bạn kết luận về quan hệ nhân quả. Mỗi cách làm một việc riêng.</p>
      <table class="data">
        <tr><th></th><th>có phân phối ngẫu nhiên</th><th>không phân phối ngẫu nhiên</th></tr>
        <tr><th>chọn mẫu ngẫu nhiên</th><td>nhân quả, cho tổng thể</td><td>chỉ có mối liên hệ, cho tổng thể</td></tr>
        <tr><th>không chọn mẫu ngẫu nhiên</th><td>nhân quả, cho các đơn vị giống những đơn vị được nghiên cứu</td><td>chỉ có mối liên hệ, cho những đơn vị được nghiên cứu</td></tr>
      </table>
      <p><b>Thí nghiệm caffeine</b> (đang hiển thị): các tình nguyện viên, được phân phối ngẫu nhiên. Caffeine gây ra phản ứng nhanh hơn, nhưng chỉ với những người giống các tình nguyện viên này.</p>
      <p><b>Khảo sát về bằng lái xe</b>: một mẫu ngẫu nhiên đơn (SRS) của trường, không có phương pháp xử lí nào. Tỉ lệ trong mẫu ước lượng tỉ lệ của trường; không nói gì về nhân quả.</p>
      <p><b>Nghiên cứu cà phê cho học sinh tự chọn</b> (3.2): không có cả hai. Nó chỉ cho thấy mối liên hệ ở những học sinh đó, mà giấc ngủ có thể giải thích.</p>
      <p>Những sai lầm thường gặp: cho rằng một thí nghiệm ngẫu nhiên trên các tình nguyện viên áp dụng cho mọi người; cho rằng một khảo sát ngẫu nhiên lớn chứng minh nhân quả. Mẫu lớn không thay thế được phân phối ngẫu nhiên, và phân phối ngẫu nhiên không thay thế được chọn mẫu ngẫu nhiên.</p>`,
    cam: { target: [ST.scope + 0.2, 0.2, 0], az: 0, el: 3, dist: 40 }, lit: 'scopeAsg', look: {}, scene: 'scope',
    fig: "Chọn mẫu và phân nhóm",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const popNow = s => { const st = M.popAt(M.clk(s, 'pop')); return Math.min(st.k, M.KPOP - 1); };
const shown = (key, s) => M.shownOf(key, M.clk(s, key));
const scopeText = {
  scopeBoth: "Một mẫu ngẫu nhiên, được phân phối ngẫu nhiên vào các phương pháp xử lí: thiết kế mạnh nhất. Sự khác biệt có ý nghĩa cho thấy quan hệ nhân quả, và kết luận mở rộng cho tổng thể được lấy mẫu.",
  scopeSel: "Một mẫu ngẫu nhiên, không áp đặt phương pháp xử lí nào (một khảo sát). Kết quả khái quát hóa được cho tổng thể, nhưng chỉ cho thấy một mối liên hệ.",
  scopeAsg: "Các tình nguyện viên, được phân phối ngẫu nhiên: hầu hết các thí nghiệm. Sự khác biệt có ý nghĩa cho thấy quan hệ nhân quả, nhưng chỉ với những đơn vị giống như trong nghiên cứu.",
  scopeNone: "Các tình nguyện viên, các nhóm có sẵn: không có yếu tố ngẫu nhiên nào. Dữ liệu chỉ mô tả những đối tượng này, và chỉ cho thấy mối liên hệ.",
};
export const PLATES = {
  population: { text: `Mọi học sinh của trường, mỗi người một quả bóng: tổng thể. Bóng sẫm màu là học sinh có bằng lái xe. Tham số p là tỉ lệ của họ: ${M.COUNT}/${M.N}.`,
    facts: () => [['students', `${M.N}`], ["có bằng lái", `${M.COUNT}`], ['p', `${M.P}`]] },
  sample: { text: `${n} học sinh trong mẫu này, người có bằng lái xếp trước. Mọi tập hợp ${n} học sinh đều có cùng khả năng được chọn.`,
    facts: s => { const k = popNow(s); return [['sample', `${k + 1}`], ["có bằng lái", `${Math.round(M.PHATS[k] * n)} of ${n}`], ['p̂', f2(M.PHATS[k])]]; } },
  dotplot: { text: "Mỗi chấm là p̂ của một mẫu. Chúng phân tán quanh p do ngẫu nhiên: biến thiên lấy mẫu.", facts: () => [['samples', `${M.KPOP}`], ["trung bình của p̂", f3(M.PH_MEAN)], ["độ lệch chuẩn của p̂", f3(M.PH_SD)]] },
  param: { text: "Tham số: tỉ lệ học sinh có bằng lái trong toàn trường. Cố định và trên thực tế là chưa biết.", facts: () => [['p', `${M.P}`]] },
  obsStudy: { text: "Các học sinh tự chọn. Những bạn mệt chọn cà phê, nên giấc ngủ bị lẫn với cà phê: một biến gây nhiễu.", facts: () => [["nghỉ ngơi đầy đủ, có cà phê", `${M.OBS_COUNTS.obs[0]} trên 12`], ["nghỉ ngơi đầy đủ, không có", `${M.OBS_COUNTS.obs[1]} trên 12`]] },
  expStudy: { text: "Một lần xáo trộn ngẫu nhiên đã chọn. Giấc ngủ gần như cân bằng giữa các nhóm, nên không thể giải thích sự khác biệt giữa chúng.", facts: () => [["nghỉ ngơi đầy đủ, có cà phê", `${M.OBS_COUNTS.exp[0]} trên 12`], ["nghỉ ngơi đầy đủ, không có", `${M.OBS_COUNTS.exp[1]} trên 12`]] },
  srs: { text: `Học sinh được đánh số 001–${M.N}, chọn bằng cách đọc các chữ số ngẫu nhiên, mỗi lần ba chữ số, bỏ qua số lặp và số ngoài phạm vi.`, facts: s => [['chosen', `${M.SRS_IDX.slice(0, shown('srs', s)).length} of ${n}`], ['p̂', f2(M.SRS_PHAT)]] },
  strat: { text: `Một SRS gồm ${M.STRAT_N} học sinh trong mỗi khối lớp. Tỉ lệ có bằng lái khác nhau rõ rệt giữa các khối, nên cách này cho ước lượng ổn định hơn một SRS.`, facts: () => M.POP.grades.map((g, k) => [`grade ${g}`, `${M.STRAT[k].filter(i => M.LIC[i]).length} trên ${M.STRAT_N} có bằng lái`]) },
  cluster: { text: `${M.CLUSTER.take} nhóm cố vấn được chọn ngẫu nhiên và lấy tất cả học sinh trong đó. Mỗi nhóm có hai học sinh từ mỗi khối lớp, nên mỗi nhóm là một bản sao thu nhỏ của trường.`, facts: () => [['groups', M.CL_GROUPS.map(g => g + 1).join(', ')], ['students', `${M.CL_IDX.length}`], ['p̂', f3(M.CL_PHAT)]] },
  sys: { text: `Một điểm bắt đầu ngẫu nhiên trong ${M.SYS.k} học sinh đầu tiên, rồi cứ ${M.SYS.k} học sinh lấy một người trong danh sách.`, facts: () => [['start', `${M.SYS.start}`], ['k', `${M.SYS.k}`], ['p̂', f2(M.SYS_PHAT)]] },
  frame: { text: "Danh sách dùng để rút mẫu. Khối 9 không có trong danh sách: thiếu bao phủ. Các bạn đó không bao giờ được chọn, và ít bạn lái xe.", facts: () => [["có trong danh sách", `${M.FRAME.length} of ${M.N}`], ["tỉ lệ có bằng lái", f3(M.P_FRAME)], ["toàn trường", `${M.P}`]] },
  stripA: { text: "Các mẫu cỡ 20 từ toàn trường: tập trung quanh p (không chệch), nhưng phân tán rộng.", facts: () => [["trung bình của p̂", f3(SA.m)], ['SD', f3(SA.s)]] },
  stripB: { text: "Các mẫu cỡ 20 từ danh sách của cổng thông tin: chúng tập trung quá cao. Chệch: mọi mẫu đều lệch theo cùng một hướng.", facts: () => [["trung bình của p̂", f3(SB.m)], ['SD', f3(SB.s)], ["tỉ lệ trong danh sách", f3(M.P_FRAME)]] },
  stripC: { text: "Các mẫu cỡ 80 từ toàn trường: vẫn tập trung quanh p, và ít phân tán hơn. Mẫu ngẫu nhiên lớn hơn làm giảm biến thiên, không làm giảm độ chệch.", facts: () => [["trung bình của p̂", f3(SC.m)], ['SD', f3(SC.s)]] },
  biasParam: { text: "Tham số mà các mẫu đang cố gắng nhắm tới.", facts: () => [['p', `${M.P}`]] },
  units: { text: `Các đơn vị thí nghiệm: ${M.EXP.n} tình nguyện viên. Mỗi người được gán ngẫu nhiên một phương pháp xử lí và được đo.`, facts: () => [['subjects', `${M.EXP.n}`], ['caffeine', `${M.EXP.n / 2}`], ['placebo', `${M.EXP.n / 2}`]] },
  groups: { text: "Hai nhóm xử lí, được lập bằng một lần xáo trộn ngẫu nhiên. Nhóm giả dược là nhóm đối chứng.", facts: () => [['treatments', "caffeine, giả dược"], ["đơn vị trong mỗi nhóm", `${M.EXP.n / 2}`]] },
  responses: { text: "Biến phản hồi, thời gian phản ứng, của từng tình nguyện viên, theo nhóm; các đường thẳng là trung bình của từng nhóm.", facts: () => [["trung bình nhóm caffeine", `${f1(M.MCAF)} ms`], ["trung bình nhóm giả dược", `${f1(M.MPLA)} ms`], ['difference', `${f1(M.DIFF)} ms`]] },
  blocks: { text: "Trước tiên, các tình nguyện viên được chia thành các khối theo thói quen uống cà phê (màu đậm: người uống thường xuyên), rồi trong mỗi khối được chia ngẫu nhiên: bên trái dùng caffeine, bên phải dùng giả dược.", facts: () => [["người uống cà phê", `${BL_D / 2} + ${BL_D / 2}`], ['non-drinkers', `${BL_N / 2} + ${BL_N / 2}`]] },
  subjects: { text: "Mỗi cột là một tình nguyện viên, được thử nghiệm hai lần. Đỏ: caffeine, xanh lam: giả dược. Thứ tự được quyết định bằng việc tung đồng xu.", facts: () => [["caffeine trước", `${CAF_FIRST}`], ["giả dược trước", `${M.PAIRS.n - CAF_FIRST}`]] },
  pdiffs: { text: "Thời gian khi dùng giả dược trừ thời gian khi dùng caffeine của từng tình nguyện viên. Phần lớn dương: nhanh hơn khi dùng caffeine.", facts: () => [["hiệu của hai trung bình", `${f1(M.PD_MEAN)} ms`], ['SD', `${f1(M.PD_SD)} ms`]] },
  shuffle: { text: "24 thời gian phản ứng, giữ nguyên, được chia lại ngẫu nhiên thành hai nhóm 12 người (đỏ và xanh lam). Các đường thẳng là trung bình của hai nhóm.", facts: s => { const st = M.randAt(M.clk(s, 'rand')); return [['reshuffle', st.held ? "như đã phân nhóm" : `${Math.min(st.k, M.RAND.R - 1) + 1}`]]; } },
  randDist: { text: "Các hiệu của hai trung bình chỉ do ngẫu nhiên tạo ra, mỗi chấm ứng với một lần xáo trộn lại. Tập trung quanh 0.", facts: () => [['reshuffles', `${M.RAND.R}`], ['range', `${f1(R_LO)} đến ${f1(R_HI)} ms`], ["lớn bằng giá trị quan sát được", `${M.AS_BIG}`]] },
  observed: { text: "Hiệu mà thí nghiệm thực sự thu được. Nằm ngoài hầu hết những gì ngẫu nhiên tạo ra: có ý nghĩa thống kê.", facts: () => [['observed', `${f1(M.DIFF)} ms`]] },
  ...Object.fromEntries(M.SCOPE.map(c => [c.key, { text: scopeText[c.key], facts: () => [["suy rộng cho tổng thể", c.sel ? 'yes' : 'no'], ["quan hệ nhân quả", c.asg ? 'yes' : 'no']] }])),
};
