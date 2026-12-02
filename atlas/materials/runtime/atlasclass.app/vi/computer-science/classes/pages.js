// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>lời gọi</th><th>mong đợi</th><th>trả về</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>trường</th><th>kiểu</th><th>giá trị mặc định</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Tạo lớp", sub: "bản thiết kế và các đối tượng được tạo ra từ nó",
    body: `
      <p class="lede">Một <b>lớp</b> là bản thiết kế: dữ liệu mà mỗi đối tượng giữ và những việc nó có thể làm. Mỗi đối tượng được tạo từ lớp là một <b>thể hiện</b> của lớp, với các giá trị riêng của nó.</p>
      <p>Đây là một lớp nhỏ cho một người chơi trong trò chơi (ví dụ xuyên suốt của chương). Nó giữ hai dữ liệu, một điểm số và số mạng, và có một hàm khởi tạo cùng hai phương thức:</p>
      ${pre(M.BLUEPRINT)}
      <p>Hình chạy ba lời gọi hàm khởi tạo, lần lượt từng lần:</p>
      ${pre(M.STAMP_CALLS)}
      <p>Mỗi ${c('new')} tạo ra một đối tượng riêng, với ${c('score')} và ${c('lives')} của nó. ${c(M.STAMP[0].v)}, ${c(M.STAMP[1].v)} và ${c(M.STAMP[2].v)} không chứa chính các đối tượng: mỗi biến chứa một <b>tham chiếu</b> tới một đối tượng (mũi tên). Một lớp, ba đối tượng, ba trạng thái khác nhau.</p>
      <p>Đơn vị 1 và 2 dùng các lớp do người khác viết (${c("Sợi dây")}, ${c("Math")}). Chương này là Unit 3 của AP Computer Science A, <b>Tạo lớp</b>, chiếm 10–18% điểm trắc nghiệm: thiết kế một lớp bằng trừu tượng hoá (3.1) và suy nghĩ về tác động của chương trình (3.2); rồi viết một lớp: cấu trúc của nó (3.3), hàm khởi tạo (3.4), phương thức (3.5–3.6), biến lớp và phương thức lớp (3.7), phạm vi (3.8) và ${c('this')} (3.9). Câu hỏi tự luận số 2, Thiết kế lớp, yêu cầu bạn viết cả một lớp như thế này.</p>
      <p>Các lớp Java cũng có thể kế thừa nhau; việc thiết kế và viết kế thừa nằm ngoài chương trình AP, và chương này không dùng nó.</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "Một lớp, ba đối tượng",
  },
  {
    kicker: '3.1', title: "Trừu tượng hoá", sub: "nó làm gì, không phải làm thế nào",
    body: `
      <p class="lede"><b>Trừu tượng hoá</b> giảm độ phức tạp bằng cách tập trung vào ý chính: nó ẩn các chi tiết không quan trọng với câu hỏi đang xét và gom lại những chi tiết quan trọng.</p>
      <p><b>Trừu tượng hoá dữ liệu</b> tách ý nghĩa của một dữ liệu khỏi cách nó được biểu diễn. ${c('score')} đặt tên cho một số; mã dùng ${c("Player")} làm việc với “điểm số” và không bao giờ quan tâm nó được lưu thế nào. Dữ liệu có thể là một biến đơn lẻ hoặc một tập hợp dữ liệu, như các trường của một lớp.</p>
      <p><b>Trừu tượng hoá thủ tục</b> đặt tên cho một quá trình, để dùng một phương thức mà chỉ cần biết nó <i>làm gì</i>, không cần biết <i>làm thế nào</i>. Nơi gọi phương thức này chỉ cần chữ ký của nó và giá trị nó trả về:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} đặt ${c('t')} bằng ${M.SUM_T}. Sau đó lập trình viên thay vòng lặp, vốn cộng ${M.SUM_ADDS(M.SUM.n)} số từng số một, bằng một công thức chỉ cần đúng ba phép tính (một phép cộng, một phép nhân và một phép chia) dù ${c('n')} là bao nhiêu:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} vẫn trả về ${M.sumFormula(M.SUM.n)}. Vì chữ ký và việc phương thức làm được giữ nguyên, phần bên trong có thể đổi (nhanh hơn, hiệu quả hơn, tốn ít bộ nhớ hơn) <b>mà không cần báo cho người dùng phương thức</b>: không lời gọi nào phải đổi. Hình chạy cả hai phiên bản, đổi thân phương thức trong khi nắp vẫn đóng.</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "Một chữ ký, hai thân phương thức",
  },
  {
    kicker: '3.1', title: "Thiết kế một lớp", sub: "thuộc tính và hành vi, trước khi viết mã",
    body: `
      <p class="lede">Trước khi viết một lớp, hãy thiết kế nó: các <b>thuộc tính</b> (dữ liệu) và các <b>hành vi</b> (phương thức). Bản thiết kế có thể viết bằng ngôn ngữ tự nhiên hoặc vẽ thành sơ đồ.</p>
      <p>Bằng ngôn ngữ tự nhiên: <i>một người chơi có điểm số, số mạng và vị trí trên bàn cờ; mọi người chơi cùng chia sẻ một số đếm xem đã tạo bao nhiêu người chơi. Một người chơi có thể báo điểm số, nhận thêm điểm, và chơi một lượt: tung xúc xắc, di chuyển và kiểm tra thắng.</i> Sơ đồ trong hình nói điều tương tự, liệt kê mọi thuộc tính và hành vi.</p>
      <p>Một <b>thuộc tính</b> là một trừu tượng hoá dữ liệu được định nghĩa trong lớp, bên ngoài mọi phương thức hay hàm khởi tạo. Một <b>biến thể hiện</b> là thuộc tính có giá trị riêng cho mỗi thể hiện (${c('score')} riêng của mỗi người chơi). Một <b>biến lớp</b> là thuộc tính được mọi thể hiện dùng chung (${c('count')} duy nhất, 3.7).</p>
      <p><b>Phân rã phương thức</b> chia một hành vi lớn thành các hành vi nhỏ hơn, mỗi hành vi một phương thức:</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>Mỗi phần ngắn gọn, có tên, và có thể tái sử dụng: bất cứ thứ gì khác làm người chơi di chuyển đều gọi ${c('move')} thay vì lặp lại mã của nó. Một trừu tượng hoá thủ tục cũng có thể tách ra phần mà nhiều hành vi dùng chung, để khái quát hoá thay vì nhân đôi mã. Tái sử dụng giúp kiểm soát độ phức tạp.</p>
      <p><b>Tham số khái quát hoá</b> một phương thức. ${c('addPoints(int pts)')} cộng bất kỳ số điểm nào; nếu không có tham số, bạn sẽ cần ${c('addTen()')}, ${c('addFifty()')} và cứ thế. Một phương thức phục vụ cả một dải đối số.</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "Một bản thiết kế, và một hành vi được phân rã",
  },
  {
    kicker: '3.2', title: "Tác động của thiết kế chương trình", sub: "độ tin cậy, hiệu ứng và pháp luật",
    body: `
      <p class="lede"><b>Độ tin cậy của hệ thống</b> là việc một chương trình thực hiện các nhiệm vụ như mong đợi, trong những điều kiện đã nêu, mà không hỏng. Lập trình viên làm cho nó đáng tin cậy nhất có thể bằng cách kiểm thử nó trong nhiều điều kiện khác nhau.</p>
      <p>Phương thức này dùng để cho ra một phần dưới dạng phần trăm của một tổng thể (điều kiện đã nêu: ${c('whole')} lớn hơn 0):</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>${M.TEST_RES.findIndex(t => !t.pass)} phép thử đầu tiên đạt, và người kiểm thử dừng ở đó sẽ coi là xong. Những phép thử còn lại thất bại: ${c("part / whole")} là phép chia nguyên, cho kết quả 0 bất cứ khi nào phần nhỏ hơn tổng thể. ${M.TESTS_FAILED} trên ${M.TESTS.length} thất bại. Nhân trước, ${c(M.PCT_FIX)}, thì đạt cả ${M.TESTS.length}.</p>
      <p>Chương trình có tác động lên <b>xã hội, kinh tế và văn hoá</b>, cả có lợi lẫn có hại. Một chương trình viết ra để đáp ứng một nhu cầu hay giải quyết một vấn đề có thể gây ra <b>tác động có hại ngoài ý muốn</b> vượt quá mục đích dự định: một ứng dụng tìm đường giả định, được xây dựng để giúp tài xế tiết kiệm thời gian, lại dồn dòng xe lớn vào những con phố dân cư yên tĩnh.</p>
      <p><b>Vấn đề pháp lý và quyền sở hữu trí tuệ</b>: lập trình viên thường tái sử dụng mã do người khác công bố dưới dạng <b>mã nguồn mở</b>, được dùng miễn phí (theo các điều khoản giấy phép của nó). Mã không được công bố là mã nguồn mở thuộc về chủ sở hữu: muốn đưa vào chương trình của bạn, cần có <b>sự cho phép</b> của chủ sở hữu, và thường phải mua.</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "Được kiểm thử trong nhiều điều kiện",
  },
  {
    kicker: '3.3', title: "Cấu trúc của một lớp", sub: "public, private và tính đóng gói",
    body: `
      <p class="lede"><b>Đóng gói dữ liệu</b> giữ các chi tiết cài đặt của một lớp được ẩn khỏi các lớp khác. Các từ khoá ${c('public')} và ${c('private')} quy định ai có thể truy cập một lớp, dữ liệu, hàm khởi tạo và phương thức của nó.</p>
      <p>${c('private')} giới hạn quyền truy cập trong lớp khai báo nó; ${c('public')} cho phép truy cập từ các lớp bên ngoài. Trong khoá học này, <b>các lớp luôn là ${c('public')}</b> và được khai báo bằng từ khoá ${c('class')}, còn <b>các hàm khởi tạo luôn là ${c('public')}</b>.</p>
      <p><b>Biến thể hiện</b> thuộc về đối tượng: mỗi đối tượng có bản sao riêng. Để đóng gói chúng, hãy giữ quyền truy cập trong lớp: khai báo chúng ${c('private')} trừ khi đặc tả của lớp nói khác.</p>
      <p>Phương thức có thể là một trong hai. Một phương thức ${c('public')} có thể được gọi từ trong hoặc ngoài lớp; một phương thức ${c('private')} (như ${c('rollDie')} ở trang trước) chỉ được gọi từ bên trong lớp.</p>
      <p>Trong hình, mã ở một lớp khác thử cả hai đường vào:</p>
      ${pre(M.ANAT_CALLS)}
      <p>Dòng thứ hai không biên dịch được: <i>${M.ANAT_ERR}</i>. Dòng thứ ba đi qua một phương thức public, một cánh cửa trong bức tường, và ${c('score')} trở thành ${P.s + M.ANAT.add}. Chỉ các phương thức của chính ${c("Player")} mới chạm vào các trường của nó, nên nó có thể kiểm tra hoặc đổi cách lưu chúng mà không làm hỏng lớp nào khác.</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "Trường private, cửa public",
  },
  {
    kicker: '3.4', title: "Hàm khởi tạo", sub: "đặt trạng thái đầu tiên của đối tượng",
    body: `
      <p class="lede"><b>Trạng thái</b> của một đối tượng là các thuộc tính cùng giá trị của chúng tại một thời điểm, được xác định bởi các biến thể hiện. Một người chơi <i>có</i> điểm số và <i>có</i> mạng: quan hệ <b>has-a</b> (“có một”).</p>
      <p>Một <b>hàm khởi tạo</b> đặt trạng thái ban đầu của đối tượng, trong đó nên có giá trị khởi đầu cho mọi biến thể hiện. Nó mang tên của lớp và không có kiểu trả về:</p>
      ${pre(M.CTOR)}
      <p>Khi ${c(M.CTOR_CALL)} chạy, hình cho thấy từng bước:</p>
      <ol><li>${c('new')} cấp phát bộ nhớ cho một đối tượng ${c("Player")} mới (các trường của nó bắt đầu bằng 0).</li>
      <li>Các tham số của hàm khởi tạo nhận các đối số: ${c('s')} là ${P.s}, ${c('l')} là ${P.l}.</li>
      <li>Thân hàm sao chép chúng vào các trường: ${c('score')} trở thành ${P.s}, ${c('lives')} ${P.l}.</li>
      <li>Các tham số biến mất, còn tham chiếu tới đối tượng mới được trả về và lưu vào ${c('p')}.</li></ol>
      <p>Tham số của hàm khởi tạo, nếu có, cung cấp dữ liệu để khởi tạo các biến thể hiện.</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3), từng bước",
  },
  {
    kicker: '3.4', title: "Hàm khởi tạo mặc định", sub: "khi không viết hàm khởi tạo nào",
    body: `
      <p class="lede">Nếu một lớp hoàn toàn không có hàm khởi tạo, Java cung cấp một hàm không có tham số, <b>hàm khởi tạo mặc định</b>, và mọi biến thể hiện nhận <b>giá trị mặc định</b> theo kiểu của nó.</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>Số bắt đầu từ không, boolean ${c('false')}, và mọi kiểu tham chiếu (${c("Sợi dây")}, hay bất kỳ lớp nào) ${c('null')}: ${c('m.room')} chưa tham chiếu tới đối tượng nào.</p>
      <p>Java chỉ cung cấp hàm khởi tạo mặc định khi lớp không có hàm nào. ${c("Player")} có hàm khởi tạo riêng, nên ${c(M.NO_DEFAULT.code)} không biên dịch được (<i>${M.NO_DEFAULT.err}</i>).</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "Giá trị mặc định",
  },
  {
    kicker: '3.5', title: "Phương thức trả về giá trị", sub: "void và không void",
    body: `
      <p class="lede">Một phương thức <b>void</b> không trả về giá trị: phần đầu của nó có ${c('void')} trước tên phương thức. Một phương thức <b>không void</b> trả về một giá trị duy nhất: phần đầu của nó có kiểu trả về thay cho ${c('void')}.</p>
      <p>Trong phương thức không void, một biểu thức ${c('return')} tương thích với kiểu trả về được tính và giá trị đó được trả về: <b>trả về theo giá trị</b>.</p>
      ${pre(M.LEVEL)}
      <p>Từ khoá ${c('return')} đưa luồng điều khiển trở lại nơi phương thức (hoặc hàm khởi tạo) được gọi. Một ${c('return')} bên trong câu lệnh lựa chọn hoặc lặp sẽ dừng câu lệnh đó và thoát khỏi phương thức ngay. Hãy lần theo ${c(M.LEVEL_CALL)}:</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} là ${t.level}: ${M.LV.points} &lt; ${t.level * M.LV.step} là ${t.test}${t.test ? `, nên ${c("return level;")} gửi lại ${t.level}` : ''}.</li>`).join('')}</ul>
      <p>${c('lv')} là ${M.LV_RET}. Vòng lặp không bao giờ kiểm tra điều kiện của nó nữa, và ${c(`return ${M.LV.top};`)} không chạy ở lời gọi này.</p>
      <p>Mã đặt tuần tự sau một ${c('return')} sẽ không bao giờ được thực thi. Java từ chối biên dịch một câu lệnh ngay sau ${c('return')} trong cùng một khối (<i>${M.UNREACH.err}</i>):</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return, thoát khỏi vòng lặp",
  },
  {
    kicker: '3.5', title: "Phương thức truy xuất và phương thức biến đổi", sub: "đọc một trường, đổi một trường",
    body: `
      <p class="lede">Một phương thức <b>truy xuất</b> cho phép các đối tượng của lớp khác lấy một bản sao giá trị của một biến thể hiện hoặc biến lớp. Nó không void.</p>
      <p>Một phương thức <b>biến đổi</b> (mutator, modifier) thay đổi giá trị của biến thể hiện hoặc biến lớp. Nó thường là void.</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>Hình chạy:</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} là phương thức biến đổi: ${c('score')} đi từ ${M.AM_TRACE[0].score} đến ${M.AM_TRACE[1].score}. ${c('getScore()')} là phương thức truy xuất: ${c('s')} nhận một bản sao, ${M.AM_TRACE[2].s}, và việc đổi ${c('s')} sau đó sẽ không chạm vào đối tượng. ${c('loseLife()')} là phương thức biến đổi: ${c('lives')} đi từ ${M.AM_TRACE[2].lives} đến ${M.AM_TRACE[3].lives}.</p>
      <p>Trường private cộng với phương thức truy xuất và biến đổi chính là đóng gói trong thực tế: các lớp khác chỉ có thể đọc và đổi một người chơi theo những cách mà lớp cho phép (${c('lives')} chỉ có thể giảm, mỗi lần một, qua ${c('loseLife()')}).</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "Một phương thức biến đổi, một phương thức truy xuất, một phương thức biến đổi",
  },
  {
    kicker: '3.5', title: "Tham số nguyên thủy", sub: "tham số nhận một bản sao",
    body: `
      <p class="lede">Một phương thức có tham số nhận các giá trị qua chúng và dùng các giá trị đó để làm nhiệm vụ. Khi đối số là giá trị nguyên thủy, tham số được khởi tạo bằng một <b>bản sao</b> của giá trị đó.</p>
      <p>Giả sử ${c('addPoints')} được viết như thế này, đặt lại tham số của nó ở cuối:</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>Lời gọi sao chép ${M.PR.bonus} từ ${c('bonus')} vào ${c('pts')}. ${c("score += pts;")} làm điểm số thành ${M.PR_SCORE}. ${c("pts = 0;")} chỉ đổi bản sao: <b>thay đổi tham số không ảnh hưởng tới đối số</b>. Khi phương thức trả về, ${c('pts')} biến mất, và dòng cuối in ra ${M.PR_PRINT}.</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "Một bản sao của giá trị",
  },
  {
    kicker: '3.6', title: "Truyền một tham chiếu", sub: "mũi tên thứ hai tới cùng một đối tượng",
    body: `
      <p class="lede">Khi đối số là một tham chiếu đối tượng, tham số được khởi tạo bằng một <b>bản sao của tham chiếu đó</b>. Không có bản sao mới, độc lập nào của đối tượng được tạo ra: tham số và đối số tham chiếu tới cùng một đối tượng.</p>
      <p>Nếu đối tượng đó khả biến, phương thức có thể dùng tham chiếu để đổi trạng thái của nó. Trong một lớp ${c("Coach")}:</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>Lời gọi sao chép tham chiếu của ${c('p')} vào ${c('q')}: hai mũi tên, một đối tượng.</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} đổi đối tượng đó. ${c('p')} thấy điều đó: score của nó giờ là ${M.REF_PRINT}.</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} chỉ dời mũi tên của ${c('q')}, sang một đối tượng mới. ${c('p')} không bị đụng tới.</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} đổi đối tượng mới (score ${M.REF_B}), không phải của ${c('p')}.</li>
      <li>${c('train')} trả về, ${c('q')} biến mất, và không còn gì tham chiếu tới người chơi thứ hai. Chương trình in ra ${M.REF_PRINT}.</li></ul>
      <p>Đổi đối tượng qua tham số thì nơi gọi nhìn thấy; gán lại tham số thì không. Nên tránh sửa một đối tượng khả biến được truyền làm tham số, trừ khi đặc tả yêu cầu.</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "Hai mũi tên, một đối tượng",
  },
  {
    kicker: '3.6', title: "Trả về một tham chiếu", sub: "và sao chép những gì đi vào",
    body: `
      <p class="lede">Khi biểu thức trả về của một phương thức có giá trị là một tham chiếu đối tượng, <b>tham chiếu</b> được trả về, chứ không phải tham chiếu tới một bản sao mới của đối tượng.</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} trả về tham chiếu mà ${c('captain')} đang giữ, nên ${c('c')} tham chiếu tới chính đội trưởng của đội. ${c(`c.addPoints(${M.RR.add});`)} đổi đúng người chơi đó, và dòng cuối in ra ${M.RR_PRINT}.</p>
      <p>Cũng cần cẩn thận như vậy với những gì đi vào (3.4). Khi một <b>đối tượng khả biến là tham số của hàm khởi tạo</b>, biến thể hiện nên được khởi tạo bằng một <b>bản sao</b> của nó, để nó không giữ tham chiếu tới đối tượng của nơi gọi và các phương thức của lớp không thể đổi bản gốc. Với một phương thức truy xuất ${c('getLives')} trong ${c("Player")}:</p>
      ${pre(M.TEAM_COPY)}
      <p>Một phương thức chỉ có thể dùng các trường và phương thức private của đối tượng tham số khi tham số có cùng kiểu với lớp của chính phương thức. Bên trong ${c("Player")} đoạn này biên dịch được:</p>
      ${pre(M.BEATS)}
      <p>Bên trong ${c("Team")}, ${c("return captain.score;")} thì không (<i>${M.PEEK.err}</i>): ${c("Team")} phải gọi ${c('captain.getScore()')}.</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "Một tham chiếu được trả về",
  },
  {
    kicker: '3.7', title: "Biến lớp", sub: "static: một bản sao, dùng chung",
    body: `
      <p class="lede">Một <b>biến lớp</b> thuộc về lớp: mọi đối tượng của lớp dùng chung <b>một bản sao duy nhất</b>. Nó được khai báo bằng từ khoá ${c('static')} trước kiểu của nó.</p>
      ${pre(M.COUNT_CLASS)}
      <p>Mỗi đối tượng có ${c('score')} và ${c('lives')} riêng, nhưng chỉ có một ${c('count')}, được giữ cùng với lớp. Mỗi lời gọi hàm khởi tạo cộng thêm 1 vào nó, nên sau ba lời gọi trong hình nó là ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STAMP_CALLS)}
      <p>Một biến lớp ${c('public')} được truy cập từ bên ngoài lớp bằng <b>tên lớp</b> và toán tử dấu chấm, vì nó thuộc về lớp, không thuộc đối tượng nào. Một biến được khai báo ${c('final')} không thể bị sửa:</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>Lớp nào cũng đọc được ${c(`Player.${M.COUNT_FINAL.name}`)} (nó là ${M.COUNT_FINAL.v}); không mã nào đổi được nó. ${c('count')} là private, nên các lớp khác đọc nó qua một phương thức lớp (trang sau).</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "Một số đếm cho mọi Player",
  },
  {
    kicker: '3.7', title: "Phương thức lớp", sub: "phương thức static, và những gì chúng chạm tới được",
    body: `
      <p class="lede">Một <b>phương thức lớp</b> (khai báo ${c('static')}) cũng thuộc về lớp, và được gọi bằng tên lớp: ${c('Player.getCount()')} trả về ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STATM)}
      <p>Phương thức lớp <b>có thể</b> truy cập và đổi các biến lớp, và gọi các phương thức lớp khác: ${c('getCount')} trả về ${c('count')}.</p>
      <p>Phương thức lớp <b>không thể</b> truy cập hay đổi biến thể hiện, hay gọi phương thức thể hiện, trừ khi nó được truyền một thể hiện của lớp qua tham số. ${c('reset')} không biên dịch được (<i>${M.STATM_ERR}</i>): có ba ${c('score')}, và một phương thức lớp không có đối tượng riêng để nói là của ai.</p>
      <p>${c('doubled')} được cho một thể hiện: qua ${c('q')} nó gọi ${c('getScore()')} trên người chơi đó. ${c(`Player.doubled(${M.STAMP[1].v})`)} trả về 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}.</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "Phương thức lớp chạm tới được gì",
  },
  {
    kicker: '3.8', title: "Phạm vi", sub: "nơi một biến có thể được dùng",
    body: `
      <p class="lede"><b>Biến cục bộ</b> được khai báo trong phần đầu hoặc thân của một khối mã, và chỉ dùng được trong khối nơi chúng được khai báo.</p>
      <p>Hàm khởi tạo và phương thức là các khối, nên <b>tham số của chúng cũng là biến cục bộ</b>: chỉ dùng được bên trong hàm khởi tạo hay phương thức đó. Biến cục bộ không thể khai báo ${c('public')} hoặc ${c('private')}.</p>
      ${pre(M.BONUS)}
      <p>Hình chạy ${c(M.SC_CALL)} trên một người chơi có score ${P.s}:</p>
      <ul><li>${c('level')} (một tham số) xuất hiện khi lời gọi bắt đầu, giữ ${M.SC.level}.</li>
      <li>${c('bonus')} xuất hiện tại chỗ khai báo, và tồn tại đến khi phương thức kết thúc.</li>
      <li>${c('k')}, khai báo trong phần đầu ${c('for')}, chỉ tồn tại trong vòng lặp. ${c('bonus')} trở thành ${bonusSteps.join(', then ')}; rồi ${c(`k <= level`)} sai và ${c('k')} biến mất. Một ${c(M.K_AFTER.line)} sau vòng lặp sẽ không biên dịch được (<i>${M.K_AFTER.err}</i>).</li>
      <li>${c("score += bonus;")} làm điểm số thành ${M.SC_SCORE}. Khi phương thức kết thúc, ${c('level')} và ${c('bonus')} biến mất; trường ${c('score')}, một phần của đối tượng, vẫn còn.</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "Biến cục bộ, tồn tại khi khối của chúng đang chạy",
  },
  {
    kicker: '3.8', title: "Che khuất tên", sub: "một tham số trùng tên với một trường",
    body: `
      <p class="lede">Khi một biến cục bộ hay tham số trùng tên với một biến thể hiện, bên trong phương thức hoặc hàm khởi tạo đó, tên ấy chỉ <b>biến cục bộ</b>, không phải biến thể hiện.</p>
      <p>Đặt tên tham số của hàm khởi tạo giống tên các trường thì dễ đọc, nhưng:</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>Bên trong hàm khởi tạo, ${c('score')} có nghĩa là tham số. ${c("score = score;")} gán tham số cho chính nó; trường không bao giờ được đặt và giữ giá trị mặc định. Chương trình in ra ${M.SH_PRINT[0]}.</p>
      <p>Nó biên dịch mà không phàn nàn gì: lỗi chỉ lộ ra khi chương trình chạy. Trang sau sửa lỗi này.</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "Từ khoá this", sub: "một tham chiếu tới đối tượng hiện tại",
    body: `
      <p class="lede">Bên trong một phương thức thể hiện hoặc một hàm khởi tạo, từ khoá <b>${c('this')}</b> là một biến đặc biệt giữ tham chiếu tới <b>đối tượng hiện tại</b>: đối tượng có phương thức hay hàm khởi tạo đang được gọi.</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} là trường của đối tượng đang được tạo; ${c('score')} trơn vẫn là tham số. Giờ các trường nhận ${P.s} và ${P.l}, và chương trình in ra ${M.SH_PRINT[1]}. Trong hình, ${c('this')} là một mũi tên từ bên trong lời gọi tới chính đối tượng.</p>
      <p>${c('this')} cũng có thể truyền đối tượng hiện tại làm đối số. Một ${c("Player")} có thể tự đưa mình cho huấn luyện viên (trang 3.6):</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} huấn luyện chính ${c('p')}: score của nó trở thành ${M.REF_PRINT}.</p>
      <p><b>Phương thức lớp không có ${c('this')}</b>: chúng không được gọi trên một đối tượng. Dùng nó trong đó sẽ không biên dịch được (<i>${M.STATIC_THIS.err}</i>).</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "Lớp: một bản thiết kế đặt tên cho dữ liệu mà mọi Player giữ (score, lives), hàm khởi tạo đặt chúng, và các phương thức dùng chúng. Nó không giữ score riêng nào.", facts: () => [['fields', "score, lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore, addPoints"]] },
  objects: { text: "Mỗi new tạo một đối tượng riêng: score và lives riêng của nó, do hàm khởi tạo đặt từ các đối số.", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: "Một biến có kiểu lớp giữ một tham chiếu tới đối tượng (mũi tên), không phải chính đối tượng.", facts: () => M.STAMP.map(o => [o.v, `→ Player được tạo bởi new Player(${o.s}, ${o.l})`]) },
  blackbox: { text: "Phương thức, nhìn từ bên ngoài: chữ ký của nó và việc nó làm. Thân của nó có thể đổi mà không lời gọi nào phải đổi.", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["thân hiện tại", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "Lời gọi: một đối số đi vào, một giá trị trả về. Nơi gọi không bao giờ thấy nó làm thế nào.", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "Bản thiết kế: mọi thuộc tính và mọi hành vi của lớp, trước khi có mã.", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "Phân rã phương thức: playRound được xây từ ba phương thức nhỏ hơn, mỗi phương thức một việc.", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound gọi", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "Phương thức đang kiểm thử. part / whole là phép chia nguyên: bằng 0 bất cứ khi nào part nhỏ hơn whole.", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "Kiểm thử trong nhiều điều kiện. Các ca điển hình đạt; các ca mà part nhỏ hơn whole tìm ra lỗi.", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["thất bại ở tất cả", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "Các trường của đối tượng là private: chỉ mã bên trong lớp Player mới dùng được.", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "Các phương thức public là những cánh cửa: một lớp khác chỉ chạm tới các trường qua chúng.", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score, lives"]] },
  caller: { text: "Mã trong một lớp khác. p.score bị từ chối lúc biên dịch; p.addPoints được phép.", facts: () => [["p.score += 10", "không biên dịch được"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "Bộ nhớ mà new cấp phát cho đối tượng. Các trường của nó bắt đầu ở giá trị mặc định; thân hàm khởi tạo đặt chúng.", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "Các tham số của hàm khởi tạo: biến cục bộ giữ các đối số, chỉ tồn tại khi nó chạy.", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p nhận tham chiếu mà lời gọi hàm khởi tạo trả về.", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ Player mới" : "chưa được đặt"]] },
  lamp: { text: "Không có hàm khởi tạo nào được viết, nên hàm khởi tạo mặc định của Java đã tạo đối tượng này: mọi trường ở giá trị mặc định của kiểu.", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m tham chiếu tới Lamp mới.", facts: () => [['m', "→ Lamp"]] },
  lframe: { text: "Tham số và biến cục bộ của lời gọi, chuyển từng bước theo bản lần vết.", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return gửi giá trị về nơi gọi và rời khỏi phương thức, cả vòng lặp.", facts: () => [['returned', String(M.LV_RET)], ["số lần kiểm tra vòng lặp", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "Đối tượng: các trường của nó chỉ đổi qua các phương thức biến đổi.", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p giữ một tham chiếu; s giữ một bản sao của score, một int riêng.", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "score của đối tượng nhận thêm điểm.", facts: () => [["score sau", String(M.PR_SCORE)]] },
  pcaller: { text: "bonus của nơi gọi: phương thức nhận một bản sao giá trị của nó, nên nó không đổi.", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts: bản sao của giá trị bonus. Đặt nó bằng 0 không đổi gì bên ngoài phương thức.", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "Player của p. Đổi qua q, nên p thấy thay đổi.", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "Player được tạo bên trong train. Chỉ q tham chiếu tới nó; khi train trả về, không còn gì tham chiếu tới nó.", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p: mũi tên của nó không bao giờ dời.", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q: một bản sao tham chiếu của p. Gán lại q chỉ dời mũi tên của q.", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q tham chiếu tới", r.k >= 3 ? "Player mới" : r.k >= 1 ? "Player của p" : '—']]; } },
  team: { text: "Team: trường captain của nó giữ một tham chiếu tới một Player.", facts: () => [['captain', "→ một Player"]] },
  captain: { text: "Một Player, đạt tới bằng hai cách: qua captain của t và qua c. Thay đổi qua cách nào cũng là thay đổi nó.", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t tham chiếu tới đội; c nhận tham chiếu mà getCaptain trả về.", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "Lớp, với biến lớp duy nhất count.", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count: một bản sao, thuộc về lớp. Mỗi lời gọi hàm khởi tạo cộng thêm 1.", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["số đối tượng đã tạo", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "Mỗi đối tượng có biến thể hiện riêng, và không đối tượng nào có count riêng.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: "Lớp: biến lớp count và các phương thức lớp của nó.", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "Ba đối tượng, ba score. Một phương thức lớp không thể nói là của ai nếu không có tham số.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "Phương thức lớp chạm tới được gì: trực tiếp biến lớp và phương thức lớp; biến và phương thức thể hiện chỉ qua một tham số.", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount: count", "reset: bị từ chối", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "Đối tượng: score là một trường, nên nó tồn tại lâu hơn lời gọi.", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "Các biến cục bộ của lời gọi. level và bonus tồn tại suốt phương thức; k chỉ trong vòng lặp for.", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "Đối tượng đang được tạo: các trường của nó chỉ được đặt nếu hàm khởi tạo nêu tên chúng.", facts: (s, look) => [['printed', `${M.SH_PRINT[0]} với score = score; ${M.SH_PRINT[1]} với this.score = score;`]] },
  shframe: { text: "Các tham số score và lives che khuất các trường; this là tham chiếu tới đối tượng đang được tạo.", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p nhận tham chiếu tới Player mới.", facts: () => [['p', "→ Player mới"]] },
};
