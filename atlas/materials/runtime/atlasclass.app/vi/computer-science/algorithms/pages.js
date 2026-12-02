// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `cột ${R.goal[0] + 1}, hàng ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "Chương 3", title: "Thuật toán và lập trình", sub: "mã giả của đề thi, chạy từng dòng một",
    body: `
      <p class="lede"><b>Thuật toán</b> là một tập hữu hạn các chỉ dẫn để hoàn thành một nhiệm vụ cụ thể. Chương trình là một thuật toán được viết bằng ngôn ngữ lập trình, để máy tính có thể thực hiện nó.</p>
      <p>Hình chạy một chương trình bằng chính mã giả của đề thi. Robot (tam giác đỏ) bắt đầu ở ô góc dưới bên trái, quay mặt sang phải, và phải tới ô đích màu xanh tại ${goalSq}. <code>GoalReached()</code> là một thủ tục trả về <code>true</code> khi robot đang ở ô đích, như các câu hỏi thi định nghĩa những thủ tục như vậy.</p>
      ${pre(M.MAZE.lines)}
      <p>Mỗi lần lặp, robot tiến lên nếu ô phía trước còn trống, và nếu không thì rẽ trái. Nó kiểm tra đích ${M.MAZE_CHECKS} lần, đi ${M.MAZE_MOVES} ô và rẽ ${M.MAZE_TURNS} lần. Đường đỏ trên thẻ là câu lệnh đang chạy.</p>
      <p>Ba thứ tạo nên mọi thuật toán: <b>tuần tự</b> (các bước theo thứ tự), <b>lựa chọn</b> (<code>IF</code>: bước nào chạy tuỳ thuộc vào một điều kiện) và <b>phép lặp</b> (<code>REPEAT</code>: các bước chạy lại). Cùng một thuật toán có thể được viết bằng ngôn ngữ tự nhiên, bằng sơ đồ, bằng mã giả, hoặc bằng ngôn ngữ lập trình.</p>
      <p>Các lệnh của robot nằm trên bảng tham khảo của đề thi: <code>MOVE_FORWARD()</code>, <code>ROTATE_LEFT()</code> và <code>ROTATE_RIGHT()</code> (quay 90° tại chỗ), và <code>CAN_MOVE(direction)</code>, đúng nếu ô ở hướng đó (trái, phải, trước hoặc sau, tính từ hướng robot đang quay mặt) còn trống. Robot bị yêu cầu đi vào ô bị chặn hoặc ra ngoài lưới sẽ đứng yên tại chỗ, và chương trình dừng.</p>
      <p>Chương này là Ý tưởng lớn 3 của AP Computer Science Principles, phần lớn nhất của đề thi: <b>30–35%</b> số câu hỏi trắc nghiệm. Bảng tham khảo, với mọi câu lệnh dùng ở đây, được cung cấp trong đề thi.</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "Robot, chạy bằng một vòng lặp",
  },
  {
    kicker: '3.1', title: "Biến và phép gán", sub: "một cái tên cho một giá trị",
    body: `
      <p class="lede"><b>Biến</b> là một phép trừu tượng hoá bên trong chương trình, chứa một giá trị. Nó có chỗ lưu một giá trị tại một thời điểm, dù giá trị đó có thể là một danh sách chứa nhiều giá trị.</p>
      <p><b>Toán tử gán</b> ${c('←')} thay đổi giá trị mà một biến biểu diễn. ${c("a ← expression")} tính biểu thức, rồi đặt một bản sao của kết quả vào <code>a</code>. Một biến giữ giá trị được gán gần đây nhất:</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>hiển thị ${c(M.VARS.out[0])}: dòng 2 đã sao chép giá trị 1 vào <code>b</code>, và việc đổi <code>a</code> sau đó không ảnh hưởng ngược lại tới <code>b</code>.</p>
      <p>Phần còn lại của chương trình hoán đổi <code>a</code> và <code>b</code>. Nó cần một biến thứ ba: chỉ ${c("a ← b")} sẽ ghi đè lên <code>a</code> trước khi giá trị của nó được lưu. Vì vậy <code>temp</code> giữ một bản sao trước. Cả chương trình hiển thị ${out(M.VARS)}.</p>
      <p>Ngôn ngữ lập trình cung cấp các <b>kiểu</b> dữ liệu: số, Boolean, chuỗi và danh sách. Một số giá trị hợp với kiểu này hơn kiểu khác: một số đếm là số, một thiết lập có hoặc không là Boolean, một mã ZIP là chuỗi (nó không bao giờ được cộng lại, và có thể bắt đầu bằng 0).</p>
      <p><b>Tên có nghĩa</b>, như <code>score</code> hay <code>canVote</code> thay vì <code>x</code>, giúp mã dễ đọc hơn và cho biết mỗi giá trị biểu diễn điều gì.</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "Phép gán sao chép một giá trị",
  },
  {
    kicker: '3.2', title: "Danh sách và trừu tượng hoá dữ liệu", sub: "nhiều giá trị dưới một cái tên",
    body: `
      <p class="lede"><b>Danh sách</b> là một dãy có thứ tự các <b>phần tử</b>. Mỗi phần tử có một <b>chỉ số</b> duy nhất: trong đề thi, phần tử đầu tiên có chỉ số 1.</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} tạo một danh sách bốn phần tử; ${c("aList ← []")} sẽ tạo một danh sách rỗng. ${c(M.LIST.lines[1])} gán một <b>bản sao</b> của danh sách, nên việc đổi <code>scores[1]</code> sau đó không ảnh hưởng đến <code>copy</code>: chương trình hiển thị ${out(M.LIST)}.</p>
      <p>Chỉ số chạy từ 1 đến độ dài của danh sách. Dùng bất kỳ chỉ số nào khác, như <code>scores[5]</code> ở đây, là lỗi: chương trình hiển thị một thông báo lỗi và dừng.</p>
      <p><b>Trừu tượng hoá dữ liệu</b> đặt tên cho một tập hợp dữ liệu, tách điều nó là (một danh sách điểm kiểm tra) khỏi chi tiết cụ thể về cách nó được lưu. Một chương trình viết với danh sách <code>scores</code> hoạt động như nhau dù có bốn điểm hay bốn trăm điểm: nó dễ phát triển và bảo trì hơn chương trình có một biến riêng cho mỗi điểm.</p>
      <p>Danh sách cho phép nhiều mục liên quan được xử lý như một giá trị duy nhất, và các phần tử của nó có thể thuộc các kiểu khác nhau. Các ngôn ngữ gọi danh sách bằng những tên khác nhau, chẳng hạn <b>mảng</b>.</p>
      <p><b>Chuỗi</b> là một dãy có thứ tự các ký tự, được đánh chỉ số theo cùng cách: trong <code>"data"</code>, ký tự ở chỉ số 1 là <code>d</code>.</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "Một danh sách và bản sao của nó",
  },
  {
    kicker: '3.3', title: "Biểu thức toán học", sub: "tuần tự, số học và MOD",
    body: `
      <p class="lede"><b>Tuần tự</b> là thực hiện từng bước của thuật toán theo đúng thứ tự các câu lệnh được đưa ra. <b>Câu lệnh mã</b> là một phần của mã chương trình biểu đạt một hành động cần thực hiện.</p>
      <p><b>Biểu thức</b> là một giá trị, một biến, một toán tử áp dụng lên các giá trị, hoặc lời gọi một thủ tục trả về giá trị. Mỗi biểu thức được tính ra một giá trị duy nhất, theo thứ tự thực hiện phép toán mà ngôn ngữ định nghĩa.</p>
      <p>Các toán tử số học của đề thi là <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> và <code>MOD</code>. Phép chia cho kết quả chính xác: ${c(M.EXPR.lines[0].slice(8, -1))} là ${c(M.EXPR.out[0])}. <code>a MOD b</code> là <b>phần dư</b> khi <code>a</code> chia cho <code>b</code> (với <code>a</code> ≥ 0 và <code>b</code> &gt; 0 là số nguyên).</p>
      <p>Hình đếm ${CL.a} bước quanh một mặt đồng hồ có ${CL.b} vị trí. Nó đi trọn ${Math.floor(CL.a / CL.b)} vòng và thêm ${CL.a % CL.b} bước: ${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} vòng, và kim dừng ở ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}.</p>
      ${pre(M.EXPR.lines)}
      <p>Thứ tự thực hiện phép toán là thứ tự trong toán học, với <code>MOD</code> cùng cấp với <code>*</code> và <code>/</code>, tính từ trái sang phải. Vậy dòng 3 là 3 * 4 = 12, rồi 12 MOD 5 = 2, rồi 2 + 2: nó hiển thị ${c(M.EXPR.out[2])}. Dấu ngoặc ở dòng 4 đổi nó thành 20 MOD 5, bằng ${c(M.EXPR.out[3])}. Chương trình hiển thị ${out(M.EXPR)}.</p>
      <p>Mã được đọc bởi con người cũng như máy tính: tên rõ ràng, cách trình bày và dấu ngoặc giúp các bước của thuật toán dễ theo dõi hơn.</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.a} bước quanh ${CL.b} vị trí`,
  },
  {
    kicker: '3.4', title: "Dây", sub: "phép nối chuỗi và chuỗi con",
    body: `
      <p class="lede"><b>Phép nối chuỗi</b> ghép hai hay nhiều chuỗi nối đuôi nhau để tạo một chuỗi mới. <b>Chuỗi con</b> là một phần của chuỗi có sẵn.</p>
      <p>Bảng tham khảo của đề thi không có thủ tục chuỗi riêng, nên câu hỏi dùng chuỗi sẽ mô tả những thủ tục mà nó dùng. Trang này dùng hai thủ tục, được định nghĩa như một câu hỏi như vậy sẽ định nghĩa:</p>
      <ul><li><code>concat(str1, str2)</code> trả về một chuỗi duy nhất: <code>str1</code> theo sau là <code>str2</code>.</li>
      <li><code>substring(str, start, length)</code> trả về <code>length</code> ký tự của <code>str</code> bắt đầu từ chỉ số <code>start</code> (ký tự đầu tiên ở chỉ số 1).</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> trở thành ${c(val(M.STR.vars.word))}. Các ký tự ${M.SUB.start} đến ${M.SUB.start + M.SUB.len - 1} của nó là chuỗi con: chương trình hiển thị ${out(M.STR)}.</p>
      <p>Phép nối giữ nguyên thứ tự của các đầu vào: <code>concat(second, first)</code> sẽ là ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}. Và cả hai thủ tục đều không thay đổi <code>first</code>, <code>second</code> hay <code>word</code>: mỗi thủ tục trả về một chuỗi mới.</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "Ghép lại, rồi tách ra",
  },
  {
    kicker: '3.5', title: "Biểu thức Boolean", sub: "đúng hoặc sai",
    body: `
      <p class="lede">Giá trị <b>Boolean</b> là <code>true</code> hoặc <code>false</code>.</p>
      <p>Các <b>toán tử quan hệ</b> <code>=</code>, <code>≠</code>, <code>&gt;</code>, <code>&lt;</code>, <code>≥</code> và <code>≤</code> so sánh hai biến, biểu thức hay giá trị, và cho ra một giá trị Boolean: <code>a = b</code> là <code>true</code> nếu <code>a</code> và <code>b</code> bằng nhau, và là <code>false</code> nếu không.</p>
      <p>Các <b>toán tử logic</b> kết hợp các giá trị Boolean. <code>NOT condition</code> đúng nếu điều kiện sai. <code>condition1 AND condition2</code> chỉ đúng nếu cả hai đúng. <code>condition1 OR condition2</code> đúng nếu một trong hai đúng, hoặc cả hai. Mỗi toán hạng là một biểu thức Boolean hoặc một giá trị Boolean đơn.</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>Trong một đất nước giả định, bạn phải ít nhất 16 tuổi để lái xe và ít nhất 18 tuổi để bầu cử. Hình kiểm tra các độ tuổi ${M.AGES.join(', ')}:</p>
      ${pre(M.BOOL_LINES)}
      <p>Chương trình hiển thị ${B0.map(b => c(b.out)).join(', ')} cho chúng: chỉ ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} có thể lái xe nhưng chưa được bầu cử. <code>INPUT()</code> nhận một giá trị từ người dùng.</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "So sánh thành biểu thức logic",
  },
  {
    kicker: '3.6–3.7', title: "Câu lệnh điều kiện", sub: "IF, ELSE, và cái này lồng trong cái kia",
    body: `
      <p class="lede"><b>Lựa chọn</b> quyết định phần nào của thuật toán chạy, dựa vào việc một điều kiện là đúng hay sai.</p>
      <p><b>Câu lệnh điều kiện</b> (câu lệnh if) thay đổi luồng điều khiển tuần tự. ${c('IF(condition)')} chạy khối của nó khi điều kiện là <code>true</code>, và không làm gì khi là <code>false</code>. Với <code>ELSE</code>, khối thứ nhất chạy khi điều kiện đúng và khối thứ hai chạy trong trường hợp còn lại: đúng một trong hai.</p>
      <p><b>Câu lệnh điều kiện lồng nhau</b> là các câu lệnh điều kiện nằm trong câu lệnh điều kiện. Ở đây <code>IF</code> thứ hai chỉ được xét khi điều kiện thứ nhất sai:</p>
      ${pre(M.COND_LINES)}
      <p>Hình đưa vào ${CN.map(x => x.temp).join(', ')}. ${CN[0].temp} lớn hơn 30: ${c('"' + CN[0].out + '"')}, và <code>ELSE</code> không bao giờ chạy. ${CN[1].temp} không qua phép kiểm tra thứ nhất và qua phép kiểm tra thứ hai: ${c('"' + CN[1].out + '"')}. ${CN[2].temp} không qua cả hai: ${c('"' + CN[2].out + '"')}.</p>
      <p>Thứ tự các phép kiểm tra rất quan trọng. Mỗi đầu vào đi theo một đường và hiển thị một từ; đọc các điều kiện từ trên xuống, như máy tính làm, sẽ cho ra kết quả.</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "Một giá trị, một đường đi",
  },
  {
    kicker: '3.8', title: "Phép lặp", sub: "REPEAT n TIMES và REPEAT UNTIL",
    body: `
      <p class="lede"><b>Phép lặp</b> là phần lặp lại của một thuật toán. Nó lặp một số lần định trước, hoặc cho đến khi một điều kiện được thoả.</p>
      <p>Các câu lệnh lặp thay đổi luồng điều khiển tuần tự bằng cách lặp lại một khối câu lệnh không hoặc nhiều lần. ${c("REPEAT n TIMES")} chạy khối của nó <code>n</code> lần. ${c("REPEAT UNTIL(condition)")} chạy khối của nó hết lần này đến lần khác cho đến khi điều kiện là <code>true</code>:</p>
      ${pre(M.ITER.lines)}
      <p>Vòng lặp thứ nhất nhân đôi <code>n</code> ba lần và chương trình hiển thị ${c(M.ITER.out[0])}. Vòng lặp thứ hai cứ nhân đôi cho đến khi <code>n</code> &gt; ${M.ITER_LIMIT}: nó kiểm tra điều kiện trước mỗi lượt, chạy thêm ${M.ITER.steps.filter(s => s.line === 8).length} lượt, và hiển thị ${c(M.ITER.out[1])}.</p>
      <p>Trong <code>REPEAT UNTIL</code>, điều kiện được kiểm tra <b>trước</b> mỗi lượt. Nếu nó đã đúng ngay từ đầu, khối không chạy lần nào. Nếu nó không bao giờ có thể thành đúng (ở đây, nếu vòng lặp nhân <code>n</code> với 1), vòng lặp không bao giờ kết thúc: một <b>vòng lặp vô hạn</b>.</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n nhân đôi, so với đường dừng",
  },
  {
    kicker: '3.9', title: "Phát triển thuật toán", sub: "cách khác nhau, cùng nhiệm vụ",
    body: `
      <p class="lede">Thuật toán có thể được viết theo nhiều cách mà vẫn hoàn thành cùng một nhiệm vụ. Và những thuật toán trông giống nhau có thể cho kết quả khác nhau.</p>
      <p>Hình chạy hai thuật toán cạnh nhau. Chúng có cùng các câu lệnh, chỉ đổi chỗ hai dòng. A cộng trước khi hiển thị, B hiển thị trước khi cộng: A hiển thị ${out(M.DEV_A)}, B hiển thị ${out(M.DEV_B)}.</p>
      <p>Một số câu lệnh điều kiện có thể được viết thành các biểu thức Boolean tương đương, và ngược lại. Cả hai đoạn này đặt <code>even</code> bằng việc <code>n</code> có chẵn hay không:</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>(Với <code>n</code> = ${evens.map(([n, a, b]) => `${n}, cả hai đều cho <code>${a}</code>${a === b ? '' : " và <code>" + b + '</code>'}`).join('; for ')}.)</p>
      <p>Có thể phát triển các thuật toán khác nhau để giải cùng một bài toán. Một thuật toán mới có thể đến từ một ý tưởng, từ việc kết hợp các thuật toán có sẵn, hoặc từ việc sửa đổi một thuật toán. Một số thuật toán có sẵn đáng biết: tìm giá trị lớn nhất hoặc nhỏ nhất của hai hay nhiều số; tính tổng hoặc trung bình; xác định một số nguyên có chia hết cho số nguyên khác hay không (<code>a MOD b = 0</code>); và tìm đường đi của robot qua một mê cung.</p>
      <p>Xây dựng từ các thuật toán đúng có sẵn tiết kiệm thời gian phát triển và kiểm thử, đồng thời giúp tìm lỗi dễ hơn: các phần đã được biết là hoạt động.</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "Đổi chỗ hai dòng, đầu ra khác nhau",
  },
  {
    kicker: '3.10', title: "Các thao tác trên danh sách", sub: "INSERT, APPEND, REMOVE, LENGTH",
    body: `
      <p class="lede">Bảng tham khảo của đề thi đưa ra một tập nhỏ các thao tác trên danh sách. INSERT và REMOVE dịch chuyển các phần tử sau chúng, nên các chỉ số luôn chạy 1, 2, 3 … không có khoảng trống.</p>
      ${tbl(['operation', "tác dụng"], [
        [c('aList[i]'), "phần tử ở chỉ số <code>i</code>"],
        [c("x ← aList[i]"), "gán phần tử ở chỉ số <code>i</code> cho <code>x</code>"],
        [c("aList[i] ← x"), "gán <code>x</code> cho phần tử ở chỉ số <code>i</code>"],
        [c('INSERT(aList, i, value)'), "dịch các phần tử ở chỉ số ≥ <code>i</code> sang phải, đặt <code>value</code> vào <code>i</code>; độ dài + 1"],
        [c('APPEND(aList, value)'), "đặt <code>value</code> vào cuối; độ dài + 1"],
        [c('REMOVE(aList, i)'), "xoá phần tử ở <code>i</code>, dịch các phần tử sau sang trái; độ dài − 1"],
        [c('LENGTH(aList)'), "số phần tử hiện có trong danh sách"],
      ])}
      ${pre(M.OPS.lines)}
      <p>Sau dòng 2 danh sách là ${c(val(M.OPS.steps[2].vars.pets))}, sau dòng 3 là ${c(val(M.OPS.steps[3].vars.pets))}, sau dòng 4 là ${c(val(M.OPS.steps[4].vars.pets))}. Chương trình hiển thị ${out(M.OPS)}: <code>"bird"</code> chuyển từ chỉ số 2 sang chỉ số 1 khi <code>"cat"</code> bị xoá.</p>
      <p>Mỗi ngôn ngữ cài đặt các thủ tục danh sách theo quy tắc cú pháp riêng; trong đề thi, chúng là những thủ tục này.</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "Các phần tử dịch chuyển dọc danh sách",
  },
  {
    kicker: '3.10', title: "Duyệt một danh sách", sub: "FOR EACH, và tìm kiếm tuần tự",
    body: `
      <p class="lede"><b>Phép duyệt</b> truy cập lần lượt các phần tử của một danh sách. <b>Duyệt toàn bộ</b> truy cập mọi phần tử; <b>duyệt một phần</b> chỉ truy cập một số phần tử.</p>
      <p>${c("FOR EACH item IN aList")} gán lần lượt từng phần tử của danh sách cho <code>item</code>, từ đầu đến cuối, và chạy khối của nó một lần cho mỗi phần tử. Đoạn này tìm giá trị lớn nhất:</p>
      ${pre(M.MAX.lines)}
      <p>Con trỏ của hình là <code>n</code>; <code>max</code> (xanh) giữ giá trị lớn nhất cho đến lúc này, và chỉ bị thay khi <code>n</code> lớn hơn. Chương trình hiển thị ${out(M.MAX)}. Cùng mẫu này tìm giá trị nhỏ nhất (với <code>&lt;</code>), hoặc tổng (cộng từng <code>n</code> vào một tổng), và trung bình (tổng chia cho <code>LENGTH</code>).</p>
      <p><b>Tìm kiếm tuần tự</b> (tìm kiếm tuần tự từng phần tử) kiểm tra từng phần tử theo thứ tự cho đến khi tìm thấy giá trị cần tìm hoặc đã kiểm tra hết. Đoạn này được viết như một phép duyệt toàn bộ, nên dù thế nào nó cũng kiểm tra hết:</p>
      ${pre(SEARCH)}
      <p>Câu lệnh lặp nào cũng có thể duyệt một danh sách: <code>REPEAT</code> với một chỉ số đếm từ 1 đến <code>LENGTH(aList)</code> cũng được, và có thể dừng giữa chừng.</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "Mỗi phần tử được ghé qua, giá trị lớn nhất được giữ lại",
  },
  {
    kicker: '3.11', title: "Tìm kiếm nhị phân", sub: "chia đôi, rồi lại chia đôi",
    body: `
      <p class="lede"><b>Tìm kiếm nhị phân</b> bắt đầu ở giữa một tập dữ liệu <b>đã sắp xếp</b> và loại bỏ một nửa của nó, rồi lặp lại trên nửa còn lại, cho đến khi tìm thấy giá trị hoặc đã loại bỏ hết.</p>
      <p>Hình tìm ${M.SORTED.length} số đã sắp xếp để tìm ${M.TARGET}. ${M.BIN.map((b, i) => `Lần kiểm tra ${i + 1}: phần giữa của những gì còn lại là ${b.v}${b.v === M.TARGET ? ", đã tìm thấy" : b.v < M.TARGET ? `, quá nhỏ, nên mọi thứ đến nó đều bị loại` : `, quá lớn, nên nó và mọi thứ sau nó đều bị loại`}`).join('. ')}. ${M.BIN.length} lần kiểm tra; một tìm kiếm tuần tự, từ đầu, sẽ mất ${M.LINEAR}.</p>
      <p>Nó chỉ hoạt động vì dữ liệu được <b>sắp xếp</b>: biết giá trị ở giữa quá nhỏ cho bạn biết cả nửa bên trái đều quá nhỏ. Với dữ liệu chưa sắp xếp, không thể dùng tìm kiếm nhị phân.</p>
      <p>Mỗi lần kiểm tra chia đôi phần còn lại, nên nhân đôi dữ liệu chỉ thêm một lần kiểm tra. Số lần kiểm tra nhiều nhất mà một lần tìm có thể cần:</p>
      ${tbl(["phần tử đã sắp xếp", "số lần kiểm tra nhiều nhất, tìm kiếm nhị phân", "số lần kiểm tra nhiều nhất, tìm kiếm tuần tự"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>Vì vậy tìm kiếm nhị phân thường hiệu quả hơn nhiều so với tìm kiếm tuần tự trên dữ liệu đã sắp xếp. (Một chương trình cụ thể cài đặt nó thế nào nằm ngoài khoá học; ý tưởng, điều kiện cần và việc đếm số lần kiểm tra thì nằm trong đó.)</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `Tìm ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: "Gọi thủ tục", sub: "đối số vào, một giá trị trả ra",
    body: `
      <p class="lede"><b>Thủ tục</b> là một nhóm chỉ dẫn lập trình có tên, có thể có tham số và giá trị trả về. Các ngôn ngữ cũng gọi chúng là phương thức hay hàm.</p>
      <p><b>Tham số</b> là các biến đầu vào của thủ tục. <b>Đối số</b> là các giá trị được đưa cho chúng khi gọi: trong ${c('rectArea(3, 4)')}, 3 được gán cho <code>w</code> và 4 cho <code>h</code>.</p>
      ${pre(M.CALL.lines)}
      <p>Một lời gọi <b>ngắt</b> chuỗi tuần tự: chương trình chạy các câu lệnh của thủ tục, rồi quyền điều khiển quay lại điểm ngay sau lời gọi. ${c('RETURN(expression)')} trả quyền điều khiển về ngay, cùng với giá trị của biểu thức; ${c("result ← procName(arg1, arg2)")} gán giá trị đó. Ở đây <code>a</code> trở thành ${val(M.CALL.vars.a)}, <code>b</code> trở thành ${val(M.CALL.vars.b)}, và chương trình hiển thị ${out(M.CALL)}.</p>
      <p>Một thủ tục có thể nhận không hoặc nhiều đối số. Bảng tham khảo còn cung cấp hai thủ tục: ${c('DISPLAY(expression)')} hiển thị giá trị theo sau là một dấu cách, và ${c('INPUT()')} nhận một giá trị từ người dùng rồi trả về nó.</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "Vào trong thủ tục rồi quay lại",
  },
  {
    kicker: '3.13', title: "Phát triển thủ tục", sub: "trừu tượng hoá thủ tục",
    body: `
      <p class="lede"><b>Trừu tượng hoá thủ tục</b> đặt tên cho một quy trình, để có thể dùng nó mà chỉ cần biết nó làm gì, không cần biết nó làm thế nào.</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} di chuyển robot <code>n</code> ô về phía trước. Nhờ <b>tham số</b>, một thủ tục phục vụ mọi khoảng cách: cùng đoạn mã đưa robot đi 3 ô, rồi 2 ô. Nếu không có nó, chương trình sẽ phải lặp lại vòng lặp mỗi lần, chỉ đổi số đếm. Trừu tượng hoá thủ tục rút ra những đặc điểm chung của đoạn mã như vậy để khái quát hoá nó, và việc tái sử dụng thay vì lặp lại giúp kiểm soát độ phức tạp. Robot kết thúc ở cột ${M.MOVEN.robot.x + 1}, hàng ${M.MOVEN.robot.y + 1}, quay mặt ${M.DIRNAME[M.MOVEN.robot.dir]}.</p>
      <p>Một bài toán lớn có thể được giải bằng cách giải các bài toán con nhỏ hơn, mỗi bài có thủ tục riêng. Chia chương trình thành các chương trình con riêng biệt gọi là <b>mô-đun hoá</b>, và các thủ tục được đặt tên tốt giúp mã dễ đọc hơn.</p>
      <p>Vì người gọi chỉ dựa vào điều thủ tục làm, bên trong của nó có thể được thay đổi (làm cho nhanh hơn, hiệu quả hơn, hoặc dùng ít bộ nhớ hơn) mà không cần báo cho ai dùng nó, miễn là điều nó làm không đổi.</p>
      <p>Một thủ tục được định nghĩa bằng ${c("PROCEDURE procName(parameter1, parameter2, …)")} và một khối; có ${c('RETURN(expression)')} bên trong thì nó trả về một giá trị. <code>RETURN</code> có thể xuất hiện ở bất kỳ đâu trong thủ tục, và trả về ngay.</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "Một thủ tục, hai khoảng cách",
  },
  {
    kicker: '3.14', title: "Thư viện và API", sub: "mã đã được viết sẵn",
    body: `
      <p class="lede"><b>Thư viện phần mềm</b> chứa các thủ tục có thể dùng để tạo chương trình mới. Thư viện giúp các chương trình phức tạp dễ viết hơn.</p>
      <p>Mã có sẵn có thể đến từ trong dự án (mã đã viết trước đó) hoặc từ bên ngoài (một thư viện do người khác viết). <b>API (giao diện lập trình ứng dụng)</b> là đặc tả cách các thủ tục của thư viện hoạt động và có thể được sử dụng: tên của chúng, chúng nhận gì và trả về gì. <b>Tài liệu</b> của nó là cách lập trình viên tìm hiểu hành vi đó.</p>
      <p>Trong hình, một thư viện giả định có tài liệu cho ba thủ tục:</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>Chương trình không bao giờ thấy mã của chúng, chỉ thấy tài liệu, và hiển thị ${out(M.LIB)}. Khi nó gọi một thủ tục, quyền điều khiển chạy bên trong thư viện (cuốn sách nhấc lên) và quay lại cùng một giá trị.</p>
      <p>Chọn đúng thủ tục thư viện (thủ tục có hành vi được ghi trong tài liệu phù hợp với nhiệm vụ) giúp bạn khỏi phải tự viết, và kiểm thử, đoạn mã đó.</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "Một chương trình và thư viện của nó",
  },
  {
    kicker: '3.15–3.16', title: "Giá trị ngẫu nhiên và mô phỏng", sub: "RANDOM, và các mô hình của thế giới",
    body: `
      <p class="lede">${c('RANDOM(a, b)')} trả về một số nguyên ngẫu nhiên từ <code>a</code> đến <code>b</code>, gồm cả hai đầu, mỗi giá trị có khả năng như nhau: <code>RANDOM(1, 3)</code> có thể trả về 1, 2 hoặc 3. Vì vậy mỗi lần chạy một chương trình dùng nó có thể cho kết quả khác nhau.</p>
      ${pre(M.DICE.lines)}
      <p>Hình gieo một con xúc xắc ${M.ROLLS} lần và đếm từng kết quả. Một lần chạy cho ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}: gần ${M.ROLLS / 6} mỗi mặt, nhưng không chính xác, và lần chạy thứ hai sẽ khác.</p>
      <p><b>Mô phỏng</b> là một phép trừu tượng hoá của một vật hay hiện tượng phức tạp hơn, được tạo ra cho một mục đích cụ thể. Nó biểu diễn trạng thái thay đổi của hiện tượng bằng các tập giá trị biến thiên, và bộ tạo số ngẫu nhiên có thể mô hình hoá sự biến thiên của thế giới thực.</p>
      <p>Xây dựng một mô phỏng nghĩa là bỏ bớt chi tiết và đơn giản hoá: một con xúc xắc mô phỏng không bao giờ bị mẻ, đứng trên cạnh hay lăn khỏi bàn. Những lựa chọn đưa gì vào hay bỏ gì ra như vậy có thể khiến mô phỏng có <b>thiên kiến</b>.</p>
      <p>Mô phỏng bắt chước các sự kiện thật để rút ra suy luận, mà không chịu ràng buộc của thế giới thực. Chúng hữu ích nhất khi một thí nghiệm thật là không thực tế: quá lớn, quá nhỏ, quá nhanh, quá chậm, quá tốn kém hoặc quá nguy hiểm. Chúng giúp hình thành và hoàn thiện các giả thuyết về điều chúng mô hình hoá.</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `${M.ROLLS} lần gieo RANDOM(1, 6)`,
  },
  {
    kicker: '3.17', title: "Hiệu quả của thuật toán", sub: "thời gian hợp lý và không hợp lý",
    body: `
      <p class="lede"><b>Bài toán</b> là mô tả tổng quát của một nhiệm vụ; một <b>thể hiện</b> thêm đầu vào cụ thể. Sắp xếp là một bài toán; sắp xếp danh sách (2, 3, 1, 7) là một thể hiện.</p>
      <p><b>Bài toán quyết định</b> có đáp án có hoặc không (có đường đi từ A đến B không?). <b>Bài toán tối ưu</b> đòi hỏi lời giải tốt nhất trong nhiều lời giải (đường đi ngắn nhất từ A đến B là gì?).</p>
      <p><b>Hiệu quả</b> ước lượng tài nguyên tính toán mà một thuật toán dùng, như một hàm của kích thước đầu vào. Một cách không hình thức, hãy đếm một câu lệnh hay một nhóm câu lệnh chạy bao nhiêu lần. Các thuật toán đúng khác nhau cho cùng một bài toán có thể có hiệu quả khác nhau, như tìm kiếm tuần tự và nhị phân.</p>
      ${tbl(["kích thước đầu vào <i>n</i>", ...M.GROW.map(g => `${g.name}: ${g.tex} bước`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>Các thuật toán có số bước tăng như một đa thức (hằng số, <i>n</i>, <i>n</i><sup>2</sup>, <i>n</i><sup>3</sup> …) chạy trong thời gian <b>hợp lý</b>. Tăng theo hàm mũ (2<sup><i>n</i></sup>) hay giai thừa là <b>không hợp lý</b>: mỗi mục thêm vào làm khối lượng việc nhân đôi, hoặc hơn thế.</p>
      <p>Một số bài toán không thể giải trong thời gian hợp lý, vì chưa biết thuật toán hiệu quả nào cho chúng. Tìm lộ trình ngắn nhất qua nhiều thành phố, ghé mỗi nơi một lần, là một bài toán như vậy: kiểm tra mọi lộ trình mất thời gian lâu một cách không hợp lý. Khi đó người ta tìm một lời giải gần đúng, dùng một <b>heuristic</b>: một cách tiếp cận cho lời giải không đảm bảo tối ưu, được dùng khi việc tìm lời giải tối ưu là không thực tế.</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "Số bước theo kích thước đầu vào",
  },
  {
    kicker: '3.18', title: "Bài toán không quyết định được", sub: "điều mà không thuật toán nào trả lời được",
    body: `
      <p class="lede"><b>Bài toán quyết định được</b> là bài toán quyết định mà một thuật toán có thể cho đáp án đúng với mọi đầu vào: “số này có chẵn không?” là một bài như vậy (<code>n MOD 2 = 0</code>).</p>
      <p><b>Bài toán không quyết định được</b> là bài toán mà không thể xây dựng thuật toán nào luôn cho đáp án có hoặc không đúng. Một số thể hiện của nó có thể giải được bằng thuật toán, nhưng không thuật toán nào giải được tất cả.</p>
      <p>Bài nổi tiếng nhất là <b>bài toán dừng</b>: cho một chương trình bất kỳ và đầu vào của nó, chương trình sẽ kết thúc hay chạy mãi? Với nhiều thể hiện, đáp án dễ thấy: ${c(M.HALT[0].name)} dừng, còn ${c("REPEAT UNTIL(false)")} mà không có gì có thể thay đổi nó thì không bao giờ dừng.</p>
      <p>Nhưng giả sử có một thủ tục <code>halts(prog, input)</code> luôn trả lời đúng. Khi đó có thể viết thủ tục này:</p>
      ${pre(CONTRARY)}
      <p>Hãy đưa cho <code>contrary</code> chính nó. Nếu <code>halts</code> nói nó dừng, nó lặp mãi; nếu <code>halts</code> nói nó chạy mãi, nó dừng ngay. Đáp án nào cũng sai, nên không thể có <code>halts</code> như vậy. Bộ quyết định trong hình xử lý được ba chương trình đầu và không thể trả lời chương trình thứ tư.</p>
      <p>(Xác định một bài toán cho trước có không quyết định được hay không nằm ngoài khoá học; biết rằng những bài toán như vậy tồn tại thì nằm trong đó.)</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "Một bộ quyết định không thể tồn tại",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["đầu ra cho đến lúc này", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "Chương trình: một vòng lặp REPEAT UNTIL bao quanh một IF/ELSE. Tuần tự, lựa chọn và phép lặp trong mười một dòng.", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["lần kiểm tra đích", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["lần rẽ trái", M.MAZE_TURNS]]; } },
  grid: { text: `Một lưới ${R.w} × ${R.h}: ô trống, ô bị chặn (xám) mà robot không được vào, và ô đích (xanh).`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "Robot: nó quay mặt theo hướng mũi nhọn của nó, tiến một ô về phía trước, hoặc quay 90° tại chỗ.", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `cột ${r.x + 1}, hàng ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "Chín câu lệnh, chạy theo thứ tự: ví dụ của chính CED, rồi một phép hoán đổi qua temp.", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "Mỗi biến giữ một giá trị tại một thời điểm: giá trị được gán gần đây nhất. Phép gán sao chép một giá trị vào.", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY hiển thị một giá trị theo sau là một dấu cách.", facts: () => [["đầu ra cuối cùng", M.VARS.text]] },
  listcode: { text: "Một danh sách, một bản sao của nó, một phần tử được đổi, rồi ba giá trị được hiển thị.", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "Danh sách scores: bốn phần tử ở chỉ số 1 đến 4.", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores được gán một bản sao, nên việc đổi scores[1] không làm nó thay đổi.", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "Những gì ba câu lệnh DISPLAY đã hiển thị.", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "Bốn biểu thức, mỗi biểu thức được hiển thị. MOD có cùng độ ưu tiên với * và /.", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `Một mặt đồng hồ có ${CL.b} vị trí, từ 0 đến ${CL.b - 1}. Đếm ${CL.a} bước từ 0 đưa kim tới ${CL.a} MOD ${CL.b}.`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["vòng trọn vẹn", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "Kim: một vị trí cho mỗi bước, về lại 0 sau mỗi vòng.", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "Hai chuỗi được ghép bằng concat, và bốn ký tự được lấy ra bằng substring.", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "Chuỗi là một dãy có thứ tự các ký tự, đánh chỉ số từ 1.", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "Những gì DISPLAY đã hiển thị.", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "Hai biểu thức quan hệ, mỗi biểu thức là một Boolean, kết hợp bằng NOT và AND.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "Biểu thức dưới dạng các cổng: mỗi phép so sánh cho true hoặc false; NOT đảo một giá trị; AND cần cả hai.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "Sáng lên khi cả biểu thức đúng.", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "Một IF/ELSE có IF/ELSE thứ hai lồng trong ELSE của nó.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "Cùng chương trình đó dưới dạng lưu đồ: mỗi hình thoi là một điều kiện, mỗi hình chữ nhật là một kết quả.", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "Giá trị đầu vào, đi theo một đường mà các điều kiện của nó chọn.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "Chạy đúng một trong ba câu lệnh DISPLAY.", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "Một vòng lặp chạy ba lần, rồi một vòng lặp chạy cho đến khi điều kiện của nó đúng.", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "Biến n, dưới dạng một cột: nó nhân đôi ở mỗi lượt.", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `Điều kiện dừng: vòng lặp thứ hai kết thúc khi n > ${M.ITER_LIMIT}, được kiểm tra trước mỗi lượt.`, facts: () => [["lượt của vòng lặp thứ hai", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "n sau mỗi vòng lặp.", facts: () => [['output', M.ITER.text]] },
  deva: { text: "Thuật toán A cộng 2 vào x, rồi hiển thị nó.", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "Thuật toán B hiển thị x, rồi cộng 2. Cùng câu lệnh, thứ tự khác.", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "x trong thuật toán A.", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "x trong thuật toán B.", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "Đầu ra của A.", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "Đầu ra của B.", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "Một danh sách được tạo, thay đổi bằng INSERT, APPEND và REMOVE, rồi được đọc.", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "Các phần tử dịch chuyển để chỉ số luôn chạy từ 1 đến LENGTH(pets).", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "Những gì DISPLAY đã hiển thị.", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "Một phép duyệt toàn bộ: mỗi phần tử được so với giá trị lớn nhất cho đến lúc này.", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "Danh sách đang được duyệt, từ phần tử đầu đến cuối.", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n lần lượt nhận từng phần tử; max giữ giá trị lớn nhất đã thấy.", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums: phần tử mà n đang giữ.", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "Giá trị lớn nhất.", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "Tìm kiếm nhị phân cần dữ liệu đã sắp xếp: khi đó một phép so sánh loại bỏ một nửa.", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["tìm thấy ở chỉ số", lastBin.mid]] },
  middle: { text: "Phần giữa của những gì còn lại, được so với giá trị cần tìm.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["chỉ số giữa", b.mid], ['value', b.v]]; } },
  inplay: { text: "Phần của danh sách vẫn có thể chứa giá trị cần tìm.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["phần tử còn lại", b.hi - b.lo + 1]]; } },
  callcode: { text: "Một thủ tục được định nghĩa một lần và gọi hai lần; giá trị của mỗi lời gọi được gán cho một biến.", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "Bên trong thủ tục: tham số w và h giữ các đối số; RETURN gửi result trở lại.", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "chưa có"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n): REPEAT n TIMES MOVE_FORWARD(). Được gọi với 3, rồi với 2.", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `Một lưới ${R2.w} × ${R2.h}; các ô bị chặn màu xám.`, facts: () => [['start', `cột ${R2.x + 1}, hàng ${R2.y + 1}, hướng ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "Robot, được di chuyển bởi hai lời gọi cùng một thủ tục.", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `cột ${r.x + 1}, hàng ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "Chương trình: một danh sách, hai lời gọi thư viện.", facts: () => [['output', M.LIB.text]] },
  temps: { text: "Danh sách được truyền cho mỗi thủ tục thư viện làm đối số.", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "Thư viện: các thủ tục được biết qua API của chúng (tên, đầu vào, giá trị trả về), mã của chúng khuất tầm nhìn.", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "Các giá trị thư viện trả về, được hiển thị.", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `Một danh sách sáu số đếm, và ${M.ROLLS} lần gieo, mỗi lần cộng 1 vào số đếm của nó.`, facts: s => [["số lần gieo cho đến lúc này", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6): một số nguyên từ 1 đến 6, mỗi số có khả năng như nhau.", facts: s => [["lần gieo này", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] là số lần k xuất hiện.", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `Về lâu dài mỗi số xuất hiện khoảng ${M.ROLLS} ÷ 6 lần trong ${M.ROLLS} lần gieo; mỗi lần chạy riêng lẻ có thể khác.`, facts: () => [["kỳ vọng mỗi số", M.ROLLS / 6]] },
  grow0: { text: "Kiểm tra mỗi phần tử một lần: số bước tăng tỉ lệ với n. Đa thức: hợp lý.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "So sánh từng phần tử với từng phần tử: n² bước. Đa thức: hợp lý.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "Thử mọi tập con: 2ⁿ bước, nhân đôi với mỗi phần tử thêm vào. Hàm mũ: không hợp lý.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "Một thủ tục sẽ trả lời “chương trình này có dừng với đầu vào này không?” cho mọi chương trình. Không thể có thủ tục nào như vậy.", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "không đáp án nào đúng" : h.halts ? 'halts' : "chạy mãi"]]; } },
  belt: { text: "Các thể hiện của bài toán dừng: một số quyết định được riêng lẻ, nhưng không một thuật toán nào quyết định được tất cả.", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "không có đáp án đúng" : h.halts ? 'halts' : "chạy mãi"]) },
};
