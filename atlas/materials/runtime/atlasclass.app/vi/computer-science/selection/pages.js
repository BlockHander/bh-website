// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Lựa chọn và lặp", sub: "if, while và for",
    body: `
      <p class="lede">Một chương trình chạy các câu lệnh lần lượt, theo thứ tự. Hai điều làm thay đổi thứ tự đó: <b>lựa chọn</b> chọn câu lệnh nào chạy, và <b>phép lặp</b> chạy lại các câu lệnh.</p>
      <p>Chương trình trong hình bắt đầu với ${c(`n = ${M.FLOW.n0}`)}. Chừng nào ${c('n')} chưa bằng 1, nó chia đôi ${c('n')} nếu chẵn, hoặc nhân ba rồi cộng 1 nếu lẻ, và đếm một bước. Hình thoi ở trên cùng là câu hỏi của vòng lặp; hình thoi bên dưới là của if. Thẻ đỏ là điểm đang thực thi, và mã bên cạnh làm sáng dòng đang chạy.</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} đi qua ${M.FLOW_SEQ.join(', ')}. Điều kiện của vòng lặp được kiểm tra ${M.FLOW_TESTS} lần: đúng ${M.FLOW_STEPS} lần, rồi sai một lần, và chương trình in ${c(M.FLOW_STEPS)}.</p>
      <p>Chương này là Đơn vị 2 của AP Computer Science A, chiếm 25–35% điểm trắc nghiệm: biểu thức Boolean và câu lệnh if (2.1–2.6), vòng lặp while và for (2.7–2.8), các thuật toán chuẩn xây dựng từ chúng (2.9–2.10), vòng lặp trong vòng lặp (2.11), và đếm số lần một câu lệnh chạy (2.12).</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "Một lưu đồ và mã của nó",
  },
  {
    kicker: '2.1', title: "Thuật toán với lựa chọn và lặp lại", sub: "ba khối xây dựng",
    body: `
      <p class="lede">Mọi thuật toán được xây dựng từ ba thứ: <b>tuần tự</b> (các bước theo thứ tự), <b>lựa chọn</b> (một quyết định) và <b>lặp lại</b> (một vòng lặp).</p>
      <p><b>Lựa chọn</b> xảy ra khi cách thuật toán tiếp diễn phụ thuộc vào một quyết định đúng hoặc sai. <b>Lặp lại</b> là một quá trình lặp đi lặp lại cho đến khi đạt kết quả mong muốn. Cả hai đều có trong các chỉ dẫn hằng ngày: “nếu trời mưa thì mang ô” là lựa chọn; “khuấy cho đến khi đường tan” là lặp lại.</p>
      <p>Thuật toán có thể được viết bằng lời hoặc vẽ thành lưu đồ: một hộp cho mỗi bước, một hình thoi cho mỗi quyết định đúng hoặc sai, và một mũi tên chạy ngược lên cho phép lặp. Giờ hình viết cùng thuật toán đó bằng lời: “n có chẵn không?”, “chia đôi”, “đếm một bước”. Mã nói đúng điều đó bằng Java.</p>
      <p><b>Thứ tự</b> của các bước làm thay đổi kết quả. Hai đoạn này chứa cùng các câu lệnh:</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>Đoạn đầu để ${c('x')} bằng ${M.ORDER.a}; đoạn thứ hai, bằng ${M.ORDER.b}. Trong hình, nếu đếm một bước sau vòng lặp thay vì bên trong nó thì sẽ in 1, dù vòng lặp chạy bao lâu.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "Cùng thuật toán đó, bằng lời",
  },
  {
    kicker: '2.2', title: "Biểu thức Boolean", sub: "toán tử quan hệ",
    body: `
      <p class="lede"><b>Biểu thức Boolean</b> có giá trị là một trong hai giá trị, ${c('true')} hoặc ${c('false')}. Cách đơn giản nhất là so sánh hai giá trị bằng một <b>toán tử quan hệ</b>.</p>
      <p>${c('==')} và ${c('!=')} kiểm tra hai giá trị giống hay khác nhau. ${c('<')}, ${c('>')}, ${c('<=')} và ${c('>=')} so sánh các số. Với kiểu nguyên thủy như ${c('int')}, ${c('double')} và ${c('boolean')}, ${c('==')} so sánh chính các giá trị. Với kiểu tham chiếu, nó so sánh các tham chiếu: hai biến có tham chiếu tới cùng một đối tượng không (2.6).</p>
      <p>Trong hình, ${c(`a`)} giữ ${R.a} và ${c('b')} nhận các giá trị ${R.bs.join(', ')}. Mỗi phép so sánh tạo ra một khối, màu đỏ cho đúng:</p>
      ${relTable}
      <p>${c('=')} gán; ${c('==')} so sánh. Kết quả Boolean có thể được lưu như mọi giá trị khác: ${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "Sáu phép so sánh của a và b",
  },
  {
    kicker: '2.3', title: "Câu lệnh if", sub: "lựa chọn một nhánh và hai nhánh",
    body: `
      <p class="lede"><b>Câu lệnh lựa chọn</b> thay đổi việc thực thi tuần tự các câu lệnh. <b>Câu lệnh if</b> chạy các đoạn mã khác nhau tuỳ theo giá trị của một biểu thức Boolean.</p>
      <p><b>Lựa chọn một nhánh</b> (một if) có một đoạn, chỉ chạy khi điều kiện đúng:</p>
      ${pre(M.ONEWAY_CODE)}
      <p>Khi ${c(`temp`)} bằng ${M.IFE.temps[0]} nó in ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}; khi bằng ${M.IFE.temps[1]}, chỉ in ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}. Dòng cuối nằm sau if, nên luôn chạy.</p>
      <p><b>Lựa chọn hai nhánh</b> (một if-else) có hai đoạn: thân của if khi điều kiện đúng, thân của else khi điều kiện sai. Chạy đúng một trong hai.</p>
      ${pre(M.IFE_CODE)}
      <p>Hình cho hai nhiệt độ đi qua nó. Ở ${M.IFE.temps[0]}, thẻ đi vào làn đúng và in ${M.IFE_T[0][1].out.map(c).join(' ')}; ở ${M.IFE.temps[1]}, vào làn sai, ${M.IFE_T[1][1].out.map(c).join(' ')}. Sau đó cả hai đều in ${c('done')}.</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "Một if-else: làn này hoặc làn kia",
  },
  {
    kicker: '2.4', title: "Lựa chọn nhiều nhánh", sub: "if, else if, else",
    body: `
      <p class="lede"><b>Lựa chọn nhiều nhánh</b> (if-else-if) kiểm tra một dãy điều kiện theo thứ tự. Điều kiện đúng đầu tiên chạy đoạn của nó, và <b>không quá một</b> đoạn được chạy.</p>
      ${pre(M.LADDER_CODE)}
      <p>Hình thả ba điểm số xuống chuỗi này. ${L.scores[0]} không qua ${c(`score >= ${L.cuts[0]}`)}, qua ${c(`score >= ${L.cuts[1]}`)}, và bị chặn lại: hạng ${c(`"${M.grade(L.scores[0])}"`)}. Các điều kiện bên dưới không bao giờ được kiểm tra. ${L.scores[1]} bị chặn ở cổng đầu tiên, ${c(`"${M.grade(L.scores[1])}"`)}. ${L.scores[2]} không qua cả ba, nên <b>else</b> ở cuối chạy: ${c(`"${M.grade(L.scores[2])}"`)}. Nếu không có else ở cuối, một giá trị không qua điều kiện nào sẽ không chạy đoạn nào cả.</p>
      <p>Vì điều kiện đúng đầu tiên thắng, nên <b>thứ tự quan trọng</b>. Kiểm tra ${c(`score >= ${L.cuts[2]}`)} trước thì ${L.scores[1]} nhận ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}: mọi điểm từ ${L.cuts[2]} trở lên đều dừng ở cổng đầu tiên. Hãy đặt phép kiểm tra khắt khe nhất lên đầu.</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "Một chuỗi điều kiện",
  },
  {
    kicker: '2.4', title: "Câu lệnh if lồng nhau", sub: "một if bên trong một if",
    body: `
      <p class="lede"><b>Câu lệnh if lồng nhau</b> là các câu lệnh if, if-else hoặc if-else-if nằm bên trong một câu lệnh if, if-else hoặc if-else-if khác.</p>
      ${pre(M.NEST_CODE)}
      <p>Điều kiện bên trong được đánh giá <b>chỉ khi điều kiện bên ngoài đúng</b>. Hình cho ba người đi qua. Tuổi ${M.NEST.cases[0][0]} có giấy phép qua cả hai và in ${c(M.NEST_T[0].at(-2).out[0])}. Tuổi ${M.NEST.cases[1][0]} không có giấy phép qua phép kiểm tra ngoài và không qua phép kiểm tra trong: ${c(M.NEST_T[1].at(-2).out[0])}. Tuổi ${M.NEST.cases[2][0]} không qua phép kiểm tra ngoài, nên thẻ đi vòng quanh cả hộp: ${c('hasPermit')} thậm chí không bao giờ được xét tới, và chỉ in ${c('done')}.</p>
      <p>Dấu ngoặc nhọn quyết định else thuộc về if nào. Ở đây else nằm trong dấu ngoặc nhọn ngoài, nên nó ghép với ${c("if (hasPermit)")}: người dưới ${M.NEST.age} tuổi hoàn toàn không nhận được thông báo nào về giấy phép.</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "Một if bên trong một if",
  },
  {
    kicker: '2.5', title: "Biểu thức Boolean phức hợp", sub: "!, && và ||",
    body: `
      <p class="lede">Các <b>toán tử logic</b> ${c('!')} (not), ${c('&&')} (and) và ${c('||')} (or) kết hợp các biểu thức Boolean thành một biểu thức cũng đúng hoặc sai.</p>
      <p>${c('!a')} đúng khi ${c('a')} sai, và sai trong trường hợp còn lại. ${c("a && b")} chỉ đúng khi cả hai đúng. ${c("a || b")} đúng khi ${c('a')} đúng, ${c('b')} đúng, hoặc cả hai. Hình xét mọi tổ hợp, từng hàng một:</p>
      ${truthTable}
      <p>Thứ tự ưu tiên là ${c('!')} trước, rồi ${c('&&')}, rồi ${c('||')}. Vì vậy với ${c(`a = ${M.PREC.a}`)}, ${c(`b = ${M.PREC.b}`)}, ${c(`c = ${M.PREC.c}`)}, biểu thức ${c("!a || b && c")} nghĩa là ${c("(!a) || (b && c)")}: ${c(M.PREC.val)}. Nếu nhóm thành ${c("(!a || b) && c")} thì được ${c(M.PREC.wrong)}. Dấu ngoặc đơn làm thứ tự rõ ràng.</p>
      <p>Toán tử quan hệ đứng trước toán tử logic, nên ${c("x > 0 && x < 10")} so sánh trước rồi kết hợp sau: nó đúng với mọi ${c('x')} nằm chặt giữa 0 và 10.</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "Bảng chân trị",
  },
  {
    kicker: '2.5', title: "Đánh giá ngắn mạch", sub: "vế phải có thể không bao giờ chạy",
    body: `
      <p class="lede">Khi toán hạng bên trái của ${c('&&')} hoặc ${c('||')} đã quyết định kết quả, Java không đánh giá toán hạng bên phải. Đây là <b>đánh giá ngắn mạch</b>.</p>
      <p>${c("false && anything")} là sai, và ${c("true || anything")} là đúng, bất kể vế phải nói gì. Vì vậy vế phải bị bỏ qua. Hình đánh giá hai biểu thức, trước với ${c(`x = ${M.SHORT.xs[0]}`)}, rồi với ${c(`x = ${M.SHORT.xs[1]}`)}:</p>
      ${pre(M.SHORT_EXPR)}
      <p>Với ${c(`x = ${M.SHORT.xs[0]}`)}, cả hai vế của cả hai biểu thức đều chạy. ${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} là ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])} (phép chia nguyên), không lớn hơn ${M.SHORT.cut}, nên biểu thức đầu là ${c(M.SHORT_T[0][0].val)} và biểu thức thứ hai cũng vậy.</p>
      <p>Với ${c(`x = ${M.SHORT.xs[1]}`)}, ${c("x != 0")} là sai, nên biểu thức đầu là ${c(M.SHORT_T[1][0].val)} ngay lập tức; và ${c("x == 0")} là đúng, nên biểu thức thứ hai là ${c(M.SHORT_T[1][1].val)} ngay lập tức. Trong cả hai, ${c(`${M.SHORT.k} / x`)} đều không chạy, và thế cũng hay: chia một ${c('int')} cho không sẽ ném ra một ${c('ArithmeticException')}.</p>
      <p>Điều đó biến toán hạng bên trái thành một chốt chặn. Viết ngược lại, ${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} chia trước và bị lỗi khi ${c('x')} bằng 0.</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "Vế phải, bị bỏ qua",
  },
  {
    kicker: '2.6', title: "Các biểu thức Boolean tương đương", sub: "bảng chân trị và định luật De Morgan",
    body: `
      <p class="lede">Hai biểu thức Boolean là <b>tương đương</b> nếu chúng có cùng giá trị trong mọi trường hợp. Một bảng chân trị, với một hàng cho mỗi tổ hợp đầu vào, có thể chứng minh điều đó.</p>
      <p><b>Định luật De Morgan</b> cho hai phép tương đương:</p>
      ${pre(M.DEM.map(d => `${d.l}  tương đương với  ${d.r}`))}
      <p>Để đưa ${c('!')} vào trong dấu ngoặc đơn, hãy phủ định từng phần và đổi ${c('&&')} thành ${c('||')}, hoặc ${c('||')} thành ${c('&&')}. Trong hình, mỗi cột của biểu thức thứ hai trượt lên biểu thức thứ nhất: các màu khớp nhau ở mọi hàng.</p>
      ${demTable}
      <p>Quên đổi toán tử thì sai: ${c("!(a && b)")} và ${c("!a && !b")} khác nhau ở ${M.DEM_WRONG} trong 4 hàng. Một phép so sánh bị phủ định thì đảo toán tử: ${c("!(x > 5)")} là ${c("x <= 5")}. Vậy ${c("!(x >= 1 && x <= 10)")} tương đương với ${c("x < 1 || x > 10")}.</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "Định luật De Morgan, xếp chồng",
  },
  {
    kicker: '2.6', title: "So sánh đối tượng", sub: "== so với equals",
    body: `
      <p class="lede">Hai biến khác nhau có thể giữ tham chiếu tới cùng một đối tượng. ${c('==')} và ${c('!=')} trên các tham chiếu hỏi liệu chúng có tham chiếu tới <b>cùng một đối tượng</b> hay không, chứ không phải hai đối tượng có cùng nội dung hay không.</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")} sao chép tham chiếu, nên ${c('s1')} và ${c('s2')} trỏ vào một đối tượng: ${c("s1 == s2")} là ${c(tf(M.REFS_CMP[0].v))}. ${c('s3')} tham chiếu tới một đối tượng thứ hai có cùng các chữ cái: ${c("s1 == s3")} là ${c(tf(M.REFS_CMP[1].v))}.</p>
      <p>Các lớp thường định nghĩa phương thức ${c('equals')} cho biết khi nào hai đối tượng được coi là bằng nhau, thường bằng cách so sánh các thuộc tính của chúng. Phương thức của ${c("Sợi dây")} so sánh các ký tự, nên ${c('s1.equals(s3)')} là ${c(tf(M.REFS_CMP[2].v))}. Hãy so sánh chuỗi bằng ${c('equals')}, đừng bao giờ dùng ${c('==')}.</p>
      <p>Một tham chiếu có thể được so sánh với ${c('null')} bằng ${c('==')} hoặc ${c('!=')}, để biết nó có tham chiếu tới đối tượng nào không: ${c("s4 == null")} là ${c(tf(M.REFS_CMP[3].v))}. (Ghi đè phương thức ${c('equals')} nằm ngoài phạm vi của chương trình học.)</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "Hai tham chiếu tới một đối tượng",
  },
  {
    kicker: '2.7', title: "Vòng lặp while", sub: "kiểm tra, chạy, kiểm tra lại",
    body: `
      <p class="lede"><b>Phép lặp</b> là một dạng lặp lại: câu lệnh lặp chạy lại một đoạn mã không hoặc nhiều lần, chừng nào biểu thức Boolean của nó còn đúng.</p>
      <p>Trong <b>vòng lặp while</b>, biểu thức Boolean được đánh giá trước mỗi lượt qua thân, kể cả lượt đầu. Khi nó đúng thì thân chạy; khi nó sai thì vòng lặp kết thúc và chương trình tiếp tục sau nó.</p>
      ${pre(M.WHILE_CODE)}
      <p><b>Bảng theo dõi</b> ghi lại các biến mỗi lần điều kiện được kiểm tra. Hình điền nó từng hàng một:</p>
      ${whileTable}
      <p>Điều kiện được kiểm tra ${M.WHILE_TESTS} lần và thân chạy ${M.WHILE_BODY} lần: lần kiểm tra cuối cùng là lần sai. Vòng lặp kết thúc với ${c(`k = ${M.WHILE_T.at(-1).k}`)}, và ${c(M.WHILE_SUM)} được in ra.</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "Một vòng lặp while, được theo dõi",
  },
  {
    kicker: '2.7', title: "Những vòng lặp bị sai", sub: "không bao giờ, mãi mãi, thiếu một",
    body: `
      <p class="lede">Hầu hết lỗi vòng lặp là một trong ba loại: vòng lặp không bao giờ chạy, không bao giờ dừng, hoặc chạy thừa hay thiếu một lần.</p>
      <p>Nếu biểu thức Boolean sai ngay lần đầu thì <b>thân không bao giờ được thực thi</b>. ${c(M.ERR[0].code[1])} với ${c('k')} bằng ${M.ERR[0].k0} kiểm tra một lần rồi đi tiếp (hàng trên cùng).</p>
      <p><b>Vòng lặp vô hạn</b> xảy ra khi biểu thức Boolean luôn có giá trị đúng. Ở hàng giữa, ${c('k')} đi qua ${M.ERR_R[1].ks.slice(0, 5).join(', ')}, … và không bao giờ bằng 6, nên ${c(M.ERR[1].code[1])} không bao giờ trở thành sai. Một vòng lặp mà thân của nó không bao giờ thay đổi các biến trong điều kiện cũng như vậy.</p>
      <p><b>Lỗi lệch một đơn vị</b> là vòng lặp chạy thừa một lần hoặc thiếu một lần. Định in từ 1 đến ${M.ERR[2].want}, vòng lặp ở hàng dưới cùng in ${c(M.ERR_PRINT)}: ${c(M.ERR[2].code[1])} dừng trước ${M.ERR[2].want}. ${c(`k <= ${M.ERR[2].want}`)} sửa được nó.</p>
      ${pre(M.ERR[2].code)}
      <p>Hãy kiểm tra vòng lặp ở các biên của nó: lượt đầu, lượt cuối, và lần kiểm tra kết thúc nó.</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "Không bao giờ, mãi mãi, thiếu một",
  },
  {
    kicker: '2.8', title: "Vòng lặp for", sub: "khởi tạo, biểu thức Boolean, cập nhật",
    body: `
      <p class="lede"><b>Vòng lặp for</b> đặt ba phần của một vòng lặp đếm vào phần đầu của nó: <b>khởi tạo</b>, <b>biểu thức Boolean</b> và <b>cập nhật</b>.</p>
      ${pre(M.FOR_CODE)}
      <p>Phần khởi tạo chạy <b>một lần</b>, trước lần kiểm tra đầu tiên. Biến mà nó đặt là <b>biến điều khiển vòng lặp</b>. Biểu thức Boolean được đánh giá ngay sau phần khởi tạo, rồi lại được đánh giá sau mỗi lần cập nhật, cho đến khi nó sai. Trong mỗi lượt, phần cập nhật chạy sau toàn bộ thân và trước lần kiểm tra kế tiếp.</p>
      <p>Thẻ trong hình đi qua khởi tạo → kiểm tra → thân → cập nhật → kiểm tra …. Số đếm dưới mỗi trạm: khởi tạo ${forCount('init')}, kiểm tra ${forCount('test')}, thân ${forCount('body')}, cập nhật ${forCount('update')}. Nó in ${M.FOR_T.at(-1).out.map(c).join(', ')}, mỗi số trên một dòng riêng.</p>
      <p>Vòng lặp for có thể được viết lại thành vòng lặp while tương đương, và ngược lại:</p>
      ${pre(M.FOR_WHILE)}
      <p>Một điểm khác: ${c('i')} được khai báo trong phần đầu của for chỉ tồn tại bên trong vòng lặp; khai báo trước vòng lặp while thì sau đó nó vẫn còn.</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "Khởi tạo, kiểm tra, thân, cập nhật",
  },
  {
    kicker: '2.9', title: "Chữ số và tính chia hết", sub: "% 10, / 10 và % k",
    body: `
      <p class="lede">Hai thuật toán chuẩn dùng toán tử lấy phần dư: <b>tách một số nguyên ra từng chữ số</b>, và kiểm tra xem một số nguyên có <b>chia hết</b> cho số khác hay không.</p>
      <p>Với ${c("int n")} dương, ${c("n % 10")} là chữ số cuối của nó và ${c("n / 10")} (phép chia nguyên) là ${c('n')} đã bỏ chữ số đó. Lặp lại cho đến khi ${c('n')} bằng 0:</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>Hình tách các chữ số của ${M.DIG.n0} từ bên phải, ${M.DIG_DIGITS.slice().reverse().join(', ')}, và mỗi chữ số đi qua ${c('d')}.</p>
      <p>${c("a % b == 0")} đúng chính xác khi ${c('a')} chia hết cho ${c('b')}. ${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} là ${M.DIV.rem[1]}, nên ${M.DIV.n} chia hết cho ${M.DIV.ks[1]}; ${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} là ${M.DIV.rem[0]}, nên nó không chia hết cho ${M.DIV.ks[0]}. Cùng phép kiểm tra với 2 phân biệt chẵn với lẻ, như ${c("d % 2 == 1")} làm trong vòng lặp.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "Tách từng chữ số",
  },
  {
    kicker: '2.9', title: "Tổng, trung bình, cực trị và số đếm", sub: "tích luỹ khi vòng lặp chạy",
    body: `
      <p class="lede">Ba thuật toán chuẩn nữa giữ một giá trị đang chạy trong một biến được khai báo <b>trước</b> vòng lặp và được cập nhật <b>bên trong</b> vòng lặp: tổng, giá trị nhỏ nhất hoặc lớn nhất, và phép đếm.</p>
      <p><b>Tổng</b> bắt đầu từ 0 và cộng thêm từng giá trị: ${c("sum += d")}. Với ${M.DIG.n0}, ${c('sum')} kết thúc ở ${D.sum}.</p>
      <p><b>Trung bình</b> là tổng chia cho số lượng giá trị. Hãy chú ý phép chia nguyên:</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} là ${M.DIG_AVG}; ${c('avgInt')} là ${M.DIG_AVG_INT}, phần thập phân bị bỏ đi. Hãy ép kiểu trước khi chia, không phải sau.</p>
      <p><b>Giá trị lớn nhất</b> giữ giá trị lớn nhất cho đến lúc này và thay nó mỗi khi gặp giá trị lớn hơn: ${c("if (d > max)")}. Ở đây ${c('max')} kết thúc ở ${D.max}. Hãy bắt đầu từ giá trị đầu tiên, hoặc từ một giá trị mà không giá trị thực nào có thể nhỏ hơn: 0 dùng được chỉ vì chữ số không bao giờ âm; nói chung hãy dùng ${c('Integer.MIN_VALUE')}. <b>Giá trị nhỏ nhất</b> là ảnh phản chiếu của nó, bắt đầu từ ${c('Integer.MAX_VALUE')} và kiểm tra ${c('<')}; chữ số nhỏ nhất là ${M.DIG_MIN}.</p>
      <p><b>Phép đếm</b> số lần một tiêu chí được thoả bắt đầu từ 0 và cộng 1 bên trong một câu lệnh if: ${c("if (d % 2 == 1)")} đếm các chữ số lẻ, có ${D.odd} chữ số.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "Tổng, giá trị lớn nhất và phép đếm",
  },
  {
    kicker: '2.10', title: "Thuật toán trên chuỗi", sub: "đảo ngược và đếm chuỗi con",
    body: `
      <p class="lede">Thuật toán trên chuỗi di chuyển một chỉ số dọc theo chuỗi và lấy một chuỗi con tại mỗi vị trí: để <b>tạo chuỗi mới</b>, hoặc để <b>kiểm tra hay đếm các chuỗi con</b> có một tính chất nào đó.</p>
      <p>Để <b>đảo ngược</b> một chuỗi, hãy đặt mỗi ký tự lên trước phần đã xây dựng được. ${c('substring(i, i + 1)')} là ký tự đơn tại chỉ số ${c('i')}:</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} lớn dần ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}. (${c("rev = rev + word.substring(i, i + 1)")} sẽ sao chép nguyên từ đó.)</p>
      <p>Để <b>đếm</b> các chuỗi con thoả một tiêu chí, hãy trượt một cửa sổ dọc theo chuỗi và kiểm tra từng chuỗi:</p>
      ${pre(M.CNT_CODE)}
      <p>Cửa sổ ${c(`substring(i, i + ${M.STR.find.length})`)} xét ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}: ${M.CNT} khớp, nên ${c('count')} là ${M.CNT}. Cửa sổ cuối cùng bắt đầu ở chỉ số ${M.CNT_T.at(-1).i}, nên ${c('i')} phải dừng ở dưới ${c(`s.length() - ${M.STR.find.length - 1}`)}; thêm một bước nữa, ${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} vượt quá cuối chuỗi và ném ra ${c('StringIndexOutOfBoundsException')}.</p>
      <p>So sánh các chuỗi con bằng ${c('equals')}. Để <b>tìm xem</b> có chuỗi con nào mang tính chất đó không, cùng vòng lặp ấy có thể dừng ở chuỗi đầu tiên tìm thấy, hoặc ${c('indexOf')} trả về vị trí một chuỗi con cho trước xuất hiện lần đầu, và −1 nếu không có.</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "Đảo ngược và đếm",
  },
  {
    kicker: '2.11', title: "Vòng lặp lồng nhau", sub: "một vòng lặp bên trong một vòng lặp",
    body: `
      <p class="lede"><b>Phép lặp lồng nhau</b> là một vòng lặp nằm trong thân của một vòng lặp khác. Vòng lặp trong chạy hết mọi lần lặp của nó trước khi vòng lặp ngoài chuyển sang lần lặp tiếp theo.</p>
      ${pre(M.GRID_CODE)}
      <p>Với ${c("r = 0")}, vòng lặp trong chạy ${c('c')} từ 0 đến ${G.cols - 1}; rồi ${c('println')} kết thúc dòng, và chỉ khi đó ${c('r')} mới thành 1. Hình ở trên làm sáng lưới từng ô một, hàng này đến hàng khác: thân vòng lặp trong chạy ${G.rows} × ${G.cols} = ${M.GRID_INNER} lần và in ra</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>Cận của vòng lặp trong có thể phụ thuộc vào biến của vòng lặp ngoài. Ở đây vòng lặp trong chạy ${c("r + 1")} lần, nên các lượt lặp là ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}:</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} kết thúc ở ${M.TRI.count}, một hình tam giác thay vì hình chữ nhật.</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "Một lưới, từng hàng một",
  },
  {
    kicker: '2.12', title: "Phân tích thời gian chạy không hình thức", sub: "đếm số lần một câu lệnh chạy",
    body: `
      <p class="lede"><b>Số lần thực thi câu lệnh</b> là số lần một câu lệnh chạy. Thường người ta tìm nó một cách không hình thức, bằng cách lần theo vài lượt lặp và lập luận về các vòng lặp.</p>
      ${pre(M.RT_ONE)}
      <p>Với ${c('i')} từ 0 đến ${c("n − 1")}, ${c('count++')} chạy ${c('n')} lần. Phép kiểm tra ${c("i < n")} chạy ${c("n + 1")} lần: thêm một lần nữa, để kết thúc vòng lặp.</p>
      ${pre(M.RT_TWO)}
      <p>Khi lồng nhau, mỗi lượt trong ${c('n')} lượt của vòng lặp ngoài chạy vòng lặp trong ${c('n')} lần: ${c('count++')} chạy ${c("n × n")} lần. Với ${c(`n = ${nRT}`)} đó là ${M.countOne(nRT)} so với ${M.countTwo(nRT)}; với ${c(`n = ${M.RT.nMax}`)}, là ${M.countOne(M.RT.nMax)} so với ${M.countTwo(M.RT.nMax)}. Hình tăng cả hai khi ${c('n')} tăng lên: nhân đôi ${c('n')} thì một số tăng gấp đôi còn số kia tăng gấp bốn.</p>
      <p>Hãy đếm từ cận của vòng lặp. ${c("for (int i = 1; i <= n; i++)")} cũng chạy ${c('n')} lần; ${c("i < n")} bắt đầu từ 1 chạy ${c("n − 1")}; một hình tam giác như ở trang trước chạy 1 + 2 + … + ${c('n')} lần. So sánh các số đếm như vậy là cách để nói vòng lặp này nhanh hơn vòng lặp kia mà không cần đồng hồ bấm giờ.</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n so với n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "Thuật toán dưới dạng lưu đồ: hình chữ nhật là các bước, hình thoi là các quyết định đúng hoặc sai, và mũi tên chạy ngược lên ở bên trái là phép lặp.", facts: () => [['decisions', "2 (vòng lặp, if)"], ["lần kiểm tra điều kiện", M.FLOW_TESTS], ["bước đã đếm", M.FLOW_STEPS]] },
  token: { text: "Điểm đang thực thi: từng câu lệnh một, theo thứ tự, trừ khi một quyết định đưa nó sang một nhánh hoặc quay ngược lên vòng lặp.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "Các biến, dưới dạng những ô chứa giá trị. Một giá trị chỉ đổi khi có câu lệnh gán cho nó.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n đi", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "Hai biến int. So sánh chúng chỉ đọc giá trị của chúng và không thay đổi biến nào.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "Mỗi biểu thức quan hệ cho giá trị boolean: màu đỏ là true, màu thường là false.", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "Vị trí của a (đỏ) và b (xanh) trên trục số: < và > hỏi số nào nằm xa hơn về bên trái.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "Một if-else: điều kiện được kiểm tra một lần, rồi chạy đúng một trong hai thân, và hai nhánh gặp lại nhau sau đó.", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "Biến mà điều kiện đọc, và những gì đã in ra cho đến lúc này.", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "Các điều kiện, kiểm tra từ trên xuống. Điều kiện đúng đầu tiên bắt lấy giá trị; những điều kiện bên dưới bị bỏ qua, không được kiểm tra.", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "Bốn đoạn. Chạy nhiều nhất một đoạn; else chỉ chạy khi không điều kiện nào đúng.", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "Điểm đang được xếp loại, và loại mà chuỗi điều kiện gán.", facts: () => [['scores', L.scores.join(', ')], [`nếu sai thứ tự, ${L.scores[1]} nhận`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "if ngoài. Khi điều kiện của nó sai, dấu hiệu đi vòng qua mọi thứ bên trong.", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "if-else trong, nằm trong thân của if ngoài. Điều kiện của nó chỉ được tính khi điều kiện ngoài đúng.", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "Hai biến, và đầu ra.", facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}, ${cs[1] ? 'permit' : "không có giấy phép"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "Hai biến boolean có bốn tổ hợp, nên bảng có bốn hàng.", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; chỉ đúng khi cả hai đúng; || khi một trong hai đúng; ! đảo giá trị. Màu đỏ là true.", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "Toán hạng bên trái luôn được tính trước.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "Toán hạng bên phải chỉ chạy khi toán hạng bên trái chưa quyết định được kết quả. Bỏ qua nó ở đây giúp tránh chia cho không.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["được tính trong &amp;&amp;", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["được tính trong ||", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "Giá trị của cả biểu thức.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "Biến mà cả hai biểu thức đều kiểm tra.", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "Mọi tổ hợp của a và b: bảng chân trị cần đủ cả bốn.", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} và ${esc(M.DEM[0].r)}: giống nhau ở mọi hàng, nên chúng tương đương.`, facts: () => [["hàng khớp", `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} trên 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} và ${esc(M.DEM[1].r)}: giống nhau ở mọi hàng, nên chúng tương đương.`, facts: () => [["hàng khớp", `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} trên 4`]] },
  vars: { text: "Mỗi biến giữ một tham chiếu (mũi tên), hoặc null. s1 và s2 giữ cùng một tham chiếu.", facts: () => [["s1, s2", "đối tượng 1"], ['s3', "đối tượng 2"], ['s4', 'null']] },
  objs: { text: `Hai đối tượng String riêng biệt, cùng là "${M.REFS.word}". == phân biệt được chúng; equals thì không.`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "== trên tham chiếu: cùng một đối tượng? equals: cùng nội dung?", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "Các biến của vòng lặp: sum tích luỹ, k đếm và điều khiển vòng lặp.", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "println sau vòng lặp chạy một lần, khi điều kiện cuối cùng sai.", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "Mỗi lần kiểm tra điều kiện có một hàng. Hàng cuối là false: vòng lặp kết thúc ở đó.", facts: () => [['checks', M.WHILE_TESTS], ["thân chạy", M.WHILE_BODY]] },
  never: { text: "Điều kiện sai ngay lần kiểm tra đầu tiên, nên thân chạy không lần nào.", facts: () => [["k lúc đầu", M.ERR[0].k0], ["thân chạy", 0]] },
  forever: { text: "k tăng 2 mỗi lần từ 1, nên không bao giờ bằng 6: k != 6 luôn đúng và vòng lặp không bao giờ kết thúc.", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k &lt; 5 là false khi k bằng 5, nên 5 không bao giờ được in: thiếu một lượt lặp.", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "Phần khởi tạo chạy một lần, trước mọi thứ khác, và khai báo biến điều khiển vòng lặp.", facts: () => [['runs', forCount('init')]] },
  forring: { text: "Vòng lặp: kiểm tra, thân, cập nhật, kiểm tra lại. Phần cập nhật đến sau toàn bộ thân.", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "Biến điều khiển vòng lặp, và đầu ra.", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 là chữ số cuối; n / 10 bỏ nó đi. Lặp lại cho đến khi n bằng 0.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "Khai báo trước vòng lặp, cập nhật bên trong: một tổng, một giá trị lớn nhất, và số chữ số lẻ.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "Mỗi ký tự được đặt lên trước phần đã xây dựng: ký tự cuối cùng thành ký tự đầu.", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "Một cửa sổ hai chữ cái trượt dọc theo chuỗi; mỗi lần chuỗi con của nó bằng chuỗi cần tìm, count tăng lên.", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "Mỗi hàng là một lượt của vòng lặp ngoài; mỗi ô là một lượt của vòng lặp trong. Vòng lặp trong hoàn tất trước khi vòng lặp ngoài đi tiếp.", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["thân vòng lặp trong chạy", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print giữ nguyên dòng; println kết thúc dòng sau mỗi hàng.", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "Một vòng lặp: thân chạy n lần.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ chạy", M.countOne(n)], ["i < n được kiểm tra", M.testsOne(n)]]; } },
  rttwo: { text: "Vòng lặp lồng nhau: n lượt của một vòng lặp n lượt, tổng cộng n × n.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ chạy", M.countTwo(n)]]; } },
};
