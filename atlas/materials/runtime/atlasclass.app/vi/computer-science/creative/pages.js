// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>đầu vào</th><th>tổng sau vòng lặp</th><th>hiển thị</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age (đầu vào)</th><th>mong đợi</th><th>thực tế</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>không đạt</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>max sau đó</th><th>DISPLAY hiển thị</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Phát triển sáng tạo", sub: "cộng tác, thiết kế và gỡ lỗi",
    body: `
      <p class="lede">Chương trình không được viết trong một lượt. Chúng được khảo sát, thiết kế, xây dựng thô, kiểm thử và xem lại, vòng này đến vòng khác, cho đến khi làm được điều người dùng cần.</p>
      <p>Hình chạy một quy trình phát triển phổ biến: <b>${list(M.PHASES)}</b>. Quả bóng đỏ là công việc đang làm; ở mỗi trạm nó có thể đưa nhóm quay lại một giai đoạn trước. Mỗi vòng làm chương trình (xanh) hoàn chỉnh hơn: phiên bản ${M.LAPS} sau ${M.LAPS} vòng.</p>
      <p>Một quy trình có thể có thứ tự và chủ ý, đi theo các giai đoạn trong kế hoạch, hoặc mang tính thăm dò, thử các ý tưởng và giữ lại cái hiệu quả. Có nhiều quy trình; bốn giai đoạn này chung cho hầu hết.</p>
      <p>Chương này là Ý tưởng lớn 1 của AP Computer Science Principles, <b>Phát triển sáng tạo</b>: ${M.EXAM.weight} số câu hỏi trắc nghiệm của đề thi. Nó bao gồm làm việc cùng nhau (1.1), chương trình làm gì và với đầu vào và đầu ra nào (1.2), chương trình được thiết kế, xây dựng và lập tài liệu ra sao (1.3), và lỗi được tìm ra và sửa thế nào (1.4). Đó cũng là công việc của <b>bài thực hành Create</b>, trang cuối của chương.</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "Quy trình phát triển, từng vòng một",
  },
  {
    kicker: '1.1', title: "Đổi mới sáng tạo trong tính toán", sub: "và các góc nhìn giúp cải thiện chúng",
    body: `
      <p class="lede"><b>Đổi mới sáng tạo trong tính toán</b> bao gồm một chương trình như một phần không thể thiếu của chức năng của nó.</p>
      <p>Nó có thể là <b>vật lý</b>, như một chiếc xe tự lái; <b>phần mềm tính toán phi vật lý</b>, như phần mềm chỉnh sửa ảnh; hoặc <b>khái niệm tính toán phi vật lý</b>, như thương mại điện tử.</p>
      <p>Các đổi mới được cải thiện nhờ <b>sự cộng tác</b>. Sự cộng tác hiệu quả tạo ra một đổi mới phản ánh sự đa dạng về tài năng và góc nhìn của những người đã thiết kế nó, và <b>các góc nhìn đa dạng giúp tránh thiên kiến</b>: một nhóm mà mọi thành viên đều chung một trải nghiệm sẽ có xu hướng xây dựng cho trải nghiệm đó.</p>
      <p>Hình là một nhóm giả định liệt kê các trường hợp mà ứng dụng của họ phải xử lý. Riêng ${M.PEOPLE[0].name} nghĩ ra ${M.ALONE} trong số ${M.CASES}. Ba lập trình viên cùng nhau nghĩ ra ${M.TEAM}. Phần còn lại đến từ việc <b>tham vấn người dùng</b>: ${M.ALL} trên ${M.CASES}.</p>
      <p>Đó là lý do việc tham vấn và trao đổi với người dùng quan trọng. Thông tin thu thập từ người dùng tiềm năng giúp các nhà phát triển hiểu mục đích của chương trình từ nhiều góc nhìn đa dạng, và xây dựng một chương trình tiếp thu đầy đủ chúng.</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "Các góc nhìn, cộng lại",
  },
  {
    kicker: '1.1', title: "Làm việc cùng nhau", sub: "lập trình cặp, công cụ trực tuyến, kỹ năng giao tiếp giữa người với người",
    body: `
      <p class="lede">Các nhóm phát triển đổi mới bằng những mô hình cộng tác thông dụng. Một trong số đó là <b>lập trình cặp</b>.</p>
      <p>Hai lập trình viên dùng chung một máy tính. <b>Người cầm lái</b> (đỏ) gõ mã; <b>người dẫn đường</b> (xanh) xem lại từng dòng khi nó được viết, phát hiện lỗi và nghĩ trước. Đến giữa hình họ đổi vai: vai trò đi theo bàn phím, không theo người. Chương trình họ đang viết là chương trình ở trang sau.</p>
      <p><b>Công cụ trực tuyến</b> hỗ trợ cộng tác bằng cách cho lập trình viên chia sẻ ý tưởng và tài liệu và góp ý cho nhau, dù có làm việc trong cùng một phòng hay không.</p>
      <p>Các nhóm hiệu quả rèn <b>kỹ năng giao tiếp giữa người với người</b>, bao gồm nhưng không giới hạn ở:</p>
      <ul><li><b>giao tiếp</b>: nói rõ bạn đang làm gì và vì sao, và biết lắng nghe;</li>
      <li><b>xây dựng sự đồng thuận</b>: đi đến một quyết định mà cả nhóm có thể ủng hộ;</li>
      <li><b>giải quyết xung đột</b>: dàn xếp những bất đồng về công việc mà không làm tổn hại nhóm;</li>
      <li><b>thương lượng</b>: cân đối điều các thành viên khác nhau muốn để đạt được thoả thuận.</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "Người cầm lái và người dẫn đường",
  },
  {
    kicker: '1.2', title: "Chương trình và đoạn mã", sub: "chương trình làm gì, và làm thế nào",
    body: `
      <p class="lede"><b>Chương trình</b> là một tập hợp các câu lệnh thực hiện một nhiệm vụ cụ thể khi được máy tính chạy. Chương trình thường được gọi là <b>phần mềm</b>.</p>
      ${pre(M.AVG)}
      <p><b>Đoạn mã</b> là một tập hợp các câu lệnh là một phần của chương trình: ở đây, vòng lặp ở các dòng ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} (xanh trong hình).</p>
      <p>Một chương trình có thể được mô tả <b>khái quát</b>, theo điều nó làm: “nó hiển thị trung bình của ba số người dùng gõ vào.” Hoặc <b>chi tiết hơn</b>, theo điều nó làm và cách các câu lệnh làm điều đó: “nó đặt <code>total</code> bằng 0; ba lần, nó đọc một số vào <code>n</code> và cộng vào <code>total</code>; rồi nó hiển thị <code>total / 3</code>.”</p>
      <p>Một chương trình cần <b>hoạt động với nhiều loại đầu vào</b> và tình huống. Hình chạy nó hai lần:</p>
      ${avgTable}
      <p><b>Hành vi</b> của nó là cách nó vận hành trong lúc thực thi, thường được mô tả theo cách người dùng tương tác với nó: người dùng gõ ba số, và một số xuất hiện.</p>
      <p>Mỗi đổi mới đều có một <b>mục đích</b>: giải quyết một vấn đề, hoặc theo đuổi một sở thích qua sự biểu đạt sáng tạo. Những nhà phát triển hiểu mục đích sẽ phát triển chương trình tốt hơn.</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "Một chương trình, chạy với hai bộ đầu vào",
  },
  {
    kicker: '1.2', title: "Đầu vào và đầu ra", sub: "dữ liệu vào, dữ liệu ra, ở nhiều dạng",
    body: `
      <p class="lede"><b>Đầu vào của chương trình</b> là dữ liệu được gửi tới máy tính để chương trình xử lý. <b>Đầu ra của chương trình</b> là mọi dữ liệu được gửi từ chương trình tới một thiết bị.</p>
      <p>Cả hai có nhiều dạng: <b>xúc giác</b> (một cú chạm, một rung động), <b>âm thanh</b> (một từ được nói, một âm thanh), <b>hình ảnh</b> (một ảnh từ máy ảnh, màn hình) hoặc <b>văn bản</b>. Hình lần lượt đưa vào chương trình một đầu vào của mỗi dạng, và đưa ra khỏi nó một đầu ra của mỗi dạng.</p>
      <p>Đầu vào có thể đến từ một <b>người dùng</b> hoặc từ <b>các chương trình khác</b>; đầu ra văn bản ở góc dưới bên phải đi tới một chương trình khác, mà với nó đó là đầu vào.</p>
      <p>Đầu vào thường ảnh hưởng đến đầu ra mà chương trình tạo ra. Và đầu ra thường dựa trên đầu vào của chương trình <b>hoặc trạng thái trước đó của nó</b>: các giá trị nó đã lưu. Chương trình này giữ một số đếm (xanh) các đầu vào nó đã nhận, nên cùng một cú chạm trên màn hình có thể cho đầu ra khác ở lần thứ hai.</p>
      <p>Trong chương trình tính trung bình ở trang trước, ba lời gọi <code>INPUT()</code> là các đầu vào của nó, và <code>DISPLAY</code> gửi đầu ra của nó ra màn hình.</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "Đầu vào đi vào, đầu ra đi ra",
  },
  {
    kicker: '1.2', title: "Các sự kiện", sub: "các câu lệnh chạy khi được kích hoạt",
    body: `
      <p class="lede"><b>Sự kiện</b> gắn với một hành động và cung cấp dữ liệu đầu vào cho chương trình.</p>
      <p>Sự kiện được sinh ra khi một phím được nhấn, chuột được nhấp, chương trình được khởi động, hoặc bất kỳ hành động đã định nghĩa nào khác xảy ra làm ảnh hưởng đến luồng thực thi.</p>
      <p>Trong <b>lập trình hướng sự kiện</b>, các câu lệnh của chương trình được thực thi khi được kích hoạt thay vì theo luồng điều khiển tuần tự. Không có gì chạy hết dòng này đến dòng khác từ trên xuống: mỗi sự kiện chạy thủ tục xử lý nó, và chương trình chờ sự kiện tiếp theo.</p>
      ${pre(M.EV_LINES)}
      <p>Bảng tham khảo của đề thi không có cú pháp sự kiện, nên ở đây mỗi trình xử lý là một thủ tục và một môi trường giả định gọi nó khi sự kiện của nó xảy ra. Trong hình, chương trình khởi động, nút được nhấp ba lần, một phím được nhấn và nút lại được nhấp một lần nữa. Các giá trị hiển thị là ${M.EV_TRACE.at(-1).out.join(', ')}.</p>
      <p><code>count</code> thuộc về cả chương trình, nên đầu ra của mỗi lần nhấp phụ thuộc vào các sự kiện trước nó.</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "Sự kiện và trình xử lý của chúng",
  },
  {
    kicker: '1.3', title: "Quy trình phát triển", sub: "lặp và tăng dần",
    body: `
      <p class="lede">Một quy trình phát triển có thể có thứ tự và chủ ý, hoặc mang tính thăm dò. Có nhiều quy trình; hầu hết dùng các giai đoạn <b>khảo sát và suy ngẫm</b>, <b>thiết kế</b>, <b>làm mẫu</b> và <b>kiểm thử</b>.</p>
      <p>Quy trình <b>lặp</b> đòi hỏi tinh chỉnh và sửa đổi dựa trên phản hồi, kiểm thử hoặc suy ngẫm xuyên suốt quy trình. Điều này có thể đòi hỏi quay lại các giai đoạn trước. Ở hàng dưới, toàn bộ chương trình tồn tại từ lượt đầu, còn thô; mỗi vòng phản hồi (đỏ) đưa nó quay lại, và mọi phần đều hoàn chỉnh hơn.</p>
      <p>Quy trình <b>tăng dần</b> chia bài toán thành các phần nhỏ hơn và đảm bảo mỗi phần hoạt động trước khi thêm nó vào tổng thể. Ở hàng trên, mỗi lần một phần được xây dựng và kiểm thử, và chỉ gia nhập tổng thể khi phép kiểm thử của nó đạt.</p>
      <p>Hai quy trình này không đối lập nhau. Hầu hết các nhóm làm cả hai: họ xây dựng từng phần một, và sửa đổi từng phần, cùng tổng thể, khi phản hồi đến.</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "Tăng dần và lặp",
  },
  {
    kicker: '1.3', title: "Khảo sát và thiết kế", sub: "yêu cầu, đặc tả, kịch bản phân cảnh, mô-đun",
    body: `
      <p class="lede">Thiết kế một chương trình bắt đầu bằng <b>khảo sát</b>, để xác định <b>yêu cầu</b> của nó.</p>
      <p>Khảo sát xác định các ràng buộc của chương trình, cùng mối quan tâm và sở thích của những người sẽ dùng nó. Có thể thực hiện bằng ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))}.</p>
      <p><b>Yêu cầu của chương trình</b> mô tả cách chương trình hoạt động, và có thể gồm mô tả các tương tác người dùng mà nó phải cung cấp. <b>Đặc tả</b> của chương trình định nghĩa các yêu cầu của nó. Với một ứng dụng giả định đặt phòng học ở thư viện: ${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}.</p>
      <p><b>Giai đoạn thiết kế</b> phác thảo cách thực hiện đặc tả. Nó có thể gồm:</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>Hình vẽ hai trong số đó: một <b>kịch bản phân cảnh</b> của giao diện, mỗi bước một màn hình, với cú chạm của người dùng đưa họ từ màn hình này sang màn hình khác; và chương trình được tổ chức thành các <b>mô-đun</b>, mỗi yêu cầu một mô-đun.</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "Từ khảo sát đến thiết kế",
  },
  {
    kicker: '1.3', title: "Tài liệu", sub: "và ghi nhận mã từ người khác",
    body: `
      <p class="lede"><b>Tài liệu chương trình</b> là mô tả bằng văn bản về chức năng của một đoạn mã, sự kiện, thủ tục hoặc chương trình, và về cách nó được phát triển.</p>
      <p><b>Chú thích</b> là một dạng tài liệu được viết vào chương trình để con người đọc; chúng không ảnh hưởng đến cách chương trình chạy. Không phải môi trường lập trình nào cũng hỗ trợ chú thích, và bảng tham khảo của đề thi không có, nên trong hình tài liệu của mỗi thủ tục nằm bên cạnh nó.</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> trả về ${M.average(M.DOC_EX)}. Tài liệu được viết <b>xuyên suốt quá trình phát triển</b>: thẻ của <code>average</code> lớn dần cùng mã của nó. Nó giúp phát triển và bảo trì các chương trình đúng, dù làm một mình hay trong nhóm, vì người đọc sau (thường chính là người viết, về sau) có thể thấy mỗi phần dùng để làm gì.</p>
      <p>Điều quan trọng là phải <b>ghi nhận</b> mọi đoạn mã được phát triển cùng nhau hoặc từ nguồn khác. Phần ghi nhận có thể nằm trong tài liệu chương trình, và nên gồm <b>nguồn gốc hoặc tên tác giả gốc</b>. Trong hình, <code>isEven</code> (xanh) đến từ một nguồn khác, và thẻ của nó cho biết điều đó.</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "Tài liệu và một lời ghi nhận",
  },
  {
    kicker: '1.4', title: "Lỗi cú pháp, lỗi thời gian chạy và lỗi logic", sub: "khi nào mỗi loại lộ ra",
    body: `
      <p class="lede">Ba chương trình, mỗi chương trình định hiển thị mọi điểm trong <code>[${M.SCORES.join(', ')}]</code>; mỗi chương trình có một lỗi.</p>
      <p><b>Lỗi cú pháp</b> là lỗi trong chương trình khi các quy tắc của ngôn ngữ lập trình không được tuân theo. Ở chương trình đầu tiên, dòng ${M.LANES[0].bad + 1} thiếu dấu ngoặc đóng. Chương trình hoàn toàn không chạy: không dòng nào chạy, và không có gì được hiển thị.</p>
      <p><b>Lỗi thời gian chạy</b> là lỗi xảy ra trong lúc chương trình được thực thi; mỗi ngôn ngữ lập trình tự định nghĩa các lỗi thời gian chạy của nó. Chương trình thứ hai cộng 1 vào <code>i</code> trước khi hiển thị, nên nó hiển thị ${L1.out.join(' and ')}, rồi yêu cầu <code>scores[${M.SCORES.length + 1}]</code>. Trên tờ tham chiếu, chỉ số nhỏ hơn 1 hoặc lớn hơn độ dài của danh sách là một lỗi, và chương trình kết thúc.</p>
      <p><b>Lỗi logic</b> là lỗi trong thuật toán hoặc chương trình khiến nó hoạt động sai hoặc ngoài dự kiến. Chương trình thứ ba lặp thiếu một lần. Không gì dừng nó lại: nó chạy đến cuối, nhưng chỉ hiển thị ${L2.out.length} trong ${M.SCORES.length} điểm. Chỉ khi so sánh kết quả với kết quả mong đợi mới thấy được lỗi.</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>Sau khi sửa, dòng 3 là <code>REPEAT LENGTH(scores) TIMES</code>.</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "Ba loại lỗi",
  },
  {
    kicker: '1.4', title: "Lỗi tràn số", sub: "một số nằm ngoài khoảng cho phép",
    body: `
      <p class="lede"><b>Lỗi tràn số</b> xảy ra khi máy tính cố xử lý một số nằm ngoài khoảng giá trị đã định nghĩa.</p>
      <p>Nhiều ngôn ngữ lập trình lưu số nguyên trong một số bit cố định, điều này giới hạn khoảng giá trị. Lấy một ngôn ngữ giả định lưu số nguyên trong ${M.BITS} bit: số lớn nhất nó chứa được là ${M.bits(M.BIG)}, tức ${M.BIG}.</p>
      <p>Hình đếm lên từ ${M.OV_FROM}. Mỗi bước lật các bit thay đổi. Tại ${M.BIG}, cộng thêm 1 cần bit thứ năm (${M.BIG + 1} là ${(M.BIG + 1).toString(2)}), mà bộ nhớ chỉ có ${M.BITS}: tràn số. Điều xảy ra tiếp theo tuỳ ngôn ngữ: một số dừng với một lỗi, số khác giữ các bit vừa chỗ và tiếp tục với một giá trị sai (ở đây là 0).</p>
      <p>Các ngôn ngữ thực dùng nhiều bit hơn, nên giới hạn của chúng lớn hơn nhiều, nhưng vẫn là giới hạn. Ngôn ngữ trên bảng tham khảo của đề thi thì khác: ở đó, kích thước của một số nguyên chỉ bị giới hạn bởi bộ nhớ của máy tính.</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "Bộ nhớ 4 bit bị tràn",
  },
  {
    kicker: '1.4', title: "Kiểm thử", sub: "đầu vào đã định, đầu ra mong đợi",
    body: `
      <p class="lede"><b>Kiểm thử</b> dùng các đầu vào đã xác định để bảo đảm thuật toán hoặc chương trình cho ra kết quả như mong đợi. Lập trình viên dùng kết quả đó để sửa lại chương trình.</p>
      <p><b>Yêu cầu</b> của một rạp hát giả định: dưới ${T.child} tuổi, hoặc từ ${T.senior} tuổi trở lên, vé giá $${T.low}; những người còn lại trả $${T.full}. Yêu cầu cho người kiểm thử biết nên thử những đầu vào nào và mong đợi kết quả gì cho từng đầu vào.</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>Đầu vào kiểm thử tốt thể hiện các <b>kết quả mong đợi khác nhau</b> và nằm <b>đúng tại hoặc sát bên ngoài các giá trị cực biên</b> (nhỏ nhất và lớn nhất) của dữ liệu đầu vào, nơi lỗi hay tập trung: ở đây là ${T.child - 1} và ${T.child} ở hai phía của một ranh giới, ${T.senior - 1} và ${T.senior} ở hai phía của ranh giới kia, và độ tuổi nhỏ nhất, 0.</p>
      ${testTable}
      <p>Phép thử tại ${M.FAILS.join(', ')} không đạt: mã ghi <code>age ≥ ${T.senior - 1}</code> trong khi yêu cầu có nghĩa là <code>age ≥ ${T.senior}</code>, một lỗi logic. Phép thử ở một độ tuổi thông thường như 40 sẽ không bao giờ phát hiện ra lỗi này.</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "Các ca kiểm thử cho price(age)",
  },
  {
    kicker: '1.4', title: "Tìm và sửa lỗi", sub: "lần vết, trực quan hoá, gỡ lỗi, hiển thị",
    body: `
      <p class="lede">Những cách hiệu quả để tìm và sửa lỗi: <b>ca kiểm thử</b>, <b>lần vết bằng tay</b>, <b>trực quan hoá</b>, <b>trình gỡ lỗi</b> và <b>thêm các câu lệnh xuất bổ sung</b>.</p>
      <p><code>findMax</code> phải trả về số lớn nhất trong một danh sách. Khi chạy thử với <code>[${M.MAX_IN.join(', ')}]</code>, nó trả về ${num(M.MAX_RET[0])}, không phải ${num(M.MAX_WANT)}. Để tìm hiểu nguyên nhân, lập trình viên thêm <code>DISPLAY(max)</code> vào trong vòng lặp (màu xanh): một câu lệnh xuất bổ sung.</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p><b>Lần vết bằng tay</b>, mỗi phần tử một hàng:</p>
      ${traceTable}
      <p><code>max</code> không bao giờ thay đổi: không có phần tử nào lớn hơn 0. <b>Trình gỡ lỗi</b> cho thấy điều tương tự bằng cách tạm dừng chương trình và hiển thị các biến của nó (các ô trong hình, một <b>trực quan hoá</b> trạng thái của chương trình). Lỗi nằm ở dòng ${M.MAX_BAD + 1}: <code>max</code> bắt đầu bằng 0, lớn hơn mọi phần tử của một danh sách toàn số âm.</p>
      <p>Cách sửa là <code>${esc(M.MAX_FIX.trim())}</code>: bắt đầu từ một phần tử của danh sách. Chạy lại, câu lệnh xuất bổ sung hiển thị ${M.MAX_TR[1].at(-1).out.map(num).join(', ')}, và hàm trả về ${num(M.MAX_RET[1])}. Sau đó bỏ câu <code>DISPLAY</code> bổ sung đi.</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "Gỡ lỗi findMax",
  },
  {
    kicker: '1.1–1.4', title: "Bài thực hành Create", sub: "chương trình của riêng bạn, và các câu hỏi về nó",
    body: `
      <p class="lede"><b>Bài thực hành Create</b> là nơi chương trình của chương này được đem ra dùng: một chương trình do bạn tự chọn, phát triển theo quy trình, tài liệu và kiểm thử của các mục 1.1–1.4.</p>
      <p>Bạn nộp ba thứ trong <b>AP Digital Portfolio</b>: <b>mã chương trình</b>, một <b>video</b> chương trình đang chạy và một <b>Tài liệu tham khảo dự án cá nhân (PPR)</b>. Bạn được dành ít nhất ${M.EXAM.ptHours} giờ trên lớp cho bài này. Chương trình của bạn phải có một số thành phần nhất định, như danh sách và thủ tục.</p>
      <p>Vào ngày thi là <b>bài trả lời viết</b>: ${M.EXAM.wrMin} phút, ${M.EXAM.wrQs} câu hỏi về mã trong PPR của chính bạn, mà bạn có thể xem trong lúc trả lời.</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>Bài thực hành và bài trả lời viết cùng chiếm ${M.EXAM.ptShare} điểm AP; bài thi trắc nghiệm (${M.EXAM.mcq} câu trong ${M.EXAM.mcqMin} phút) chiếm ${M.EXAM.mcqShare} còn lại.</p>
      <p>Vì vậy các câu hỏi của chương này quay lại với chương trình của chính bạn: mục đích và chức năng của nó là gì, đầu vào và đầu ra của nó là gì, bạn đã kiểm thử gì và với những đầu vào nào, và bạn đã tìm ra và sửa lỗi nào.</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "Nộp bài, rồi trả lời",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `Một quy trình phát triển thường gặp: ${list(M.PHASES)}. Giai đoạn nào cũng có thể đưa công việc quay lại một giai đoạn trước.`, facts: s => [["giai đoạn hiện tại", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "Sản phẩm đang làm, chuyển từ giai đoạn này sang giai đoạn khác. Phản hồi từ kiểm thử và suy ngẫm đưa nó đi thêm một vòng nữa.", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "Chương trình, hoàn thiện hơn sau mỗi vòng: trước hết là một bản mẫu thô, được tinh chỉnh theo những gì kiểm thử và suy ngẫm tìm ra.", facts: s => [["số phiên bản đã làm", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `${M.CASES} nhu cầu và tình huống mà một ứng dụng giả định phải xử lý (chuyển sang màu xanh khi đã có người nghĩ tới).`, facts: () => [["một lập trình viên", `${M.ALONE} of ${M.CASES}`], ["ba lập trình viên", `${M.TEAM} of ${M.CASES}`], ["có hỏi ý kiến người dùng", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "Ba lập trình viên có kinh nghiệm khác nhau, cùng những người dùng mà họ đã hỏi ý kiến. Mỗi bên bổ sung những trường hợp bên kia bỏ sót: quan điểm đa dạng giúp tránh thiên kiến.", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "Một máy tính, một bàn phím, hai người dùng chung.", facts: s => [["số dòng đã viết", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "Lập trình cặp: người lái viết mã, người dẫn đường xem lại từng dòng và nghĩ trước một bước. Hai người đổi vai đều đặn.", facts: s => [["đang lái", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "Một chương trình: các câu lệnh thực hiện một nhiệm vụ cụ thể khi chạy. Chương trình này hiển thị trung bình cộng của ba số mà người dùng nhập.", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "Một đoạn mã: các câu lệnh là một phần của chương trình. Đoạn này là vòng lặp đọc ba đầu vào và giữ tổng cộng dồn.", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "Các biến khi chương trình chạy: total, tổng cộng dồn, và n, đầu vào vừa đọc.", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "Các đầu vào, do người dùng nhập và được INPUT() đọc; đầu ra, hiển thị trên màn hình.", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "Một chương trình nhận đầu vào và gửi đầu ra. Nó đếm số đầu vào đã nhận: đầu ra của nó phụ thuộc vào trạng thái được lưu đó, không chỉ vào đầu vào.", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "Đầu vào, ở các dạng: xúc giác, âm thanh, hình ảnh và văn bản. Đầu vào có thể đến từ người dùng hoặc từ một chương trình khác.", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "Đầu ra: dữ liệu chương trình gửi tới một thiết bị, cũng ở các dạng đó.", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "Dữ liệu di chuyển: đầu vào đi vào chương trình để xử lý, đầu ra đi từ chương trình tới một thiết bị.", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "Ba thủ tục, mỗi thủ tục chạy khi sự kiện của nó xảy ra thay vì chạy lần lượt từ trên xuống: lập trình hướng sự kiện.", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "Những hành động tạo ra sự kiện: chương trình khởi động, một cú nhấp chuột, một lần nhấn phím.", facts: () => [["số sự kiện trong vòng lặp", `${M.EVENTS.length}`]] },
  event: { text: "Một sự kiện: gắn với một hành động, nó cung cấp đầu vào cho chương trình và kích hoạt trình xử lý của nó.", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "count, được mọi trình xử lý dùng chung, và các giá trị đã hiển thị cho tới giờ.", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "Tăng dần: bài toán được chia thành các phần; mỗi phần được làm cho chạy đúng và được kiểm thử trước khi ghép vào tổng thể.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "Lặp: cả chương trình được tinh chỉnh và sửa đổi ở mỗi lượt sau phản hồi, kiểm thử hoặc suy ngẫm.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} trên 4` : '—']]; } },
  feedback: { text: "Phản hồi: những gì kiểm thử, người dùng và suy ngẫm tìm ra, đưa công việc quay lại một giai đoạn trước.", facts: () => [] },
  investigate: { text: "Khảo sát: tìm hiểu các yêu cầu, các ràng buộc, cùng những mối quan tâm và lợi ích của những người sẽ dùng chương trình.", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "Đặc tả: nó xác định các yêu cầu, mô tả chương trình phải hoạt động thế nào và phải cung cấp những tương tác nào.", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "Một bảng phân cảnh: giao diện người dùng vẽ từng màn hình một, theo thứ tự người dùng gặp chúng.", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "Chương trình được tổ chức thành các mô-đun: những thành phần chức năng, mỗi yêu cầu một mô-đun.", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "Hai thủ tục. Thủ tục đầu do nhóm viết; thủ tục thứ hai (màu xanh) được chỉnh sửa từ một nguồn khác.", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "Tài liệu: mô tả mỗi thủ tục làm gì và được phát triển ra sao, viết cùng lúc với mã.", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "Mã từ một nguồn khác. Được phép dùng; nhưng bắt buộc phải ghi nhận, kèm xuất xứ hoặc tác giả gốc.", facts: () => [["được ghi nhận trong", "tài liệu"]] },
  syntax: { text: "Một lỗi cú pháp: vi phạm quy tắc của ngôn ngữ (thiếu một dấu ngoặc). Chương trình hoàn toàn không chạy.", facts: () => [['displays', 'nothing']] },
  runtime: { text: "Một lỗi thời gian chạy: xảy ra khi chương trình đang chạy. Ở đây một chỉ số danh sách vượt quá cuối danh sách làm chương trình dừng lại.", facts: () => [["đã hiển thị trước khi dừng", L1.out.join(' ')]] },
  expect: { text: "Điều mà cả ba chương trình lẽ ra phải hiển thị: mọi điểm số, theo thứ tự.", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "Một lỗi logic: chương trình chạy đến hết nhưng hoạt động sai. Chỉ khi so với đầu ra mong đợi mới lộ ra.", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `Một vùng nhớ ${M.BITS} bit chứa được các số nguyên từ 0 đến ${M.BIG}. Các ô xanh là các bit 1.`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1} (không vừa)` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}, cần ${M.BITS + 1} bit: nằm ngoài phạm vi mà vùng nhớ chứa được.`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "Thủ tục đang được kiểm thử. Dòng 3 có một lỗi logic ở ranh giới người cao tuổi.", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["phải là", M.PRICE_FIX.trim()]] },
  tests: { text: "Các ca kiểm thử: những đầu vào đã xác định, mỗi đầu vào kèm đầu ra mà yêu cầu mong đợi. Màu xanh là đạt; màu đỏ là không đạt.", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax, thêm một DISPLAY (màu xanh) để theo dõi max thay đổi. Ở lần chạy thứ hai, dòng 3 đã được sửa.", facts: s => [["dòng 3", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "Đầu vào kiểm thử. Phần tử đang xét có màu đỏ.", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "num và max khi thủ tục chạy: điều trình gỡ lỗi hiển thị khi tạm dừng một chương trình.", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "Những gì DISPLAY(max) bổ sung hiển thị sau mỗi phần tử: lỗi được làm cho nhìn thấy được.", facts: () => [["như đã viết", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "Bài thực hành Create: mã chương trình của bạn, một video chương trình đang chạy và Tài liệu tham khảo dự án cá nhân của bạn.", facts: () => [["thời gian trên lớp", `ít nhất ${M.EXAM.ptHours} giờ`]] },
  portfolio: { text: "AP Digital Portfolio, nơi nộp bài thực hành.", facts: () => [["bài thực hành + bài trả lời viết", `${M.EXAM.ptShare} điểm`]] },
  written: { text: "Bài trả lời viết cuối khoá: các câu hỏi về mã trong PPR của chính bạn, mà bạn xem được trong lúc trả lời.", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
