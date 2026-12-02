// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Sử dụng đối tượng và phương thức", sub: "giá trị, tham chiếu và các phương thức sử dụng chúng",
    body: `
      <p class="lede">Biến là một chiếc hộp có tên trong bộ nhớ. Biến <b>nguyên thủy</b> giữ giá trị của nó; biến <b>tham chiếu</b> giữ vị trí của một <b>đối tượng</b>.</p>
      ${pre(R.lines, ['', `copy có ${R.score} riêng của nó`, `score vẫn là ${R.score}`, "một tham chiếu", "cùng một tham chiếu"])}
      <p>Hình chạy các dòng này. ${code("copy = score")} sao chép giá trị ${R.score} vào một hộp thứ hai, nên khi ${code('copy')} trở thành ${R.later}, ${code('score')} không bị ảnh hưởng. ${code('name')} không chứa ký tự nào cả: hộp của nó chứa một mũi tên (màu đỏ) tới một đối tượng String được tạo ở nơi khác trong bộ nhớ. ${code("other = name")} sao chép mũi tên, không phải đối tượng: hai mũi tên, một đối tượng.</p>
      <p>Sự khác biệt đó xuyên suốt Java và xuyên suốt chương này: một biến giữ gì, một phương thức được trao và trả lại gì, ${code('new')} tạo ra gì, và vì sao một String không bao giờ thay đổi sau khi đã tồn tại.</p>
      <p>Chương này là Đơn vị 1 của AP Computer Science A, <b>Sử dụng đối tượng và phương thức</b>, chiếm 15–25% điểm trắc nghiệm: biên dịch và lỗi (1.1), kiểu, biểu thức và phép gán (1.2–1.6), thư viện, tài liệu và phương thức (1.7–1.11), đối tượng và cách tạo chúng (1.12–1.14) và String (1.15). 42 câu trắc nghiệm của bài thi đi kèm Java Quick Reference (tài liệu tham khảo nhanh về Java), liệt kê mọi phương thức thư viện có thể được dùng; câu tự luận đầu tiên gọi các phương thức của String.</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "Một kiểu nguyên thủy và một tham chiếu",
  },
  {
    kicker: '1.1', title: "Thuật toán, chương trình và trình biên dịch", sub: "và ba loại lỗi",
    body: `
      <p class="lede"><b>Thuật toán</b> là quy trình từng bước để hoàn thành một nhiệm vụ hoặc giải một bài toán. Nó có thể được viết bằng lời, vẽ thành sơ đồ, hoặc viết thành chương trình.</p>
      <p><b>Tuần tự</b> đặt các bước theo thứ tự, và chúng chạy từng bước một: một phương thức Java chạy các câu lệnh từ trên xuống dưới trừ khi có điều gì đó thay đổi luồng chạy.</p>
      <p>Có thể viết mã trong bất kỳ trình soạn thảo văn bản nào, nhưng đa số lập trình viên dùng <b>môi trường phát triển tích hợp</b> (IDE), có sẵn công cụ để viết, biên dịch và chạy mã. <b>Trình biên dịch</b> kiểm tra mã nguồn để tìm một số lỗi và dịch nó; trình biên dịch của Java tạo ra bytecode, do Máy ảo Java (JVM) chạy. Các lỗi mà trình biên dịch tìm thấy phải được sửa thì chương trình mới chạy được.</p>
      <p>Hình đưa ba chương trình đi qua chuỗi này, mỗi chương trình có một loại lỗi.</p>
      ${pre(syn.lines, ["thiếu ;"])}
      <p><b>Lỗi cú pháp</b> vi phạm quy tắc của ngôn ngữ. Trình biên dịch tìm ra nó (${code(syn.msg)}) và không có gì được chạy.</p>
      ${pre(exc.lines)}
      <p><b>Lỗi thời gian chạy</b> xảy ra trong lúc chương trình chạy, và thường kết thúc chương trình một cách bất thường. Đây là một <b>ngoại lệ</b> (exception): lỗi mà trình biên dịch không phát hiện, làm gián đoạn luồng thực thi bình thường (${code(exc.msg)}).</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p><b>Lỗi logic</b> vẫn biên dịch và chạy, nhưng hoạt động sai: trung bình của ${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')} phải là ${lgc.want}. Chỉ có <b>kiểm thử</b> với dữ liệu cụ thể, rồi so sánh với kết quả mong đợi, mới phát hiện ra nó. (Vì sao nó in ${lgc.out}: trang 1.3.)</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "Biên dịch, rồi chạy",
  },
  {
    kicker: '1.2', title: "Biến và kiểu dữ liệu", sub: "int, double, boolean và tham chiếu",
    body: `
      <p class="lede"><b>Kiểu dữ liệu</b> là một tập giá trị cùng các phép toán trên chúng. Mỗi kiểu là kiểu <b>nguyên thủy</b> hoặc kiểu <b>tham chiếu</b>.</p>
      <p>Chương trình học dùng ba kiểu nguyên thủy, cho số và giá trị Boolean:</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "số thực", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> hoặc <code>false</code>", "<code>true</code>"]])}
      <p>Java có năm kiểu nguyên thủy khác (<code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>char</code>); chúng nằm ngoài chương trình học và bài thi. Mọi thứ không phải kiểu nguyên thủy, như String, là một đối tượng, và kiểu của nó là <b>kiểu tham chiếu</b>.</p>
      <p><b>Biến</b> là một vị trí lưu trữ giữ một giá trị, giá trị này có thể thay đổi trong lúc chương trình chạy. Mỗi biến có một <b>tên</b> và một <b>kiểu</b>, và biến thuộc kiểu nguyên thủy giữ giá trị của kiểu đó.</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "không biên dịch được" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>Một int vừa với một double: ${code("double w = 7;")} lưu ${M.TYPES[3].stored}. Một double không vừa với một int, nên ${code("int m = 2.5;")} là lỗi biên dịch: <i>${M.TYPE_ERR}</i>.</p>
      <p>Chọn kiểu theo những gì giá trị có thể là: số học sinh là <code>int</code>, giá tiền hay giá trị trung bình là <code>double</code>, đèn bật hay tắt là <code>boolean</code>.</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "Các biến có kiểu",
  },
  {
    kicker: '1.3', title: "Đầu ra và chuỗi hằng", sub: "print, println và chuỗi thoát",
    body: `
      <p class="lede"><code>System.out.print</code> và <code>System.out.println</code> hiển thị thông tin trên màn hình. <code>println</code> sau đó đưa con trỏ xuống dòng mới; <code>print</code> để con trỏ ở yên.</p>
      <p><b>Hằng</b> (literal) là cách biểu diễn trong mã của một giá trị cố định: <code>7</code>, <code>2.5</code>, <code>true</code>. <b>Chuỗi hằng</b> là một dãy ký tự đặt trong dấu nháy kép: <code>"CSA"</code>.</p>
      <p>Một số ký tự không thể gõ trực tiếp bên trong dấu nháy. <b>Chuỗi thoát</b> bắt đầu bằng dấu gạch chéo ngược và có ý nghĩa đặc biệt. Chương trình học dùng ba chuỗi:</p>
      ${tbl(["chuỗi thoát", 'means'], [['<code>\\"</code>', "một dấu nháy kép"], ['<code>\\\\</code>', "một dấu gạch chéo ngược"], ["<code>\\n</code>", "một ký tự xuống dòng"]])}
      ${pre(M.PRINT)}
      <p>Khi đó bảng điều khiển hiển thị (hình gõ ra từng chữ):</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p><code>print</code> đầu tiên để con trỏ sau <code>AP </code>, nên <code>CSA</code> nằm trên cùng dòng. Ở dòng cuối, <code>\\\\</code> in một dấu gạch chéo ngược và <code>\\n</code> bắt đầu một dòng mới ở giữa chuỗi.</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "Bảng điều khiển",
  },
  {
    kicker: '1.3', title: "Biểu thức số học", sub: "phép chia int, phần dư và thứ tự ưu tiên",
    body: `
      <p class="lede">Biểu thức số học kết hợp các giá trị số, biến và các toán tử <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> và <code>%</code>. Hai giá trị <code>int</code> cho một <code>int</code>; có ít nhất một <code>double</code> thì cho một <code>double</code>.</p>
      ${pre(A.lines, A.out)}
      <p>Chia hai số int chỉ giữ lại <b>phần nguyên</b> của thương: ${A.a} khối tạo thành ${A.q} nhóm đầy đủ, mỗi nhóm ${A.b}. <b>Toán tử lấy phần dư</b> <code>%</code> cho phần còn lại: ${A.r}. Khi có một double trong phép chia, kết quả chính là thương, ${A.out[2]}. (Chương trình học chỉ dùng <code>%</code> với <code>a ≥ 0</code> và <code>b &gt; 0</code>.)</p>
      <p><b>Thứ tự ưu tiên</b>: <code>*</code>, <code>/</code> và <code>%</code> được áp dụng trước <code>+</code> và <code>-</code>; các toán tử cùng độ ưu tiên đi từ trái sang phải; dấu ngoặc đơn thay đổi cách nhóm. Trình biên dịch nhóm các giá trị với toán tử của chúng theo cách này tại thời điểm biên dịch.</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>Trong <code>1 / 2 * 4.0</code>, <code>1 / 2</code> là phép chia int và đã bằng ${M.idiv(1, 2)} trước khi double xuất hiện.</p>
      <p>Chia một int cho số int không sẽ ném ra <b>ArithmeticException</b> khi dòng đó chạy. (Chia cho không bằng double, và các giá trị double đặc biệt mà nó tạo ra, nằm ngoài chương trình học.)</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "Mười bảy chia cho năm",
  },
  {
    kicker: '1.4', title: "Câu lệnh gán và đầu vào", sub: "vế phải, lưu vào vế trái",
    body: `
      <p class="lede"><b>Toán tử gán</b> <code>=</code> tính biểu thức ở bên phải thành một giá trị duy nhất và lưu nó vào biến ở bên trái.</p>
      <p>Một biến phải được gán giá trị trước khi dùng trong biểu thức, và giá trị đó phải có kiểu tương thích. Lần gán đầu tiên <b>khởi tạo</b> nó. Mỗi lần gán sau thay giá trị: giá trị cũ mất đi.</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>Đó là lý do hoán đổi hai biến cần một biến thứ ba. Nếu không có <code>temp</code>, <code>a = b</code> sẽ huỷ ${M.SWAP.a} của a trước khi b kịp nhận nó. Hình chuyển từng bản sao từ hộp này sang hộp kia: nguồn vẫn giữ giá trị của nó.</p>
      <p>Khi chương trình chạy, một biểu thức được tính thành một giá trị, và giá trị đó có một kiểu: <code>a + b</code> là một <code>int</code>, <code>a + 0.5</code> là một <code>double</code>. Một câu lệnh như <code>count = count + 1</code> không phải là một phương trình; nó đọc count, cộng 1, rồi lưu kết quả trở lại.</p>
      <p>Một biến tham chiếu có thể được gán một đối tượng mới hoặc <code>null</code>. Hằng <b><code>null</code></b> nghĩa là tham chiếu không gắn với đối tượng nào.</p>
      <p>Phép gán bên trong biểu thức, như <code>a = b = 4;</code>, nằm ngoài chương trình học.</p>
      <p><b>Đầu vào</b> có thể là xúc giác, âm thanh, hình ảnh hoặc văn bản. Lớp <code>Scanner</code> là một cách đọc văn bản gõ từ bàn phím; bài thi không kiểm tra dạng đầu vào cụ thể nào của người dùng.</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "Một phép hoán đổi",
  },
  {
    kicker: '1.5', title: "Ép kiểu", sub: "cắt bỏ, mở rộng và làm tròn",
    body: `
      <p class="lede">Các toán tử ép kiểu <code>(int)</code> và <code>(double)</code> chuyển một giá trị từ kiểu nguyên thủy này sang kiểu kia.</p>
      <p>Ép một double sang int là <b>cắt bỏ</b>: các chữ số sau dấu thập phân bị bỏ đi, nên giá trị dịch về phía không, bất kể dấu của nó.</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>Phép ép kiểu áp dụng cho giá trị ngay sau nó. <code>(double) 7 / 2</code> ép 7, rồi chia như các double; <code>(double) (7 / 2)</code> thực hiện phép chia int trước rồi ép kết quả của nó, ${M.CASTEX[4][1]}.</p>
      <p>Một số đoạn mã <b>mở rộng</b> int thành double một cách tự động: trong <code>1 + 2.5</code>, và khi một int được lưu vào biến double (trang 1.2).</p>
      <p>Để <b>làm tròn</b> một double tới số nguyên gần nhất, dịch nó nửa đơn vị ra xa số không rồi cắt bỏ: <code>(int) (x + 0.5)</code> với <code>x</code> không âm, <code>(int) (x - 0.5)</code> với <code>x</code> âm.</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>Hình ép từng giá trị này: màu đỏ cắt bỏ về phía không; màu xanh dịch nửa đơn vị rồi cắt bỏ.</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "Cắt bỏ và làm tròn",
  },
  {
    kicker: '1.5', title: "Phạm vi của biến", sub: "tràn số nguyên và lỗi làm tròn",
    body: `
      <p class="lede">Một <code>int</code> được lưu trong một lượng bộ nhớ cố định, ${M.INT.bytes} byte, nên nó có một phạm vi: từ <code>Integer.MIN_VALUE</code> đến <code>Integer.MAX_VALUE</code>, tính cả hai đầu.</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n là ${M.ovfAfter(k)}`))}
      <p>Nếu một biểu thức có giá trị int nằm ngoài phạm vi thì xảy ra <b>tràn số nguyên</b>. Kết quả là một int nằm trong phạm vi, nhưng không phải giá trị mong đợi: vượt <code>MAX_VALUE</code> một đơn vị là <code>MIN_VALUE</code>. Hình vẽ các int thành một vòng tròn (không theo tỉ lệ) với mối nối ở trên cùng. Không có thông báo lỗi nào; chương trình cứ tiếp tục với con số sai.</p>
      <p>Double có giới hạn khác. Một double cũng được lưu trong lượng bộ nhớ cố định, nên kết quả chính xác hơn mức nó chứa được sẽ được làm tròn tới giá trị gần nhất mà nó biểu diễn được: đó là <b>lỗi làm tròn</b>.</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>Cả ${M.ROUNDOFF.a} lẫn ${M.ROUNDOFF.b} đều không có dạng nhị phân chính xác, và các sai số nhỏ lộ ra trong tổng. Để tránh lỗi làm tròn, hãy dùng giá trị int khi có thể: đếm tiền bằng xu, không phải bằng đô la. (Các kiểu thập phân đặc biệt để tránh nó nằm ngoài chương trình học.)</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "Vòng tròn int",
  },
  {
    kicker: '1.6', title: "Toán tử gán phức hợp", sub: "+=, −=, *=, /=, %=, ++ và −−",
    body: `
      <p class="lede"><b>Toán tử gán phức hợp</b> thực hiện phép tính số học giữa giá trị của biến và giá trị bên phải, rồi gán kết quả cho biến.</p>
      <p><code>score += 5</code> làm đúng điều <code>score = score + 5</code> làm. Điều tương tự đúng với <code>-=</code>, <code>*=</code>, <code>/=</code> và <code>%=</code>; <code>/=</code> trên một int là phép chia int.</p>
      <p>Toán tử <b>tăng sau</b> <code>++</code> cộng 1 vào một biến số và lưu lại; toán tử <b>giảm sau</b> <code>--</code> trừ 1.</p>
      ${pre(C.lines, C.vals.map(v => `score là ${v}`))}
      <p>Hình chạy các dòng và giữ từng giá trị trên một dải băng. Hãy lần theo trên giấy theo cách tương tự: một dòng, một giá trị mới.</p>
      <p>Dạng tiền tố (<code>++x</code>) và phép tăng bên trong biểu thức khác (<code>arr[x++]</code>) nằm ngoài chương trình học.</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "Một biến, nhiều phép gán",
  },
  {
    kicker: '1.7–1.8', title: "Thư viện, API và chú thích", sub: "dùng các lớp mà bạn không tự viết",
    body: `
      <p class="lede"><b>Thư viện</b> là một tập hợp các lớp. Đặc tả <b>giao diện lập trình ứng dụng</b> (API) cho lập trình viên biết cách dùng chúng.</p>
      <p><b>Lớp</b> định nghĩa một kiểu tham chiếu. Các lớp trong thư viện được nhóm thành các <b>gói</b>: String và Math nằm trong <code>java.lang</code>, Scanner và ArrayList nằm trong <code>java.util</code>. Có thể dùng các lớp có sẵn để tạo đối tượng mà không cần xem mã của chúng; tài liệu của chúng khiến chúng dùng được.</p>
      <p><b>Thuộc tính</b> của một lớp là dữ liệu liên quan đến nó, được lưu trong các biến: các ký tự của một String. <b>Hành vi</b> của nó là những gì các thể hiện của nó có thể làm, hoặc có thể được làm với chúng, và được định nghĩa bởi các <b>phương thức</b>: <code>length()</code>, <code>substring</code>.</p>
      <p><b>Chú thích</b> giải thích mã cho lập trình viên ban đầu và cho người khác. Trình biên dịch bỏ qua chúng và chúng không bao giờ được chạy. Java có ba loại:</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   over several lines */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>Hình lấy String xuống khỏi kệ và mở tài liệu của nó cho <code>substring</code>.</p>
      <p><b>Điều kiện tiên quyết</b> (precondition) phải đúng ngay trước khi một phương thức chạy thì nó mới hoạt động như mong đợi. Phương thức không được kỳ vọng sẽ kiểm tra nó: gọi <code>substring</code> với <code>to</code> vượt quá phần cuối là vi phạm điều kiện tiên quyết, và kết quả là một ngoại lệ, không phải một câu trả lời lịch sự.</p>
      <p><b>Điều kiện hậu</b> (postcondition) phải luôn đúng sau khi phương thức chạy. Nó mô tả kết quả: giá trị được trả về, hoặc giá trị các thuộc tính của đối tượng sau đó.</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "Thư viện và tài liệu của nó",
  },
  {
    kicker: '1.9', title: "Chữ ký phương thức", sub: "tham số, đối số, giá trị trả về",
    body: `
      <p class="lede"><b>Phương thức</b> là một khối mã có tên, chỉ chạy khi nó được gọi. <b>Khối</b> là bất kỳ đoạn mã nào trong dấu ngoặc nhọn.</p>
      <p><b>Trừu tượng hoá thủ tục</b>: bạn có thể dùng một phương thức khi biết nó làm gì mà không cần biết nó được viết thế nào. Phần đầu của nó cho bạn biết điều bạn cần:</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p><b>Tham số</b> là một biến được khai báo trong phần đầu (<code>base</code>, <code>exponent</code>), dùng bên trong phương thức. <b>Chữ ký phương thức</b> là tên phương thức và danh sách có thứ tự các kiểu tham số: <code>pow(double, double)</code>. Phương thức không có tham số thì có danh sách rỗng: <code>length()</code>.</p>
      <p><b>Đối số</b> là một giá trị được truyền vào khi phương thức được gọi. Đối số phải khớp với tham số về số lượng và thứ tự. Chúng được truyền <b>theo giá trị</b>: mỗi tham số bắt đầu là một bản sao của đối số của nó. Trong hình, ${P.base} và ${P.exp} trở thành các bản sao ${P.args[0]} và ${P.args[1]}.</p>
      ${pre(P.lines, ['', P.r])}
      <p>Phương thức <b>không void</b> trả về một giá trị thuộc kiểu trả về của nó; để dùng giá trị đó, hãy lưu vào một biến hoặc dùng trong một biểu thức. Phương thức <b>void</b> không trả về gì, nên không thể là một phần của biểu thức: <code>int x = System.out.println(5);</code> không biên dịch được.</p>
      <p>Các phương thức được <b>nạp chồng</b> (overload) khi nhiều phương thức có cùng tên và khác chữ ký: <code>Math.abs(int)</code> và <code>Math.abs(double)</code>. Các đối số quyết định phương thức nào chạy.</p>
      <p>Một lời gọi làm gián đoạn dãy câu lệnh: các câu lệnh của phương thức chạy trước, và khi câu cuối cùng (hoặc một <code>return</code>) đã chạy, quyền điều khiển quay lại ngay sau lời gọi.</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "Phương thức như một cỗ máy",
  },
  {
    kicker: '1.10–1.11', title: "Phương thức lớp và lớp Math", sub: "phương thức static, và Math.random()",
    body: `
      <p class="lede"><b>Phương thức lớp</b> thuộc về lớp, không thuộc về đối tượng nào. Phần đầu của chúng có từ khoá <code>static</code>, và chúng được gọi bằng tên lớp và toán tử dấu chấm: <code>Math.sqrt(2.0)</code>. Bên trong lớp định nghĩa chúng, có thể bỏ tên lớp.</p>
      <p>Lớp <b>Math</b> nằm trong <code>java.lang</code>, nên dùng được mà không cần import, và nó chỉ có phương thức lớp. Java Quick Reference liệt kê năm phương thức:</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "giá trị tuyệt đối của một int"], ["<code>static double abs(double x)</code>", "giá trị tuyệt đối của một double"], ["<code>static double pow(double base, double exponent)</code>", "base luỹ thừa exponent"], ["<code>static double sqrt(double x)</code>", "căn bậc hai không âm"], ["<code>static double random()</code>", "một double ≥ 0.0 và &lt; 1.0"]])}
      <p>Khoảng giá trị của <code>Math.random()</code> gồm 0.0 (đầu mút <b>được bao gồm</b>) và loại 1.0 (đầu mút <b>bị loại</b>). Phép tính số học và ép kiểu đưa nó về khoảng bạn muốn:</p>
      ${pre([RD.line])}
      <p>Hình làm từng bước. <code>* ${RD.n}</code> kéo giãn [0.0, 1.0) thành [0.0, ${RD.n}.0). <code>(int)</code> cắt bỏ từng phần thành 0, 1, …, ${RD.n - 1}: ${RD.n} phần bằng nhau, nên có ${RD.n} giá trị khả năng như nhau. <code>+ ${RD.lo}</code> dịch chúng thành ${RD.lo}, …, ${RD.lo + RD.n - 1}. Tổng quát, <code>(int) (Math.random() * count) + low</code> cho một trong <code>count</code> số int bắt đầu từ <code>low</code>.</p>
      <p>${RD.k} lần tung của nó cho kết quả ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}: khả năng như nhau không có nghĩa là số lần như nhau trong một chuỗi ngắn.</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random(), co giãn và dịch chuyển",
  },
  {
    kicker: '1.12', title: "Đối tượng: các thể hiện của lớp", sub: "bản thiết kế và những gì nó tạo ra",
    body: `
      <p class="lede"><b>Lớp</b> là sự triển khai chính thức, hay bản thiết kế, của các thuộc tính và hành vi của một đối tượng. <b>Đối tượng</b> là một <b>thể hiện</b> cụ thể của một lớp, với các giá trị riêng cho những thuộc tính đó.</p>
      <p>Hình dùng một lớp giả định, Book, có hai thuộc tính (tên sách và số trang) và hai hành vi (<code>getTitle()</code> và <code>getPages()</code>). Mỗi Book đúc ra từ nó có tên sách và số trang riêng: ${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}.</p>
      <p>Các lớp liên quan có thể dùng chung thuộc tính và hành vi bằng cách đặt chúng trong một lớp, gọi là <b>lớp cha</b>. Các lớp mở rộng nó, tức <b>lớp con</b>, tận dụng các thuộc tính và hành vi đó mà không phải viết lại: đây là quan hệ <b>kế thừa</b>. (Thiết kế và viết kế thừa nằm ngoài chương trình học.)</p>
      <p>Mọi lớp trong Java đều là lớp con của lớp <b>Object</b>, nên mọi đối tượng đều có các phương thức như <code>toString()</code> và <code>equals</code>.</p>
      <p>Một biến thuộc kiểu tham chiếu giữ một <b>tham chiếu đối tượng</b>, có thể hình dung là địa chỉ bộ nhớ của đối tượng: mũi tên trong các hình, chứ không phải chính đối tượng.</p>
      ${pre(["Book b;", "String s;"], ["b có thể giữ tham chiếu tới một Book", "s có thể giữ tham chiếu tới một String"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "Một lớp và các đối tượng của nó",
  },
  {
    kicker: '1.13', title: "Tạo đối tượng và lưu trữ", sub: "new, hàm khởi tạo và null",
    body: `
      <p class="lede">Một đối tượng được tạo bằng từ khoá <b><code>new</code></b> theo sau là lời gọi một trong các <b>hàm khởi tạo</b> của lớp.</p>
      <p>Hàm khởi tạo có cùng tên với lớp của nó. <b>Chữ ký</b> của nó là tên đó cùng danh sách có thứ tự các kiểu tham số; phần đầu của nó liệt kê kiểu và tên của các tham số. Tài liệu của Book giả định liệt kê:</p>
      ${pre(M.BOOK_DOC)}
      <p>Hai hàm khởi tạo có chữ ký khác nhau: các hàm khởi tạo được <b>nạp chồng</b>, và các đối số quyết định hàm nào được gọi. <code>new Book("${B0.title}")</code> gọi hàm thứ hai.</p>
      ${pre(M.NEWOBJ)}
      <p>Hình chạy dòng đầu theo thứ tự: <code>new</code> cấp bộ nhớ cho một Book; hàm khởi tạo chạy, các tham số của nó đặt giá trị ban đầu của các thuộc tính; rồi tham chiếu tới đối tượng mới được lưu vào <code>b</code>. Giống như lời gọi phương thức, lời gọi hàm khởi tạo làm gián đoạn dãy câu lệnh, và quyền điều khiển quay lại ngay sau lời gọi khi câu lệnh cuối cùng của nó đã chạy.</p>
      <p>Đối số của hàm khởi tạo phải tương thích với các kiểu tham số về số lượng và thứ tự, và được truyền theo giá trị: <code>new Book(${B0.pages}, "${B0.title}")</code> không biên dịch được, vì không có hàm khởi tạo nào nhận một int rồi một String.</p>
      <p>Một biến thuộc kiểu tham chiếu giữ một tham chiếu đối tượng hoặc, nếu không có đối tượng, giữ <code>null</code>: <code>c</code> không trỏ tới gì.</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "Gọi phương thức thể hiện", sub: "toán tử dấu chấm, và null",
    body: `
      <p class="lede"><b>Phương thức thể hiện</b> được gọi trên một đối tượng của lớp, bằng tên đối tượng, toán tử dấu chấm và phương thức: <code>b.getPages()</code>.</p>
      ${pre(M.CALL, [`p là ${B0.pages}`, 'NullPointerException'])}
      <p>Lời gọi đi theo tham chiếu trong <code>b</code> tới đối tượng của nó, chạy <code>getPages()</code> trên đối tượng đó, và int mà nó trả về (${B0.pages}) được lưu vào <code>p</code>. Một đối tượng Book khác sẽ trả lời bằng số trang riêng của nó.</p>
      <p><code>c</code> là <code>null</code>: không có đối tượng nào để đi theo mũi tên tới. Gọi một phương thức trên tham chiếu null sẽ ném ra <b>NullPointerException</b> khi dòng đó chạy. Nó vẫn biên dịch được: trình biên dịch chỉ kiểm tra rằng Book có <code>getPages()</code>.</p>
      <p>So sánh với phương thức lớp ở trang 1.10: <code>Math.sqrt(x)</code> được gọi trên lớp; <code>s.length()</code> được gọi trên một đối tượng String, và chỉ trả lời cho chuỗi đó.</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "Một lời gọi qua tham chiếu",
  },
  {
    kicker: '1.15', title: "Đối tượng String", sub: "bất biến; phép nối chuỗi tạo ra đối tượng mới",
    body: `
      <p class="lede">Một đối tượng <b>String</b> biểu diễn một dãy ký tự. Nó được tạo từ một chuỗi hằng, <code>"cat"</code>, hoặc bằng hàm khởi tạo, <code>new String("cat")</code>. String nằm trong <code>java.lang</code>, có sẵn theo mặc định.</p>
      <p>Đối tượng String là <b>bất biến</b>: một khi đã tạo, các ký tự của nó không bao giờ thay đổi. Các phương thức gọi trên String không làm nó thay đổi; chúng trả về một giá trị mới.</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} là "${r.s}"`))}
      <p><code>+</code> và <code>+=</code> <b>nối</b> các String, tạo ra một đối tượng String <b>mới</b>. Trong hình, <code>s = s + "s"</code> tạo "${M.CONCAT_RUN[1].s}" và cho s trỏ vào nó; đối tượng "${M.CONCAT_RUN[0].s}" vẫn đúng là "${M.CONCAT_RUN[0].s}".</p>
      <p>Một giá trị nguyên thủy được nối với String sẽ được chuyển thành String. <code>+</code> hoạt động từ trái sang phải, nên vị trí String xuất hiện đầu tiên rất quan trọng: trong <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code>, mỗi số được nối vào dưới dạng văn bản; trong <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code>, 1 + 2 được cộng trước, như các int.</p>
      <p>Bất kỳ đối tượng nào cũng có thể được nối với một String: Java gọi phương thức <code>toString</code> của đối tượng, phương thức mà mọi lớp đều có từ Object, và trả về một chuỗi biểu diễn đối tượng. Các lớp con thường <b>ghi đè</b> (override) nó (một phương thức public có cùng chữ ký với phương thức của lớp cha, nhưng có hành vi riêng); viết một phép ghi đè như vậy nằm ngoài chương trình học.</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "Phép nối chuỗi tạo ra đối tượng mới",
  },
  {
    kicker: '1.15', title: "Phương thức của String", sub: "chỉ số, độ dài, substring, indexOf",
    body: `
      <p class="lede">Các ký tự của một String có <b>chỉ số</b> từ 0 đến độ dài trừ một. Dùng chỉ số ngoài phạm vi đó sẽ ném ra <b>StringIndexOutOfBoundsException</b>.</p>
      <p>Java Quick Reference liệt kê các phương thức sau của String (và hàm khởi tạo; <code>split</code> đi cùng với tệp văn bản, ở chủ đề 4.6):</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "số ký tự"], ["<code>String substring(int from, int to)</code>", "các ký tự từ chỉ số <code>from</code> đến chỉ số <code>to - 1</code>"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "chỉ số của lần xuất hiện đầu tiên của <code>str</code>; −1 nếu không tìm thấy"], ["<code>boolean equals(Object other)</code>", "trang sau"], ["<code>int compareTo(String other)</code>", "trang sau"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> là chỉ số đầu tiên bị <b>loại ra</b>, nên <code>substring(from, to)</code> có <code>to - from</code> ký tự. <code>indexOf</code> chỉ tìm lần xuất hiện đầu tiên: "NA" cũng bắt đầu tại chỉ số ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}.</p>
      <p>Chuỗi chứa đúng ký tự ở <code>index</code> là <code>substring(index, index + 1)</code>.</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Các ô trên các chỉ số",
  },
  {
    kicker: '1.15', title: "So sánh chuỗi", sub: "equals, compareTo, và không dùng ==",
    body: `
      <p class="lede"><code>equals</code> hỏi liệu hai String có cùng một dãy ký tự hay không. <code>compareTo</code> hỏi cái nào đứng trước.</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> và <code>b</code> tham chiếu tới hai đối tượng khác nhau chứa cùng các ký tự. <code>a.equals(b)</code> so sánh các ký tự, từng cặp một: ${CMP.out[3]}. <code>a == b</code> so sánh các tham chiếu, tức là chúng có trỏ vào cùng một đối tượng không: ${CMP.out[2]}. Hãy so sánh String bằng <code>equals</code>. (So sánh tham chiếu bằng <code>==</code> sẽ trở lại ở chủ đề 2.6.)</p>
      <p><code>a.compareTo(other)</code> trả về giá trị nhỏ hơn 0 nếu <code>a</code> đứng trước <code>other</code>, 0 nếu chúng bằng nhau, và lớn hơn 0 nếu <code>a</code> đứng sau. Các String được sắp xếp theo bảng chữ cái: những ký tự đầu tiên khác nhau quyết định. "${CMP.a}" và "${CMP.c}" giống nhau đến chỉ số ${CMP.diff}, tại đó '${CMP.a[CMP.diff]}' đứng sau '${CMP.c[CMP.diff]}', nên kết quả là số dương. Chỉ dựa vào dấu của nó: Quick Reference chỉ đảm bảo có thế.</p>
      <p>Chương trình học chỉ dùng <code>equals</code> để so sánh một String với một String khác.</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "Cùng ký tự, khác đối tượng",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "Mỗi biến là một chiếc hộp trong bộ nhớ có tên và kiểu. Các hộp int giữ giá trị của chúng; các hộp String giữ tham chiếu.", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "Đối tượng String: các ký tự của nó nằm ở đây, không nằm trong biến nào.", facts: () => [['characters', `"${R.name}"`], ["các tham chiếu tới nó", "name và other"]] },
  refs: { text: "Một tham chiếu được vẽ thành mũi tên. other = name sao chép mũi tên, nên cả hai biến tham chiếu tới cùng một đối tượng.", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "Một giá trị nguyên thủy di chuyển giữa các hộp: phép gán sao chép nó, và hộp nguồn vẫn giữ giá trị của mình.", facts: () => [['copied', R.score], ["sau đó copy được gán", R.later]] },
  pipeline: { text: "Mã nguồn được biên dịch thành bytecode, do Máy ảo Java chạy. Một lỗi làm chương trình dừng tại nơi nó được tìm thấy.", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "Trình biên dịch kiểm tra mã theo quy tắc của ngôn ngữ. Lỗi cú pháp bị bắt ở đây, và phải được sửa thì mới chạy được gì.", facts: () => [['catches', "lỗi cú pháp"], ['message', syn.msg]] },
  jvm: { text: "JVM chạy chương trình. Một lỗi thời gian chạy như ngoại lệ làm nó dừng ở đây, một cách bất thường.", facts: () => [['catches', "lỗi thời gian chạy"], ['message', exc.msg]] },
  program: { text: "Ba chương trình, mỗi chương trình có một loại lỗi: cú pháp, thời gian chạy, logic.", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} trên 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "Năm biến thuộc ba kiểu nguyên thủy. Một kiểu là một tập giá trị: hộp int nhận số nguyên, hộp double nhận số thực, hộp boolean nhận true hoặc false.", facts: () => M.TYPES.map(t => [t.line, t.error ? "lỗi biên dịch" : t.stored]) },
  literal: { text: "Một hằng: giá trị như được viết trong mã. Hằng int được mở rộng vào biến double; hằng double không vừa với biến int.", facts: () => [["7 vào một double", M.TYPES[3].stored], ["2.5 vào một int", "lỗi biên dịch"]] },
  console: { text: "Bảng điều khiển. print để con trỏ sau những gì nó vừa in; println đưa con trỏ xuống dòng mới. Chuỗi thoát: \\\" \\\\ \\n.", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a} khối được chia thành các nhóm ${A.b}: số nhóm đầy đủ là ${A.a} / ${A.b}, số khối còn lại là ${A.a} % ${A.b}.`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `Khi có một double trong phép chia, số khối còn lại được tính là một phân số của nhóm: ${A.r} trên ${A.b}.`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "Ba biến int. Mỗi phép gán thay giá trị của một hộp; giá trị cũ mất đi.", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "Giá trị của vế phải, được sao chép vào biến ở vế trái.", facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: "Trục số, với các số int ở các vạch.", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}, làm tròn ${M.round(x)}`]) },
  double: { text: "Số double trước khi được ép kiểu.", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) cắt bỏ các chữ số sau dấu thập phân: giá trị dương dịch xuống, giá trị âm dịch lên. Luôn về phía không.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "Cộng 0.5 (trừ đi nếu x âm), rồi cắt bỏ: ra số nguyên gần nhất.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `Mọi số int, theo thứ tự, thành một vòng tròn (không theo tỉ lệ): ${M.INT.bytes} byte chứa các giá trị từ MIN_VALUE đến MAX_VALUE. Cộng 1 vào MAX_VALUE là vượt qua mối nối.`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n, được cộng thêm từng đơn vị một. Vượt MAX_VALUE thì nó quay về MIN_VALUE: một phép tràn số nguyên, không có lỗi nào được báo.", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "Một biến int, được thay đổi bởi từng phép gán phức hợp.", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "Giá trị của score sau mỗi dòng, theo thứ tự.", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y nghĩa là x = x op y: tính trên giá trị cũ, rồi mới gán.", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "Các lớp được nhóm thành gói. Các lớp trong java.lang, như String và Math, có sẵn theo mặc định.", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "Tài liệu từ một chú thích Javadoc: substring làm gì, điều kiện tiên quyết và chữ ký của nó. Đủ để dùng mà không cần mã của nó.", facts: () => [['signature', 'substring(int, int)'], ['returns', "một String mới"]] },
  pow: { text: "Math.pow: hai tham số double, và trả về một double. Các đối số int của nó được mở rộng thành các tham số double.", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println là void: nó in, và không trả về gì để lưu.", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r lưu giá trị mà lời gọi đã trả về.", facts: () => [['r', P.r]] },
  args: { text: "Các đối số. Mỗi tham số bắt đầu là một bản sao của đối số của nó: truyền theo giá trị.", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "Giá trị trả về, thuộc kiểu trả về của phương thức, double.", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "Khoảng giá trị của Math.random(), được kéo giãn bởi phép nhân, cắt bởi (int) thành các số nguyên, rồi dịch bởi phép cộng.", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k} lần tung. Mỗi giá trị chiếm một phần bằng nhau của khoảng, nên khả năng như nhau.`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "Một lần tung: một số double ngẫu nhiên, được đưa qua biểu thức tới int của nó.", facts: () => [["xác suất của mỗi giá trị", `1 trên ${RD.n}`]] },
  class: { text: "Lớp: bản thiết kế nêu tên các thuộc tính mà mọi Book có và các hành vi mà mọi Book làm được. Giả định.", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object, lớp cha của mọi lớp trong Java.", facts: () => [["Book là", "lớp con của Object"]] },
  instances: { text: "Đối tượng: các thể hiện của Book, mỗi thể hiện có giá trị thuộc tính riêng.", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Các biến tham chiếu kiểu Book: b sẽ giữ một tham chiếu; c giữ null.", facts: () => [['b', "một tham chiếu"], ['c', 'null']] },
  nobj: { text: "Đối tượng mà new đã tạo. Hàm khởi tạo đã gán các thuộc tính của nó từ các tham số.", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "Tham chiếu tới đối tượng mới, được lưu vào b sau cùng.", facts: () => [['b', "→ đối tượng Book"]] },
  nargs: { text: "Các đối số của hàm khởi tạo, được sao chép vào các tham số theo thứ tự: một String, rồi một int.", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b tham chiếu tới một Book; c là null.", facts: () => [['b', "→ một Book"], ['c', 'null']] },
  cobj: { text: "Đối tượng mà b tham chiếu tới. getPages() của nó trả lời bằng số trang riêng của nó.", facts: () => [['pages', B0.pages]] },
  cref: { text: "Lời gọi đi theo mũi tên này tới đối tượng.", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p lưu int mà getPages() đã trả về.", facts: () => [['p', B0.pages]] },
  callpt: { text: "Lời gọi phương thức đi dọc theo tham chiếu. Từ c không có gì để đi dọc theo: NullPointerException.", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "int được trả về, sao chép vào p.", facts: () => [['value', B0.pages]] },
  svars: { text: "Biến String giữ tham chiếu, không giữ ký tự.", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "Các đối tượng String. Mỗi phép nối tạo một đối tượng mới; không đối tượng nào từng bị thay đổi.", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s đã được trỏ vào đối tượng mới; đối tượng cũ không đổi, và giờ không biến nào ở đây tham chiếu tới nó.", facts: () => [["s trước", `"${M.CONCAT_RUN[0].s}"`], ["s sau", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}": ${M.WORD.length} ký tự ở các chỉ số từ 0 đến ${M.WORD.length - 1}.`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf trượt văn bản dọc theo chuỗi và dừng ở chỗ khớp đầu tiên; nếu không bao giờ khớp thì là −1.", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from là chỉ số đầu tiên được lấy; to là chỉ số đầu tiên bị loại ra.", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "Hai biến String giữ tham chiếu tới hai đối tượng khác nhau.", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "Hai đối tượng có cùng ký tự. equals so sánh các ký tự; == so sánh xem có phải cùng một đối tượng không.", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo so sánh từng ký tự một; chỗ khác nhau đầu tiên quyết định thứ tự.`, facts: () => [["chỗ khác nhau đầu tiên", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "Các tham chiếu. a == b chỉ đúng khi cả hai mũi tên trỏ vào cùng một đối tượng.", facts: () => [["cùng một đối tượng", 'no']] },
};
