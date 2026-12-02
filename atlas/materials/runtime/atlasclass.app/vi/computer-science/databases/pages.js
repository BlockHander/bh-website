// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, table and query comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const tbl = (cols, rows, pk = []) => `<table class="data"><tr>${cols.map((c, i) => `<th>${pk.includes(i) ? `<u>${c}</u>` : c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const S = M.STUDENTS, C = M.COURSES, T = M.TEACHERS, EN = M.ENROL, F = M.FLAT, G = M.AGG.groups, B = M.BANK, VW = M.VIEW;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);

export const PAGES = [
  {
    kicker: "Chương 10 · IB Khoa học máy tính", title: "Cơ sở dữ liệu", sub: "bảng, khóa, chuẩn hóa và SQL",
    body: `
      <p class="lede">Một cơ sở dữ liệu giữ mỗi sự kiện một lần, trong một bảng nơi nó thuộc về, và nối các bảng bằng khóa, để một chương trình có thể đặt một câu hỏi chính xác và nhận một câu trả lời nhất quán.</p>
      <p>Hình là một cơ sở dữ liệu trường học nhỏ, dùng suốt chương: <b>Students</b>, <b>Courses</b>, <b>Teachers</b> và <b>Enrolments</b>, ghi lại học sinh nào học khóa học nào và điểm (1–7). Từng lượt ghi danh một, các khóa của nó vươn vào các bảng khác, và một câu thông tin đầy đủ được ghép từ bốn hàng ngắn.</p>
      <p>Chương này dành cho IB Computer Science chủ đề A3: cơ bản về cơ sở dữ liệu (A3.1), thiết kế cơ sở dữ liệu (A3.2) và lập trình cơ sở dữ liệu bằng SQL (A3.3). Ba trang cuối, hàm tổng hợp, khung nhìn và giao dịch, chỉ dành cho HL. Mọi bộ dữ liệu ở đây đều là giả định.</p>
`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Một cơ sở dữ liệu trường học",
  },
  {
    kicker: "A3.1 · IB Khoa học máy tính", title: "Vì sao cần cơ sở dữ liệu?", sub: "dữ liệu, thông tin, và một bản sao của mỗi sự kiện",
    body: `
      <p class="lede"><b>Dữ liệu</b> là các giá trị thô (B12, 6, Ms Rao); <b>thông tin</b> là dữ liệu được gán ý nghĩa trong ngữ cảnh (“Ms Rao dạy ở phòng B12”). Một <b>cơ sở dữ liệu</b> là một tập hợp dữ liệu liên quan được tổ chức, bền vững, do một <b>hệ quản trị cơ sở dữ liệu</b> (DBMS) quản lý, nó lưu trữ, trả lời truy vấn, thực thi các quy tắc và kiểm soát ai được đọc hay thay đổi gì.</p>
      <p>Bên trái của hình là một <b>tệp phẳng</b>: một bảng rộng, mỗi lượt ghi danh một hàng. Phòng của Ms Rao được sao chép vào mọi hàng của các khóa học của cô, ${F.copies.length} lần. Sự lặp lại đó là <b>dư thừa dữ liệu</b>. Khi cô chuyển sang ${F.newRoom}, một lần sửa vội thay đổi ${F.edited} bản sao và bỏ sót ${F.missed.length}: giờ tệp nói hai điều khác nhau, mất <b>tính nhất quán dữ liệu</b> (một <i>bất thường khi cập nhật</i>).</p>
      <p>Một <b>cơ sở dữ liệu quan hệ</b> lưu mỗi sự kiện một lần. Phòng của cô nằm trong một hàng của Teachers; thay đổi nó là một lần cập nhật, và mọi truy vấn cần nó đều thấy giá trị mới.</p>
      <p>Lợi ích: ít dư thừa hơn, tính nhất quán và toàn vẹn được DBMS thực thi, nhiều người dùng cùng lúc, bảo mật bằng quyền truy cập, và một ngôn ngữ truy vấn. Chi phí: công sức thiết kế, một DBMS để chạy và bảo trì, và các phép nối để ghép lại những gì đã bị tách ra.</p>
`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "Một dữ kiện, sáu bản sao",
  },
  {
    kicker: "A3.1 · IB Khoa học máy tính", title: "Bảng, bản ghi và trường", sub: "và khóa chính",
    body: `
      <p class="lede">Một cơ sở dữ liệu quan hệ là một tập các <b>bảng</b> (quan hệ). Mỗi <b>bản ghi</b> (hàng, bộ) là một thứ, một học sinh; mỗi <b>trường</b> (cột, thuộc tính) là một thuộc tính của mọi bản ghi, tên của mọi học sinh.</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>Khóa chính</b> (gạch chân) là trường, hoặc tập các trường, có giá trị xác định đúng một bản ghi. Nó phải <b>duy nhất</b> và <b>không bao giờ null</b> (rỗng). Tên là một khóa kém, vì hai học sinh có thể trùng tên; một <code>student_id</code> được tạo ra là một khóa tốt.</p>
      <p>Hình làm sáng một bản ghi, rồi một trường, rồi khóa. Cuối cùng, một hàng mới đến với <code>student_id</code> ${M.DUP[0]}: khóa đó đã thuộc về ${M.student(M.DUP[0])[1]}, nên DBMS từ chối lệnh chèn. Đây là <b>toàn vẹn thực thể</b>.</p>
      <p>Một <b>khóa dự tuyển</b> là bất kỳ tập trường nào có thể làm khóa chính; một <b>khóa phụ</b> là một trường dùng để tìm kiếm hoặc sắp xếp mà không cần duy nhất (như <code>name</code>).</p>
`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "Bản ghi, trường, khóa",
  },
  {
    kicker: "A3.1 · IB Khoa học máy tính", title: "Khóa ngoại và khóa phức hợp", sub: "các bảng trỏ đến nhau như thế nào",
    body: `
      <p class="lede">Một <b>khóa ngoại</b> là một trường trong một bảng có giá trị phải khớp với khóa chính của một bảng khác. Đó là cách một cơ sở dữ liệu quan hệ nối các hàng mà không sao chép chúng.</p>
      <p>Trong Enrolments, <code>student_id</code> là khóa ngoại tới Students và <code>course_id</code> là khóa ngoại tới Courses. Hình đi qua ${EN.rows.length} lượt ghi danh: các khóa của mỗi lượt vươn sang một học sinh và một khóa học mà chúng gọi tên.</p>
      <p>Không trường nào là duy nhất trong Enrolments: học sinh 101 xuất hiện hai lần, CS ${EN.rows.filter(r => r[1] === 'CS').length} lần. Nhưng <i>cặp</i> (<code>student_id</code>, <code>course_id</code>) là duy nhất, nên nó là khóa chính. Một khóa gồm hai hoặc nhiều trường là một <b>khóa phức hợp</b> (còn gọi là khóa ghép hoặc khóa nối).</p>
      <p><b>Toàn vẹn tham chiếu</b>: mọi giá trị khóa ngoại phải tồn tại như một khóa chính trong bảng mà nó trỏ tới. DBMS từ chối một lượt ghi danh vào một khóa học không tồn tại, và từ chối (hoặc xóa lan truyền) việc xóa một khóa học mà các lượt ghi danh vẫn gọi tên.</p>
`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "Các khóa trỏ đến bảng khác",
  },
  {
    kicker: "A3.1 · IB Khoa học máy tính", title: "Quan hệ và sơ đồ ER", sub: "một-một, một-nhiều, nhiều-nhiều",
    body: `
      <p class="lede">Một <b>sơ đồ thực thể–quan hệ</b> (ERD) vẽ mỗi thực thể (một thứ mà cơ sở dữ liệu lưu, trở thành một bảng) là một hộp, và mỗi quan hệ là một đường mà hai đầu cho thấy số lượng: một vạch cho <b>một</b>, một chân chim cho <b>nhiều</b>.</p>
      <table class="data"><tr><th>quan hệ</th><th>loại</th><th>ý nghĩa</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Học sinh và khóa học là quan hệ <b>nhiều–nhiều</b> (M:N): một học sinh học nhiều khóa học và một khóa học có nhiều học sinh. Một bảng quan hệ không thể chứa điều đó trực tiếp; một hàng chỉ có thể mang một giá trị khóa ngoại cho mỗi trường. Vì vậy hình thay đường M:N bằng một <b>thực thể liên kết</b> (bảng liên kết), Enrolment, nối với mỗi bên bằng một đường một–nhiều. Khóa của nó là cặp các khóa ngoại, và nó là nơi tự nhiên cho các sự kiện về sự ghép cặp, như điểm.</p>
      <p>Một ERD thuộc về <b>lược đồ khái niệm</b> (dữ liệu có nghĩa gì). <b>Lược đồ logic</b> biến nó thành các bảng, trường, khóa và kiểu; <b>lược đồ vật lý</b> là cách DBMS lưu chúng trên đĩa (tệp, chỉ mục).</p>
`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "Giải quyết quan hệ nhiều-nhiều",
  },
  {
    kicker: "A3.2 · IB Khoa học máy tính", title: "Kiểu dữ liệu và tính toàn vẹn", sub: "mỗi trường một kiểu, mỗi bảng có quy tắc riêng",
    body: `
      <p class="lede">Mỗi trường có một <b>kiểu dữ liệu</b>, quy định nó có thể chứa gì và được lưu và so sánh thế nào. Các kiểu SQL thường gặp: <code>INTEGER</code>, <code>DECIMAL(p, s)</code> hoặc <code>REAL</code> cho số, <code>CHAR(n)</code> (độ dài cố định) và <code>VARCHAR(n)</code> (tối đa n ký tự) cho văn bản, <code>DATE</code>/<code>TIME</code>, và <code>BOOLEAN</code>.</p>
      <p>Bảng được định nghĩa, cùng các quy tắc của nó, trong <b>ngôn ngữ định nghĩa dữ liệu</b> (DDL):</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>Hình thử ${M.TRIES.length} lệnh chèn. (${M.TRIES[0].row.join(', ')}) qua mọi quy tắc. (${M.TRIES[1].row.join(', ')}) vi phạm <code>CHECK</code> (một quy tắc <b>kiểm tra hợp lệ</b>); (${M.TRIES[2].row.join(', ')}) gọi tên một khóa học không tồn tại (toàn vẹn tham chiếu); (${M.TRIES[3].row.join(', ')}) đặt văn bản vào một trường <code>INTEGER</code>.</p>
      <p><b>Toàn vẹn dữ liệu</b> là dữ liệu chính xác và nhất quán. Các ràng buộc bảo vệ nó: kiểu, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, khóa chính (toàn vẹn thực thể) và khóa ngoại (toàn vẹn tham chiếu). Kiểm tra hợp lệ xác nhận dữ liệu hợp lý, không phải đúng sự thật: một điểm 5 nhập cho một học sinh đạt 6 vẫn qua mọi quy tắc.</p>
`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "Các lệnh chèn được kiểm tra bằng quy tắc",
  },
  {
    kicker: "A3.2 · IB Khoa học máy tính", title: "Dạng chuẩn thứ nhất", sub: "một giá trị cho mỗi ô",
    body: `
      <p class="lede"><b>Chuẩn hóa</b> tổ chức các bảng để loại bỏ dư thừa, từng bước một (dạng chuẩn). Mỗi bước khắc phục một loại phụ thuộc.</p>
      <p>Khi chưa chuẩn hóa, các khóa học của một học sinh nằm trong một ô dưới dạng danh sách: của Ana là “${M.UNF[0].cs.join(', ')}”. Đó là một <b>nhóm lặp</b>. Bạn không thể dễ dàng tìm kiếm, đếm hay gắn một điểm cho mỗi khóa học.</p>
      <p>Một bảng ở <b>dạng chuẩn thứ nhất</b> (1NF) khi mọi trường chứa một giá trị nguyên tử, không có nhóm lặp, và mọi bản ghi là duy nhất (có một khóa chính). Hình trải mỗi danh sách ra thành một hàng cho mỗi khóa học: ${M.UNF.length} hàng trở thành ${M.NF1.rows.length}. Giờ không trường đơn nào là duy nhất, nên khóa là khóa phức hợp (<code>student_id</code>, <code>course_id</code>).</p>
      <p>Bảng 1NF dùng ở hai trang tiếp theo, với giáo viên và phòng của mỗi khóa học:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>Nó có ${M.NF1.rows.length} hàng × ${M.NF1.cols.length} trường = ${M.NF1.cells} ô, và vẫn còn nhiều lặp lại: tên của Ana ${M.nameCopies.nf1} lần, phòng của giáo viên T1 ${M.roomCopies.nf1} lần.</p>
`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "Một danh sách được trải ra thành các hàng",
  },
  {
    kicker: "A3.2 · IB Khoa học máy tính", title: "Dạng chuẩn thứ hai", sub: "mọi trường phụ thuộc vào toàn bộ khóa",
    body: `
      <p class="lede">Một bảng ở <b>dạng chuẩn thứ hai</b> (2NF) khi nó ở 1NF và mọi trường không khóa phụ thuộc vào <b>toàn bộ</b> khóa chính, không chỉ một phần của nó. Chỉ khóa phức hợp mới có các phần, nên một bảng 1NF có khóa một trường đã ở 2NF.</p>
      <p>Trong bảng 1NF khóa là (<code>student_id</code>, <code>course_id</code>). Kiểm tra từng trường không khóa:</p>
      <table class="data"><tr><th>trường</th><th>phụ thuộc vào</th><th>nên</th></tr>
        <tr><td>name</td><td>chỉ student_id</td><td>một phần: chuyển sang Students</td></tr>
        <tr><td>teacher_id, room</td><td>chỉ course_id</td><td>một phần: chuyển sang Courses</td></tr>
        <tr><td>grade</td><td>cả hai</td><td>ở lại Enrolments</td></tr></table>
      <p>Hình gửi mỗi ô đến bảng mới của nó, và các bản sao gộp lại: Students có ${M.NF2.students.length} hàng, Courses ${M.NF2.courses.length}, Enrolments giữ ${M.NF2.enrol.length}. Tên của Ana được lưu ${M.nameCopies.nf2} lần thay vì ${M.nameCopies.nf1}; phòng của T1 ${M.roomCopies.nf2} lần thay vì ${M.roomCopies.nf1}.</p>
      <p>Tách theo cách này là <b>không mất mát</b>: nối ba bảng theo khóa của chúng cho lại mọi hàng của bảng gốc.</p>
`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "Các phụ thuộc từng phần được loại bỏ",
  },
  {
    kicker: "A3.2 · IB Khoa học máy tính", title: "Dạng chuẩn thứ ba", sub: "không trường nào phụ thuộc vào một trường không khóa khác",
    body: `
      <p class="lede">Một bảng ở <b>dạng chuẩn thứ ba</b> (3NF) khi nó ở 2NF và không có <b>phụ thuộc bắc cầu</b>: không trường không khóa nào phụ thuộc vào một trường không khóa khác. Nói không chính thức, mọi trường không khóa phụ thuộc vào “khóa, toàn bộ khóa, và không gì ngoài khóa.”</p>
      <p>Courses sau 2NF vẫn còn một phụ thuộc: <code>course_id</code> → <code>teacher_id</code> → <code>room</code>. Một phòng thuộc về một giáo viên, không phải một khóa học, nên phòng của T1 được lưu một lần cho mỗi khóa học cô dạy (${M.roomCopies.nf2} lần). Hình chuyển <code>room</code> sang một bảng Teachers mới có khóa là <code>teacher_id</code>, vốn ở lại Courses làm khóa ngoại. Phòng của T1 giờ được lưu ${M.roomCopies.nf3} lần.</p>
      <p>Kết quả, ở 3NF:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>cộng với Enrolments (<u>student_id</u>, <u>course_id</u>, grade). <b>Phi chuẩn hóa</b> cố ý lùi lại một bước, lưu một bản sao để tránh một phép nối tốn kém trong một hệ thống đọc nhiều (một báo cáo hoặc một kho dữ liệu), với cái giá là phải giữ các bản sao nhất quán.</p>
`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "Một phụ thuộc bắc cầu được loại bỏ",
  },
  {
    kicker: "A3.3 · IB Khoa học máy tính", title: "SELECT, WHERE, ORDER BY", sub: "đặt câu hỏi cho một bảng",
    body: `
      <p class="lede"><b>SQL</b> (Ngôn ngữ truy vấn có cấu trúc) có một phần <b>DDL</b>, định nghĩa cấu trúc (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>), và một phần <b>DML</b>, truy vấn và thay đổi dữ liệu (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> gọi tên bảng; <code>WHERE</code> chỉ giữ các hàng mà điều kiện đúng; <code>SELECT</code> liệt kê các trường để trả về; <code>ORDER BY … DESC</code> sắp xếp chúng, cao nhất trước (<code>ASC</code>, mặc định, là thấp nhất trước). Hình kiểm tra cả ${EN.rows.length} hàng; ${M.SELECT.out.length} hàng qua và ra theo thứ tự đã sắp xếp:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>Các điều kiện kết hợp với <code>AND</code>, <code>OR</code>, <code>NOT</code>, và so sánh với <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code> và <code>LIKE</code> (với <code>%</code> cho bất kỳ chuỗi ký tự nào: <code>name LIKE 'C%'</code>). <code>SELECT *</code> trả về mọi trường; <code>SELECT DISTINCT</code> bỏ các hàng trùng.</p>
      <p>Từ Python, với mô-đun chuẩn <code>sqlite3</code> (một chỗ giữ <code>?</code> giữ giá trị ra khỏi văn bản SQL, giúp chặn SQL injection):</p>
      ${code(M.PY)}
      <p>Trong Java cùng truy vấn chạy qua JDBC, với một <code>PreparedStatement</code> và <code>setString(1, "CS")</code> của nó, và các hàng được đọc từ một <code>ResultSet</code>.</p>
`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "Các hàng đi qua một truy vấn",
  },
  {
    kicker: "A3.3 · IB Khoa học máy tính", title: "Nối các bảng", sub: "khớp một khóa ngoại với khóa chính của nó",
    body: `
      <p class="lede">Dữ liệu đã chuẩn hóa được tách ra nhiều bảng; một <b>phép nối</b> ghép lại nó cho một truy vấn bằng cách khớp các hàng có khóa bằng nhau.</p>
      ${code(M.JOIN)}
      <p>Với mỗi lượt ghi danh vào CS, DBMS tìm học sinh có <code>student_id</code> bằng của lượt ghi danh, và tạo một hàng kết quả từ các trường của cả hai. Hình vẽ từng cặp khớp:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>Các trường được viết là <code>Table.field</code> khi cả hai bảng có một trường cùng tên. Đây là một <b>phép nối trong</b>: các hàng không có cặp khớp ở phía bên kia (một học sinh không ghi danh vào CS) bị loại.</p>
      <p>Cùng kết quả có thể được viết với cả hai bảng trong <code>FROM</code> và phép khớp trong <code>WHERE</code>: <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>. Quên điều kiện khớp sẽ ghép mọi hàng với mọi hàng: ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} hàng, gần như tất cả đều vô nghĩa.</p>
`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "Một phép nối, từng cặp khớp một",
  },
  {
    kicker: "A3.3 · IB Khoa học máy tính", title: "INSERT, UPDATE, DELETE", sub: "thay đổi dữ liệu",
    body: `
      <p class="lede">Ba câu lệnh DML thay đổi những gì một bảng chứa. Hình chạy chúng lần lượt trên Students:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> thêm một hàng (${S.rows.length} hàng thành ${M.DML.rowsAfter[0]}); các giá trị phải thỏa mọi ràng buộc. <code>UPDATE … SET … WHERE</code> thay đổi các trường trong mọi hàng mà <code>WHERE</code> khớp: ở đây là một. <code>DELETE FROM … WHERE</code> xóa mọi hàng khớp (quay về ${M.DML.rowsAfter[2]}).</p>
      <p><code>WHERE</code> là phần nguy hiểm. <code>UPDATE Students SET year = 12;</code> không có <code>WHERE</code> thay đổi cả ${S.rows.length + 1} hàng, và <code>DELETE FROM Students;</code> làm rỗng bảng. Khớp theo khóa chính thay đổi đúng một hàng.</p>
      <p>Xóa một học sinh vẫn còn lượt ghi danh sẽ để các khóa ngoại trỏ vào hư không; toàn vẹn tham chiếu khiến DBMS từ chối nó, hoặc, nếu khóa được khai báo <code>ON DELETE CASCADE</code>, xóa luôn các lượt ghi danh.</p>
`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "Một hàng được thêm, sửa, xóa",
  },
  {
    kicker: "A3.3 · IB Khoa học máy tính HL", title: "Hàm tổng hợp", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede">Một <b>hàm tổng hợp</b> rút nhiều hàng thành một giá trị: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>. Trên toàn bộ Enrolments, <code>COUNT(*)</code> là ${M.AGG.all.count}, <code>SUM(grade)</code> là ${M.AGG.all.sum} và <code>AVG(grade)</code> là ${f2(M.AGG.all.avg)}.</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> xếp các hàng thành một nhóm cho mỗi khóa học; mỗi hàm tổng hợp sau đó được tính theo nhóm, cho một hàng tóm tắt mỗi nhóm. <code>HAVING</code> lọc các <i>nhóm</i>, sau khi tổng hợp, như <code>WHERE</code> lọc các <i>hàng</i> trước đó.</p>
      <table class="data"><tr><th>course_id</th><th>điểm</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>Vậy truy vấn trả về ${M.AGG.out.length} hàng. Một điều kiện trên hàm tổng hợp (<code>COUNT(*) &gt;= 3</code>) không thể đặt trong <code>WHERE</code>, vì các nhóm chưa tồn tại khi <code>WHERE</code> chạy.</p>
`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "Các hàng được nhóm lại và tổng hợp",
  },
  {
    kicker: "A3.3 · IB Khoa học máy tính HL", title: 'Views', sub: "một truy vấn đã lưu trông như một bảng",
    body: `
      <p class="lede">Một <b>khung nhìn</b> là một truy vấn có tên, được lưu. Nó được đọc như một bảng, nhưng không lưu hàng nào của riêng nó: mỗi lần được dùng, DBMS chạy truy vấn của nó trên các bảng gốc.</p>
      ${code(M.VIEW)}
      <p>Sau đó, <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> hoạt động như một truy vấn trên một bảng. Trong hình, điểm của Fay được đổi trong bảng gốc, ${VW.from} thành ${VW.to}; khung nhìn, vốn là truy vấn, hiển thị ${VW.to} ở lần đọc kế tiếp. Không cần sao chép hay giữ đồng bộ gì cả.</p>
      <p>Khung nhìn được dùng để:</p>
      <ul><li><b>đơn giản hóa</b> một phép nối phức tạp mà nhiều người dùng cần thành một cái tên;</li>
        <li><b>bảo mật</b> dữ liệu: một người dùng có thể được cấp quyền vào khung nhìn mà không vào các bảng, nên họ thấy ${VW.cols} trường được chọn và chỉ các hàng CS, không bao giờ thấy ${VW.hidden} trường còn lại;</li>
        <li><b>giữ cho chương trình tiếp tục chạy</b> khi các bảng bên dưới chúng được cấu trúc lại.</li></ul>
      <p>Một <b>khung nhìn vật chất hóa</b> có lưu kết quả của nó, để nhanh hơn, và phải được làm mới khi dữ liệu gốc thay đổi.</p>
`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "Một view đi theo bảng gốc của nó",
  },
  {
    kicker: "A3.3 · IB Khoa học máy tính HL", title: "Giao dịch và ACID", sub: "làm hết, hoặc không làm gì cả",
    body: `
      <p class="lede">Một <b>giao dịch</b> (transaction) là một nhóm thao tác mà hệ quản trị cơ sở dữ liệu (DBMS) xử lí như một đơn vị duy nhất. Chuyển ${B.x} từ tài khoản A sang tài khoản B gồm hai lần cập nhật; nếu làm dở dang, số tiền sẽ biến mất.</p>
      ${code(M.TXN)}
      <p>Ở lần chạy thứ nhất của hình, hệ thống gặp sự cố sau khi ghi nợ. DBMS <b>hoàn tác</b> (rollback): A trở về ${B.a}, như chưa có gì xảy ra. Ở lần chạy thứ hai, cả hai lần cập nhật đều hoàn tất và <code>COMMIT</code> làm cho chúng có hiệu lực vĩnh viễn: A ${B.a - B.x}, B ${B.b + B.x}. Tổng là ${B.total} cả trước lẫn sau; chỉ bên trong giao dịch chưa hoàn tất thì tổng mới là ${B.total - B.x}.</p>
      <p>Giao dịch đảm bảo bốn tính chất, gọi là <b>ACID</b>:</p>
      <table class="data"><tr><th>tính chất</th><th>nghĩa là</th></tr>
        <tr><td>Tính nguyên tử (Atomicity)</td><td>toàn bộ giao dịch được thực hiện, hoặc không gì cả (hoàn tác sẽ xóa bỏ phần đã làm dở)</td></tr>
        <tr><td>Tính nhất quán (Consistency)</td><td>đưa cơ sở dữ liệu từ một trạng thái hợp lệ sang một trạng thái hợp lệ khác; mọi ràng buộc vẫn đúng sau đó</td></tr>
        <tr><td>Tính cô lập (Isolation)</td><td>các giao dịch đồng thời không thấy những thay đổi chưa hoàn tất của nhau; kết quả giống như chúng chạy lần lượt từng cái một</td></tr>
        <tr><td>Tính bền vững (Durability)</td><td>một khi đã commit, thay đổi vẫn còn sau sự cố hoặc mất điện (nó được ghi vào nhật kí trên đĩa trước)</td></tr></table>
      <p>Tính cô lập được thực thi bằng các <b>khóa</b> (lock): hai nhân viên cùng đặt chỗ cuối cùng một lúc thì không được cả hai đều thành công. Nếu không có nó, bản cập nhật của giao dịch này có thể ghi đè lên giao dịch kia (mất bản cập nhật).</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "Một lần chuyển khoản, được hoàn tác, rồi được xác nhận",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "Mỗi học sinh một hàng. student_id là khóa chính: không có hai học sinh nào dùng chung một giá trị.", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "Mỗi học sinh trong mỗi khóa học một hàng. Hàng này chứa hai khóa ngoại và điểm, là thông tin duy nhất thuộc về cặp đó.", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["hàng này", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "Mỗi khóa học một hàng; teacher_id là khóa ngoại trỏ tới Teachers.", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "Mỗi giáo viên một hàng. Mỗi phòng chỉ được lưu ở đây và không ở đâu khác.", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "Khóa ngoại chứa giá trị khóa chính của một bảng khác. Lần theo các khóa sẽ dựng lại được bức tranh đầy đủ từ những hàng ngắn.", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "Một tệp phẳng: một bảng chứa tất cả, nên thông tin về giáo viên lặp lại ở mọi hàng nhắc đến họ.", facts: () => [['rows', F.rows.length], ["số bản sao của một phòng", F.copies.length]] },
  flatcopies: { text: `Mọi hàng về các khóa học của ${F.t} đều lặp lại phòng của cô. Đổi một chỗ thì mọi bản sao đều phải đổi theo.`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "Trong thiết kế quan hệ, phòng chỉ được lưu một lần, trong Teachers. Cập nhật một lần, không còn gì mâu thuẫn.", facts: () => [["số bản sao của phòng", 1]] },
  ptable: { text: "Một bảng (quan hệ): bản ghi là các hàng, trường là các cột. Trường được gạch chân là khóa chính.", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["khóa chính", 'student_id']] },
  precord: { text: "Một bản ghi là một hàng; một trường là một cột; khóa chính xác định từng bản ghi.", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["một bản ghi", "một cánh đồng", "khóa chính", "một lệnh chèn bị từ chối"][a.k]]]; } },
  pnew: { text: `Một lệnh chèn có khóa ${M.DUP[0]} đã được dùng. Khóa chính phải là duy nhất, nên DBMS từ chối.`, facts: () => [["hàng mới", M.DUP.join(', ')], ["khóa đã được giữ bởi", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "Bảng mà khóa ngoại student_id trỏ tới.", facts: () => [["khóa chính", 'student_id']] },
  kenrol: { text: "Hai khóa ngoại, và chúng cùng tạo thành khóa chính phức hợp: không có cặp nào xuất hiện hai lần.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["các cặp khác nhau", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "Bảng mà khóa ngoại course_id trỏ tới.", facts: () => [["khóa chính", 'course_id']] },
  klinks: { text: "Mỗi giá trị khóa ngoại phải khớp với một khóa chính hiện có: toàn vẹn tham chiếu.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "Một thực thể: trở thành bảng Students.", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "Một thực thể: trở thành bảng Courses.", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "Một thực thể liên kết (kết hợp). Nó biến một quan hệ nhiều-nhiều thành hai quan hệ một-nhiều.", facts: () => [['key', "(student_id, course_id)"], ["số hàng ở đây", EN.rows.length]] },
  eteacher: { text: "Một thực thể: một giáo viên dạy nhiều khóa học.", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "Quan hệ một-một: mỗi học sinh có một tủ khóa và mỗi tủ khóa thuộc một học sinh.", facts: () => [['relationship', '1:1']] },
  elines: { text: "Các đường quan hệ. Một vạch đánh dấu đầu “một”, một chân chim đánh dấu đầu “nhiều”.", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "được giải quyết bởi Enrolment" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "Lược đồ gán cho mỗi trường một kiểu dữ liệu và cho bảng các ràng buộc.", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "Mỗi lệnh chèn được kiểm tra theo mọi quy tắc trước khi được lưu.", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "Một danh sách trong một ô là nhóm lặp. 1NF cho mỗi giá trị một hàng riêng.", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["số môn học trong một ô", "một danh sách"]] },
  nf2: { text: "Các trường chỉ phụ thuộc vào một phần của khóa phức hợp được chuyển sang bảng có khóa là phần đó. Các bản sao được gộp lại.", facts: () => [["Học sinh", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["số bản sao tên của Ana", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room phụ thuộc vào teacher_id, một trường không phải khóa: đó là phụ thuộc bắc cầu. Nó được chuyển sang Teachers.", facts: () => [["số bản sao phòng của T1", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE kiểm tra mọi hàng; chỉ những hàng thỏa điều kiện mới đi tiếp.", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["số hàng đã kiểm tra", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "Tập kết quả: các trường được chọn của những hàng thỏa điều kiện, sắp xếp theo ORDER BY.", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "Các hàng mà phép nối tìm đến, theo khóa chính.", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "Các lượt đăng kí học CS, mỗi lượt kèm student_id để ghép.", facts: () => [["số hàng CS", M.JOIN.pairs.length]] },
  jresult: { text: "Mỗi hàng kết quả ghép tên một học sinh với điểm CS của học sinh đó.", facts: s => [["số hàng cho đến nay", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "Bảng đang được thay đổi.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "Hàng được thêm bằng INSERT, được đổi bằng UPDATE và bị xóa bằng DELETE.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "Các hàng sẽ được nhóm lại.", facts: () => [['rows', EN.rows.length], ["AVG(grade) toàn bộ", f2(M.AGG.all.avg)]] },
  agroups: { text: "Mỗi khóa học một nhóm; mỗi nhóm thu gọn thành một hàng giá trị tổng hợp. HAVING loại những nhóm không đạt điều kiện của nó.", facts: () => G.map(g => [g.c, `count ${g.count}, avg ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "Bảng cơ sở: nơi các hàng thực sự được lưu.", facts: s => [["điểm CS của Fay", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "View chỉ lưu truy vấn của nó. Đọc view là chạy truy vấn, nên nó luôn cho thấy bảng cơ sở như hiện tại.", facts: s => [["điểm của Fay trong view", M.viewAt(M.U(s, 'view')).view], ["số hàng đã lưu", 0]] },
  aacct: { text: "Hai tài khoản. Một lần chuyển tiền phải thay đổi cả hai hoặc không thay đổi cái nào.", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `${B.x} đang được chuyển. Cho đến khi COMMIT, thay đổi vẫn có thể được hoàn tác.`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "đã hoàn tác"], ['amount', B.x]]; } },
};
