// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>sau lượt</th><th>sắp xếp chọn</th><th>sắp xếp chèn</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>phương thức</th><th>nó làm gì</th></tr>
  <tr><td>${C("int size()")}</td><td>số phần tử</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>thêm obj vào cuối; trả về true</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>chèn obj vào vị trí index (0 ≤ index ≤ size), dịch các phần tử từ index trở lên sang phải; size tăng 1</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>trả về phần tử tại index</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>thay phần tử tại index bằng obj; trả về phần tử đã ở đó</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>xoá phần tử tại index, dịch các phần tử phía trên sang trái; size giảm 1; trả về phần tử bị xoá</td></tr></table>`;
const scanner = `<table class="data"><tr><th>thành phần</th><th>nó làm gì</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>một File cho tệp có tên đó</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>một Scanner đọc tệp</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>int, double hoặc boolean tiếp theo; một ${C('InputMismatchException')} nếu token tiếp theo không phải loại đó</td></tr>
  <tr><td>${C("String next()")}</td><td>token tiếp theo, dưới dạng String</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>phần còn lại của dòng hiện tại (có thể là chuỗi rỗng ngay sau một phương thức Scanner khác)</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>true nếu còn token để đọc</td></tr>
  <tr><td>${C("void close()")}</td><td>đóng scanner, và cả tệp</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Tập hợp dữ liệu", sub: "mảng, ArrayList, tìm kiếm và sắp xếp",
    body: `
      <p class="lede">Một <b>tập hợp</b> giữ nhiều giá trị liên quan dưới một cái tên: một <b>mảng 1D</b>, một <b>ArrayList</b>, hoặc một <b>mảng 2D</b>. Mỗi giá trị, một <b>phần tử</b>, được truy cập bằng <b>chỉ số</b> của nó, đếm từ 0.</p>
      <p>Hình là một ${C(`int[] a = ${list(M.COVER)};`)} đang được sắp xếp bằng <b>sắp xếp chèn</b>: phần tử kế tiếp (màu đỏ) được nhấc ra, phần đã sắp xếp (màu xanh) dịch sang phải để mở một chỗ trống, rồi nó rơi vào. Sắp xếp ${M.COVER.length} giá trị này tốn ${M.COVER_SORT.cmp} phép so sánh và ${M.COVER_SORT.shifts} lần dịch, và kết thúc ở ${C(list(M.COVER_SORT.a))}.</p>
      <p>Đây là Unit 4 của AP Computer Science A, đơn vị lớn nhất: <b>30–40%</b> phần trắc nghiệm, và là chủ đề của hai trong bốn câu hỏi tự luận (Phân tích dữ liệu với ArrayList, và Mảng 2D).</p>
      <p>Nội dung theo thứ tự: dữ liệu và đạo đức của nó (4.1–4.2); mảng: tạo, duyệt, các thuật toán chuẩn (4.3–4.5); đọc một tệp văn bản (4.6); lớp bao (4.7); ArrayList (4.8–4.10); mảng 2D (4.11–4.13); tìm kiếm và sắp xếp (4.14–4.15); và đệ quy, với tìm kiếm nhị phân và sắp xếp trộn (4.16–4.17).</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "Sắp xếp chèn trên một mảng",
  },
  {
    kicker: '4.1–4.2', title: "Tập dữ liệu, và những người trong đó", sub: "quyền riêng tư, thiên kiến và chất lượng dữ liệu",
    body: `
      <p class="lede">Một <b>tập dữ liệu</b> là một tập hợp các mẩu thông tin cụ thể. Để trả lời một câu hỏi bằng nó, chương trình đọc từng giá trị một và xử lý mỗi giá trị theo kết quả mong muốn.</p>
      <p>Hình là một tập dữ liệu giả định: dữ liệu một ngày từ một ứng dụng đếm bước chân, hiển thị dưới dạng bảng và biểu đồ (biểu đồ hoặc bảng là cách tốt để lập kế hoạch cho thuật toán). Để tìm giá trị trung bình, chương trình đọc từng bản ghi một: nếu có giá trị steps, cộng nó vào tổng và cộng 1 vào số đếm; cuối cùng thì chia. ${DR.count} trên ${M.DATA.length} bản ghi có giá trị, tổng cộng ${DR.total}, nên giá trị trung bình là ${DR.avg} bước.</p>
      <p><b>Chất lượng dữ liệu.</b> Một số tập dữ liệu <b>không đầy đủ</b> hoặc chứa dữ liệu <b>không chính xác</b>, và chương trình dùng chúng có thể chạy sai hoặc kém hiệu quả. Ở đây một bản ghi thiếu giá trị; một chương trình tính nó là 0 sẽ báo giá trị trung bình thấp hơn.</p>
      <p><b>Thiên kiến.</b> Lập trình viên cần biết tập dữ liệu được thu thập thế nào, và khả năng thiên kiến trong phương pháp đó, trước khi dùng nó để rút ra kết luận hoặc ngoại suy. Tập này chỉ đến từ những người dùng ứng dụng, và không có ai ở độ tuổi ${M.DATA_MISSING_AGE}; nó không nói gì về họ. <b>Thiên kiến thuật toán</b> là những lỗi có tính hệ thống và lặp lại trong một chương trình, tạo ra kết quả không công bằng cho một nhóm người dùng nhất định.</p>
      <p><b>Mức phù hợp.</b> Một tập dữ liệu thu thập cho một câu hỏi có thể không cho đáp án đúng với một câu hỏi khác. Số bước do người dùng ứng dụng ghi lại có thể mô tả ngày của những người dùng đó; nó không cho bạn biết cả một thị trấn vận động nhiều hay ít.</p>
      <p><b>Quyền riêng tư.</b> Thu thập và lưu trữ dữ liệu cá nhân trên hệ thống máy tính đặt quyền riêng tư cá nhân vào rủi ro. Khi phát triển chương trình, lập trình viên nên cố gắng bảo vệ nó: tên ở đây được giấu đi, và chương trình không cần gì hơn số bước mà nó lấy trung bình.</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "Một tập dữ liệu, đọc từng bản ghi một",
  },
  {
    kicker: '4.3', title: "Tạo một mảng", sub: "new, length, và các chỉ số từ 0 đến length − 1",
    body: `
      <p class="lede">Một <b>mảng</b> lưu nhiều giá trị <b>cùng kiểu</b>, là giá trị nguyên thủy hoặc tham chiếu đối tượng. <b>Độ dài</b> của nó được cố định khi tạo và không thể đổi.</p>
      ${pre(M.CREATE, i => [`${R.scores.length} phần tử, tất cả bằng 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>Khi tạo bằng <b>new</b>, mỗi phần tử bắt đầu ở giá trị mặc định của kiểu: <b>0</b> cho int, <b>0.0</b> cho double, <b>false</b> cho boolean, và <b>null</b> cho kiểu tham chiếu như String. ${C('scores.length')} là độ dài, một thuộc tính (không có dấu ngoặc đơn).</p>
      <p><b>Dấu ngoặc vuông</b> truy cập và sửa một phần tử theo chỉ số. Các chỉ số hợp lệ là <b>từ 0 đến length − 1</b>, gồm cả hai đầu: ở đây từ 0 đến ${R.n - 1}. ${C(`scores[${R.n}]`)} nằm quá cuối và ném ra một <b>${R.error}</b>, các chỉ số âm cũng vậy.</p>
      <p>Một <b>danh sách khởi tạo</b> tạo và điền một mảng trong một bước; độ dài của nó là số giá trị:</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5], rồi một chỉ số vượt quá cuối",
  },
  {
    kicker: '4.4', title: "Duyệt một mảng", sub: "for có chỉ số, while, và for nâng cao",
    body: `
      <p class="lede">Một phép <b>duyệt</b> dùng vòng lặp để truy cập mọi phần tử của một mảng, hoặc một dãy có thứ tự các phần tử.</p>
      <p>Vòng lặp <b>for</b> có chỉ số hoặc vòng lặp <b>while</b> đến từng phần tử qua chỉ số của nó, nên có thể đổi mảng. Hàng trên của hình nhân đôi mọi phần tử của ${C(`a = ${list(M.TRAV_A)}`)}, thành ${C(list(M.TRAV_RUN.a))}. Duyệt bằng vòng lặp <b>while</b>, in từng phần tử:</p>
      ${pre(M.SNIP.whileT)}
      <p>Vòng lặp <b>for nâng cao</b>, ${C("for (int v : b)")}, không có chỉ số. Mỗi vòng, <b>biến của vòng lặp for nâng cao</b> v được gán một <b>bản sao</b> của phần tử kế tiếp. Gán giá trị mới cho v chỉ đổi bản sao, <b>không đổi mảng</b>: sau vòng lặp dưới, b vẫn là ${C(list(M.TRAV_RUN.b))}.</p>
      <p>Khi một mảng chứa <b>tham chiếu đối tượng</b>, biến là một bản sao của tham chiếu, nên gọi một phương thức trên nó có thể đổi thuộc tính của đối tượng. Gán một đối tượng mới cho nó vẫn không đổi gì trong mảng. Với một lớp Score có ${C('addBonus')} cộng vào điểm của nó, và ${C(`scores`)} chứa các Score có ${M.SCORE_PTS.join(' and ')} điểm:</p>
      ${pre(M.SNIP.objects, i => ['', `các Score giờ có ${SCORE_AFTER} điểm`, '', "mảng không đổi"][i])}
      <p>Mọi vòng lặp for nâng cao đều viết lại được thành vòng lặp for có chỉ số hoặc vòng lặp while; không phải vòng lặp có chỉ số nào cũng viết lại được thành for nâng cao (nó không gán được cho phần tử, hay chỉ thăm một số chỉ số).</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "For có chỉ số đổi mảng; for nâng cao sao chép",
  },
  {
    kicker: '4.5', title: "Thuật toán trên mảng", sub: "các phép duyệt chuẩn",
    body: `
      <p class="lede">Một số ít thuật toán chuẩn, mỗi thuật toán là một phép duyệt, giải được hầu hết bài toán về mảng. Trên ${C(`int[] a = ${list(M.ALGO_A)};`)}:</p>
      <p><b>Nhỏ nhất hoặc lớn nhất.</b> Bắt đầu với phần tử đầu và thay nó mỗi khi xuất hiện phần tử lớn hơn (hoặc nhỏ hơn): hình tìm ra ${M.ALGO_RUN.max}. Bắt đầu từ a[0], không phải từ 0, giữ cho kết quả đúng với dữ liệu toàn số âm.</p>
      <p><b>Tổng hoặc trung bình.</b> Ép kiểu trước khi chia, nếu không phép chia nguyên sẽ bỏ phần thập phân:</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>Ít nhất một</b>, <b>tất cả</b>, và <b>bao nhiêu</b> phần tử có một tính chất:</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>Các cặp liên tiếp</b> (dừng sớm một phần tử, để a[i + 1] tồn tại) và <b>phần tử trùng</b> (so sánh mỗi phần tử với mọi phần tử sau nó):</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>Dịch hoặc xoay</b>: lưu phần tử rơi ra ngoài, dời các phần tử còn lại một chỗ, đặt nó trở lại đầu kia. Xoay sang trái cho ${C(list(S.rotL))}:</p>
      ${pre(M.SNIP.rotate)}
      <p><b>Đảo ngược</b>: đổi chỗ hai đầu rồi tiến vào trong, với a.length / 2 lần đổi chỗ (${M.ALGO_RUN.swaps} ở đây; phần tử giữa đứng yên). Một lần đổi chỗ cần temp, nếu không phép gán đầu tiên ghi đè một giá trị trước khi nó được sao chép. Hình kết thúc ở ${C(list(M.ALGO_RUN.reversed))}.</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "Tìm giá trị lớn nhất, rồi đảo ngược",
  },
  {
    kicker: '4.6', title: "Đọc một tệp văn bản", sub: "File, Scanner, và throws IOException",
    body: `
      <p class="lede">Một <b>tệp</b> là nơi lưu dữ liệu tồn tại cả khi chương trình không chạy; chương trình có thể đọc nó trong khi chạy.</p>
      <p>Một tệp được nối với chương trình bằng các lớp <b>File</b> và <b>Scanner</b>: tạo một File với tên tệp, rồi một Scanner từ File đó. Hình đọc ${C(M.FILE_NAME)}, có ${M.FILE_LINES.length} dòng chứa ${M.FILE_TOKENS.length} số, vào một mảng:</p>
      ${pre(M.SNIP.fileMethod)}
      <p>Một tệp có thể không mở được (tên có thể sai), và Java yêu cầu chương trình nói rõ phải làm gì khi đó. Một cách là thêm <b>throws IOException</b> vào phần đầu của phương thức; nếu không mở được tệp, chương trình kết thúc. File và IOException nằm trong gói <b>java.io</b> (Scanner nằm trong java.util), nên cần các câu lệnh import.</p>
      <p><b>hasNext</b> làm điều kiện vòng lặp đọc cho đến khi hết dữ liệu. <b>close</b> tệp khi xong.</p>
      ${scanner}
      <p>Có thể đọc nguyên một dòng rồi cắt bằng ${C('split')}, trả về một mảng String các mẩu nằm giữa những chỗ khớp với đối số của nó; ${C('Integer.parseInt')} biến một mẩu thành int (4.7):</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>Ngoài khoá học và kỳ thi: nhập từ bàn phím; mã dùng cả nextLine lẫn các phương thức Scanner khác trên cùng một nguồn nhập (cách chúng xử lý khoảng trắng khác nhau cần được điều chỉnh); và các tính chất đặc biệt của biểu thức chính quy mà split chấp nhận.</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "Các token từ tệp vào một mảng",
  },
  {
    kicker: '4.7', title: "Lớp bao", sub: "Integer, Double, autoboxing và unboxing",
    body: `
      <p class="lede"><b>Integer</b> và <b>Double</b> là các lớp mà mỗi đối tượng chứa một int hoặc một double. Chúng nằm trong <b>java.lang</b>, nên không cần import.</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `một Integer mới, ${M.WRAP_RUN.x}`][i])}
      <p><b>Autoboxing</b> là việc trình biên dịch tự động chuyển một int thành Integer, hoặc một double thành Double. Nó xảy ra khi một giá trị nguyên thủy được gán cho biến của lớp bao, hoặc truyền cho phương thức nhận lớp bao. <b>Unboxing</b> là điều ngược lại, khi một đối tượng lớp bao được gán cho biến nguyên thủy hoặc truyền cho phương thức nhận kiểu nguyên thủy.</p>
      <p>Các đối tượng Integer và Double <b>bất biến</b>: một khi đã tạo, chúng không thể bị đổi. ${C("x = x + 1")} không đổi đối tượng mà x tham chiếu. Nó mở hộp ${M.WRAP_RUN.y}, cộng 1, và đóng hộp một Integer <b>mới</b> ${M.WRAP_RUN.x}; giờ x tham chiếu tới nó, còn đối tượng cũ (màu xám) không bị đụng tới. y là một bản sao của giá trị, và vẫn là ${M.WRAP_RUN.y}.</p>
      <p>Các tập hợp như ArrayList chỉ chứa tham chiếu đối tượng, nên lớp bao mới quan trọng: một ${C("ArrayList<Integer>")} nhận int qua autoboxing và trả chúng lại qua unboxing. Hai phương thức lớp biến String thành số:</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "đã mở hộp: 42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "Đóng hộp, mở hộp, và một Integer mới",
  },
  {
    kicker: '4.8', title: "Phương thức của ArrayList", sub: "một danh sách lớn lên và co lại",
    body: `
      <p class="lede">Một <b>ArrayList</b> có kích thước biến đổi: có thể thêm và xoá phần tử, và nó lớn lên hay co lại cho vừa. Nó chứa <b>tham chiếu đối tượng</b>, không bao giờ chứa kiểu nguyên thủy.</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old là "${M.ALIST_RUN.old}"`, `gone là "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} tạo một danh sách rỗng. <b>Tham số kiểu</b> trong ${C("ArrayList<E>")} đặt kiểu của các phần tử, và do đó của tham số và giá trị trả về của các phương thức: ${C("ArrayList<String>")} cho phép trình biên dịch bắt, lúc biên dịch, những lỗi mà một ${C('ArrayList')} trơn sẽ để đến lúc chạy. ArrayList nằm trong <b>java.util</b>: ${C("import java.util.ArrayList;")}</p>
      <p>Các chỉ số chạy từ <b>0 đến size() − 1</b>. Trong hình, ${C('add(1, "Bo")')} dời Lin và Raj sang phải để lấy chỗ; ${C('set')} thay thế mà không dời gì và trả về phần tử bị thay; ${C('remove(0)')} lấp khoảng trống bằng cách dời mọi thứ sang trái và trả về thứ nó đã xoá. Danh sách kết thúc ở ${C(brk(M.ALIST_RUN.list))}, size ${M.ALIST_RUN.size}.</p>
      ${methods}
      <p>Kích thước của mảng là ${C('a.length')}, của String là ${C('s.length()')}, và của ArrayList là ${C('list.size()')}.</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "Thêm, chèn, đặt và xoá",
  },
  {
    kicker: '4.9', title: "Duyệt một ArrayList", sub: "và xoá mà không bỏ sót",
    body: `
      <p class="lede">Một ArrayList được duyệt giống một mảng, với ${C('size()')} cho độ dài và ${C('get(i)')} cho phần tử. Một phép duyệt có thể dùng phép lặp (vòng lặp) hoặc đệ quy (4.16).</p>
      <p>Xoá trong khi duyệt cần cẩn thận. ${C('remove(i)')} dời mọi phần tử phía sau sang trái một chỗ, nên phần tử kế tiếp rơi vào chỉ số i, và ${C('i++')} của vòng lặp bước qua nó mà không kiểm tra. Hàng trên xoá các số chẵn khỏi ${C(brk(M.SKIP_A))} khi đi tiến: ${M.SKIP_F.skipped.join(' and ')} trượt vào chỗ vừa kiểm tra và không bao giờ được xét, và danh sách kết thúc ở ${C(brk(M.SKIP_F.list))}, vẫn còn một số chẵn.</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `bỏ qua phần tử kế tiếp` : '')}
      <p>Hai cách sửa. Duyệt <b>lùi</b>: việc xoá chỉ dời các phần tử đã kiểm tra rồi (hàng dưới, kết thúc ở ${C(brk(M.SKIP_B.list))}). Hoặc đi tiến nhưng <b>chỉ tăng i khi không xoá gì</b>:</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>Một chỉ số ngoài khoảng từ 0 đến size() − 1 ném ra <b>IndexOutOfBoundsException</b>. Và việc đổi kích thước của ArrayList trong khi duyệt nó bằng vòng lặp <b>for nâng cao</b> có thể ném ra <b>ConcurrentModificationException</b>: trong vòng lặp for nâng cao, đừng thêm hay xoá phần tử.</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "Xoá khi đi tiến thì bỏ sót; đi lùi thì không",
  },
  {
    kicker: '4.10', title: "Thuật toán trên ArrayList", sub: "chèn, xoá, và hai tập hợp cùng lúc",
    body: `
      <p class="lede">Mọi thuật toán chuẩn trên mảng (4.5) đều chạy được trên ArrayList, với get, set và size(). Có hai thuật toán tự nhiên hơn với danh sách: <b>chèn</b> và <b>xoá</b> phần tử.</p>
      ${pre(M.INSERT_CODE)}
      <p>Hình giữ một danh sách theo thứ tự. Để chèn ${M.INSERT_VALS[0]} vào ${C(brk(M.INSERT_START))}, i đi qua mọi phần tử nhỏ hơn nó và dừng ở ${M.INSERT_RUN.at[0]}; ${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} dời các phần tử lớn hơn sang phải. ${M.INSERT_VALS[1]} lớn hơn mọi phần tử, nên i đạt tới size() và nó được thêm vào cuối: ${C('add(size(), val)')} được phép, vì chỉ số của add có thể từ 0 đến size. Danh sách kết thúc ở ${C(brk(M.INSERT_RUN.list))}.</p>
      <p>Thứ tự của phép kiểm tra rất quan trọng: ${C("i < list.size()")} được kiểm tra trước, nên ${C('list.get(i)')} không bao giờ được gọi với i bằng size() (đánh giá ngắn mạch).</p>
      <p>Một số thuật toán duyệt <b>nhiều tập hợp cùng lúc</b>, với một chỉ số chung cho tất cả. Ở đây hai mảng song song, ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} và ${C(`scores = ${list(M.PAR_SCORES)}`)}, xây dựng một danh sách những người đã đạt:</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>Đây là dạng của câu hỏi tự luận về phân tích dữ liệu với ArrayList: duyệt, kiểm tra, rồi xây dựng hoặc đổi một danh sách.</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "Chèn theo thứ tự",
  },
  {
    kicker: '4.11', title: "Mảng 2D", sub: "một mảng của các mảng",
    body: `
      <p class="lede">Một <b>mảng 2D</b> được lưu như một <b>mảng của các mảng</b>: một mảng ngoài có các phần tử là tham chiếu tới các mảng hàng. Nó được tạo và đánh chỉ số khá giống mảng 1D, kích thước được cố định khi tạo, và nó có thể chứa kiểu nguyên thủy hoặc tham chiếu đối tượng.</p>
      ${pre(M.GRID_CODE, i => ["3 hàng, mỗi hàng 4 số không", '', "cùng một hàng, không phải bản sao", "grid[1][0] cũng là 5", `${G.r}`, `${G.c}`][i])}
      <p><b>[row][col]</b> truy cập và sửa một phần tử: trong kỳ thi, chỉ số đầu là hàng và chỉ số sau là cột. Một cặp ngoặc, ${C('grid[1]')}, là cả một hàng, một mảng 1D. Vì nó là tham chiếu tới hàng đó, đổi ${C('row[0]')} là đổi ${C('grid[1][0]')}.</p>
      <p><b>grid.length</b> là số hàng, ${G.r}; <b>grid[0].length</b> là số cột, ${G.c}. Chỉ số hàng hợp lệ từ 0 đến ${G.r - 1}, chỉ số cột từ 0 đến ${G.c - 1}; mọi giá trị khác ném ra ArrayIndexOutOfBoundsException. Các phần tử tạo bằng new nhận giá trị mặc định giống mảng 1D.</p>
      <p>Một danh sách khởi tạo là danh sách các danh sách hàng:</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>Chỉ các mảng 2D hình chữ nhật (mọi hàng cùng độ dài) nằm trong khoá học.</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "Các hàng được tham chiếu từ một mảng ngoài",
  },
  {
    kicker: '4.12', title: "Duyệt một mảng 2D", sub: "thứ tự ưu tiên hàng và ưu tiên cột",
    body: `
      <p class="lede"><b>Vòng lặp lồng nhau</b> duyệt một mảng 2D: một vòng chọn hàng hoặc cột, vòng kia đi dọc theo nó.</p>
      <p><b>Thứ tự ưu tiên hàng</b> đi ngang từng hàng một: vòng ngoài chọn hàng. <b>Thứ tự ưu tiên cột</b> đi xuống từng cột: vòng ngoài chọn cột. Trên lưới từ 1 đến ${M.ORDER_RUN.row.length} trong hình:</p>
      <table class="data"><tr><th>thứ tự</th><th>in ra</th></tr><tr><td>ưu tiên hàng</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>ưu tiên cột</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>Ở cả hai, chỉ số hàng đi với ${C('g.length')} và chỉ số cột đi với ${C('g[0].length')}, và phép truy cập vẫn là ${C('g[r][c]')}; chỉ khác vòng nào ở ngoài. Các thứ tự khác được xác định duy nhất (một cột, đường chéo, đường biên) là các vòng lặp lồng nhau hoặc đơn thuộc cùng loại.</p>
      <p>Với vòng lặp <b>for nâng cao</b>, biến ngoài là một hàng, nên kiểu của nó là ${C('int[]')}; biến trong là một phần tử, một ${C('int')}. Cách này luôn theo thứ tự ưu tiên hàng:</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>Như ở 1D, gán cho biến của vòng lặp for nâng cao không đổi mảng.</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "Ưu tiên hàng và ưu tiên cột",
  },
  {
    kicker: '4.13', title: "Thuật toán trên mảng 2D", sub: "một hàng, một cột, hoặc cả lưới",
    body: `
      <p class="lede">Mọi thuật toán chuẩn đều áp dụng được cho 2D, trên cả mảng hoặc một hàng, cột, hay phần được chỉ định của nó: nhỏ nhất hoặc lớn nhất, tổng hoặc trung bình, ít nhất một, tất cả, bao nhiêu, các cặp liên tiếp, phần tử trùng, dịch hoặc xoay một hàng hay cột, và đảo ngược một hàng hay cột.</p>
      <p>Hình cộng từng cột, theo thứ tự ưu tiên cột. Mảng sums có một ô cho mỗi cột, nên được tạo bằng ${C('grid[0].length')}:</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums là ${list(M.GSUM_RUN)}` : '')}
      <p>Với một hàng, cố định chỉ số hàng và lặp qua các cột. Giá trị lớn nhất của hàng ${C('r')} (ở đây hàng 1, ${C(list(M.GSUM_G[1]))}):</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>Với một cột, cố định cột và lặp qua các hàng, tới ${C('grid.length')}. Lẫn lộn hai cận là lỗi 2D kinh điển: nó ném ArrayIndexOutOfBoundsException trên lưới không vuông, và bị che giấu trên lưới vuông, nơi hai độ dài bằng nhau.</p>
      <p>Đây là câu hỏi tự luận về mảng 2D: duyệt cả hoặc một phần của lưới và tính toán, kiểm tra, hoặc sắp xếp lại.</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "Tổng của từng cột",
  },
  {
    kicker: '4.14', title: "Tìm kiếm tuần tự", sub: "kiểm tra lần lượt từng phần tử",
    body: `
      <p class="lede"><b>Tìm kiếm tuần tự</b> kiểm tra các phần tử theo thứ tự cho đến khi tìm thấy giá trị cần hoặc đã kiểm tra hết. Nó dùng được cho mảng hay ArrayList, đã sắp xếp hay chưa, và có thể bắt đầu từ đầu nào cũng được.</p>
      ${pre(M.LINEAR_CODE)}
      <p>Trong hình, ${C(`arr = ${list(M.LIN_A)}`)}. Tìm ${M.LIN_T[0]} trả về ${LIN[0].at} sau ${LIN[0].cmp} phép so sánh. Tìm ${M.LIN_T[1]}, không có trong mảng, kiểm tra cả ${LIN[1].cmp} phần tử và trả về −1.</p>
      <p>${C("return -1")} nằm sau vòng lặp: một phép tìm kiếm chỉ có thể nói “không tìm thấy” khi đã kiểm tra mọi phần tử. Đặt nó trong else bên trong vòng lặp sẽ trả về −1 ngay ở lần không khớp đầu tiên.</p>
      <p>Trong một <b>mảng 2D</b>, truy cập từng hàng, rồi tìm trong hàng đó:</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "Tìm kiếm tuần tự: tìm thấy, rồi không tìm thấy",
  },
  {
    kicker: '4.15', title: "Sắp xếp chọn và sắp xếp chèn", sub: "hai cách đưa một danh sách vào thứ tự",
    body: `
      <p class="lede">Sắp xếp chọn và sắp xếp chèn là các thuật toán sắp xếp lặp cho mảng hoặc ArrayList. Cả hai làm lớn dần phần đã sắp xếp từ bên trái, mỗi lượt một phần tử.</p>
      <p><b>Sắp xếp chọn</b> liên tục <b>chọn phần tử nhỏ nhất</b> của phần chưa sắp xếp và đổi chỗ nó vào vị trí đúng và <b>cuối cùng</b> ở cuối phần đã sắp xếp (hoặc chọn phần tử lớn nhất, điền từ bên phải).</p>
      ${pre(M.SELECTION)}
      <p><b>Sắp xếp chèn</b> lấy phần tử kế tiếp của phần chưa sắp xếp và <b>chèn</b> nó vào vị trí đúng, nhưng chưa chắc là cuối cùng, trong phần đã sắp xếp, dịch các phần tử đã sắp xếp sang phải để lấy chỗ (đoạn mã ở trang đầu).</p>
      <p>Hình chạy cả hai trên ${C(list(M.SORT_A))}. Sắp xếp chọn luôn thực hiện n(n − 1)/2 phép so sánh, ${M.SEL_RUN.cmp} cho ${M.SORT_A.length} phần tử, bất kể dữ liệu ban đầu thế nào. Sắp xếp chèn thực hiện ${M.INS_RUN.cmp}: nó ngừng so sánh ngay khi tìm được chỗ của khoá, nên với dữ liệu gần như đã đúng thứ tự nó làm ít việc hơn nhiều.</p>
      ${passTable}
      <p>Câu hỏi thi thường cho thấy mảng sau vài lượt và hỏi đó là phép sắp xếp nào. Sau các lượt của sắp xếp chọn, phần đã sắp xếp chứa những giá trị nhỏ nhất của toàn bộ; sau các lượt của sắp xếp chèn, nó chứa các giá trị đầu tiên, theo thứ tự.</p>
      <p>Chỉ sắp xếp chọn, sắp xếp chèn và sắp xếp trộn (4.17) nằm trong khoá học.</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "Sắp xếp chọn ở trên, sắp xếp chèn ở dưới",
  },
  {
    kicker: '4.16', title: "Đệ quy", sub: "một phương thức tự gọi chính nó",
    body: `
      <p class="lede">Một <b>phương thức đệ quy</b> tự gọi chính nó. Nó có ít nhất một <b>trường hợp cơ sở</b> để dừng đệ quy và ít nhất một <b>lời gọi đệ quy</b>. Đệ quy là một dạng khác của phép lặp.</p>
      ${pre(M.SUMTO)}
      <p>Mỗi lời gọi có <b>tập biến cục bộ riêng</b>, kể cả các tham số. Hình xếp mỗi lời gọi thành một khung: ${C(`sumTo(${M.SUM_N})`)} gọi ${C(`sumTo(${M.SUM_N - 1})`)} rồi chờ, cứ thế xuống tới ${C('sumTo(0)')}, trường hợp cơ sở, trả về 0 mà không gọi tiếp. Sau đó từng khung đang chờ lần lượt hoàn tất, cộng n của mình vào giá trị nhận về: ${C(`sumTo(${M.SUM_N})`)} là ${M.SUM_RES}.</p>
      <p>Giá trị các tham số cho biết tiến độ của đệ quy, như biến điều khiển vòng lặp cho biết tiến độ của vòng lặp. Ở đây n đi qua ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}: mỗi lời gọi tiến gần thêm một bước tới trường hợp cơ sở. Một lời gọi không bao giờ chạm trường hợp cơ sở sẽ đệ quy cho đến khi chương trình hết bộ nhớ cho các khung.</p>
      <p>Mọi lời giải đệ quy đều có thể viết bằng vòng lặp và ngược lại. Cùng tổng đó viết bằng vòng lặp:</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES} khi n là ${M.SUM_N}` : '')}
      <p>Trong bài thi, đệ quy chỉ được đọc và lần theo, không phải viết: <b>viết mã đệ quy nằm ngoài chương trình học và bài thi</b>. Để lần theo, hãy ghi từng lời gọi cùng các tham số, tìm trường hợp cơ sở, rồi lần ngược lên.</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "Ngăn xếp lời gọi của sumTo(4)",
  },
  {
    kicker: '4.17', title: "Tìm kiếm nhị phân", sub: "chia đôi mảng đã sắp xếp ở mỗi lời gọi",
    body: `
      <p class="lede"><b>Tìm kiếm nhị phân</b> cần dữ liệu <b>đã được sắp xếp</b>. Nó bắt đầu từ phần tử ở giữa và loại bỏ một nửa mảng hoặc ArrayList ở mỗi lời gọi đệ quy, cho đến khi tìm thấy giá trị hoặc đã loại hết.</p>
      ${pre(M.BINARY)}
      <p>Gọi là ${C('search(a, target, 0, a.length - 1)')} trên ${M.BIN_A.length} giá trị đã sắp xếp trong hình. Với ${M.BIN_T[0]}: mid là ${BIN[0].calls.map(c => c.mid).join(', then ')}, và nó trả về ${BIN[0].at} sau ${BIN[0].calls.length} lời gọi. Với ${M.BIN_T[1]}, không có trong mảng: mid là ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}, sau đó low vượt qua high và lời gọi thứ ${BIN[1].calls.length} trả về −1. Tìm kiếm tuần tự sẽ phải kiểm tra ${LIN_ALL} phần tử mới kết luận “không tìm thấy”.</p>
      <p>${C("(low + high) / 2")} là phép chia nguyên nên mid được làm tròn xuống. Tìm kiếm nhị phân thường hiệu quả hơn tìm kiếm tuần tự: mỗi lần so sánh làm phần còn lại giảm một nửa. Có thể viết bằng vòng lặp hoặc đệ quy:</p>
      ${pre(M.SNIP.binIter)}
      <p>Đệ quy có thể duyệt <b>String, mảng và ArrayList</b>: xử lý phần đầu, rồi để một lời gọi đệ quy xử lý phần còn lại. Phương thức này đếm số chữ x trong một String; ${C(`countX("${M.COUNTX_S}")`)} trả về ${M.COUNTX_RUN}:</p>
      ${pre(M.SNIP.countX)}
      <p>Trong chương trình học chỉ có tìm kiếm tuần tự và tìm kiếm nhị phân.</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "Tìm kiếm nhị phân, từng lời gọi một",
  },
  {
    kicker: '4.17', title: "Sắp xếp trộn", sub: "chia ra, rồi trộn lại",
    body: `
      <p class="lede"><b>Sắp xếp trộn</b> là thuật toán sắp xếp đệ quy cho một mảng hoặc một ArrayList. Nó liên tục chia mảng thành các mảng con nhỏ hơn cho đến khi mỗi mảng con có một phần tử, rồi trộn các mảng con đã sắp xếp lại với nhau, theo thứ tự, thành mảng cuối cùng đã sắp xếp.</p>
      <p>Mảng con một phần tử đã được sắp xếp sẵn: đó là trường hợp cơ sở. Để trộn hai mảng con đã sắp xếp chỉ cần các phần tử đầu của chúng: lấy phần tử nhỏ hơn, tiến lên, lặp lại. Hình sắp xếp ${C(list(M.MERGE_A))}:</p>
      <table class="data"><tr><th>giai đoạn</th><th>các mảng con</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `trộn thành các nhóm ${L[0].length}` : "chia thành các nhóm 1"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>Một cách viết (bước trộn dùng một mảng tạm):</p>
      ${pre(M.SNIP.mergeSort)}
      <p>Câu hỏi thi yêu cầu kết quả của một bước: sau khi chia thì có những mảng con nào, hoặc mảng chứa gì sau một lần trộn nhất định. Sắp xếp trộn thường nhanh hơn nhiều so với sắp xếp chọn hay sắp xếp chèn trên dữ liệu lớn, đổi lại phải tốn thêm một mảng. Các thuật toán sắp xếp khác ngoài sắp xếp chọn, chèn và trộn nằm ngoài chương trình học.</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "Sắp xếp trộn: chia ra, rồi trộn lại",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `Một mảng int gồm ${M.COVER.length}, được sắp xếp tại chỗ bằng sắp xếp chèn: màu đỏ là khoá đang được đặt vào vị trí, màu xanh là phần đã sắp xếp.`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["lần so sánh tất cả", M.COVER_SORT.cmp], ["lần dịch chuyển tất cả", M.COVER_SORT.shifts]] },
  dTable: { text: "Một tập dữ liệu giả định: mỗi người dùng một bản ghi, không ghi tên. Mỗi hàng là một dữ liệu mà chương trình đọc.", facts: () => [['records', M.DATA.length], ["với một giá trị steps", DR.count]] },
  dBars: { text: "Cũng các giá trị đó dưới dạng biểu đồ. Biểu đồ hoặc bảng giúp lập kế hoạch cho thuật toán trước khi viết.", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `Không có ai ${M.DATA_MISSING_AGE} tuổi trong dữ liệu: không thể rút ra kết luận về họ, hay về tất cả mọi người, từ dữ liệu này.`, facts: () => [["bản ghi của nhóm này", 0]] },
  dRead: { text: "Bản ghi đang được đọc. Các giá trị được truy cập từng cái một rồi xử lý: cộng vào tổng và đếm, hoặc bỏ qua nếu bị thiếu.", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["trung bình ở cuối", DR.avg]]; } },
  crArr: { text: "new int[5]: năm phần tử, mỗi phần tử là 0 cho đến khi được gán. Chỉ số hợp lệ từ 0 đến 4.", facts: nowFacts('create') },
  crN: { text: "n = scores.length: thuộc tính length, cố định từ khi mảng được tạo.", facts: () => [['scores.length', R.n], ["chỉ số hợp lệ cuối cùng", R.n - 1]] },
  crDef: { text: "Các giá trị mặc định mà new gán cho từng kiểu phần tử.", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "Vòng lặp theo chỉ số truy cập a[i], chính phần tử đó, nên a[i] = a[i] * 2 làm thay đổi mảng.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "Vòng lặp for nâng cao cho v một bản sao của mỗi phần tử; b không bao giờ thay đổi.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "Biến của vòng lặp for nâng cao: một bản sao của phần tử hiện tại. Nhân đôi nó chỉ nhân đôi bản sao.", facts: nowFacts('trav') },
  agArr: { text: "Mảng a, được duyệt theo chỉ số: một lần để tìm giá trị lớn nhất, một lần để đảo ngược.", facts: nowFacts('algo') },
  agMax: { text: "max bắt đầu bằng a[0] và được thay mỗi khi gặp phần tử lớn hơn.", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp giữ một giá trị trong lúc hoán đổi, để phép gán đầu tiên không làm mất nó.", facts: () => [["lần hoán đổi để đảo ngược", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores, được điền từ tệp bằng nextInt() từng lần một.", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}: một tệp văn bản gồm các token cách nhau bởi khoảng trắng, được đọc theo thứ tự.`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Một biến Integer giữ tham chiếu tới một đối tượng Integer (mũi tên), không phải chính số đó.", facts: () => [["x ở cuối", M.WRAP_RUN.x]] },
  wpY: { text: "Một biến int giữ chính giá trị. Unboxing đã sao chép 5 vào đó.", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Các đối tượng Integer. Bất biến: x + 1 tạo một đối tượng mới, còn đối tượng cũ không đổi.", facts: nowFacts('wrap') },
  alList: { text: "Một ArrayList<String>: kích thước thay đổi khi thêm và xoá phần tử, và các phần tử phía sau dịch chuyển.", facts: nowFacts('alist') },
  alVars: { text: "set và remove trả về phần tử đang ở chỉ số đó.", facts: () => [["set trả về", `"${M.ALIST_RUN.old}"`], ["remove trả về", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "Duyệt xuôi: sau remove(i), phần tử kế tiếp nằm ở i, và i++ bỏ qua nó mà không kiểm tra.", facts: () => [['result', brk(M.SKIP_F.list)], ["chưa bao giờ được kiểm tra", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "Duyệt ngược: remove(i) chỉ dịch chuyển các phần tử đã kiểm tra, nên không bỏ sót phần tử nào.", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "Một danh sách luôn được giữ theo thứ tự tăng dần: mỗi giá trị được thêm vào chỉ số đầu tiên mà phần tử ở đó không nhỏ hơn nó.", facts: nowFacts('insert') },
  inVal: { text: "Giá trị đang được chèn.", facts: () => M.INSERT_VALS.map((v, k) => [`${v} được thêm vào`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "Mảng ngoài: grid.length phần tử, mỗi phần tử là một tham chiếu tới một hàng.", facts: () => [['grid.length', G.r]] },
  grRows: { text: "Mỗi hàng là một int[] có độ dài grid[0].length.", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] sao chép tham chiếu, nên row và grid[1] là cùng một mảng.", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "Ưu tiên hàng: vòng lặp ngoài chọn hàng; lần lượt đi ngang qua từng hàng.", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "Ưu tiên cột: vòng lặp ngoài chọn cột; lần lượt đi xuống từng cột.", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "Một lưới 3 × 4, đọc xuống từng cột.", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] cộng tất cả các phần tử của cột c.", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "Kiểm tra từng phần tử một từ chỉ số 0; các phần tử đã bị loại sẽ sẫm lại.", facts: nowFacts('linear') },
  lnT: { text: "Giá trị cần tìm.", facts: () => M.LIN_T.map((t, k) => [`${t}`, `trả về ${LIN[k].at} sau ${LIN[k].cmp} lần so sánh`]) },
  soSel: { text: "Sắp xếp chọn: phần tử nhỏ nhất còn lại (màu đỏ) được hoán đổi vào vị trí cuối cùng của nó.", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "Sắp xếp chèn: khoá (màu đỏ) được nhấc lên, các phần tử đã sắp xếp lớn hơn dịch sang phải, rồi nó rơi vào vị trí.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "Mỗi lời gọi một khung, mỗi khung có n riêng. Các lời gọi chồng lên nhau tới trường hợp cơ sở, rồi trả về theo thứ tự ngược lại.", facts: nowFacts('stack') },
  stRet: { text: "Giá trị mà một lời gọi đã hoàn tất trả về, được trao cho lời gọi đang chờ bên dưới.", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "Đã sắp xếp. Mỗi lời gọi so sánh a[mid] và loại một nửa phần còn lại (được làm sẫm).", facts: nowFacts('bsearch') },
  bsT: { text: "Giá trị cần tìm.", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "Sắp xếp trộn: chia xuống từng phần tử, rồi trộn từng cặp đoạn đã sắp xếp ngược lên.", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};
