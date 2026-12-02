// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "Chương 2", title: "Quyết định và vòng lặp", sub: "if, while và for",
    body: `
      <p class="lede">Các dòng của một chương trình chạy theo thứ tự, lần lượt từng dòng, cho đến khi có thứ gì đó thay đổi luồng chạy: một <b>điều kiện</b> quyết định một khối có chạy hay không, hoặc một <b>vòng lặp</b> chạy đi chạy lại một khối.</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>Hình chạy nó. Khi <code>n</code> còn lớn hơn 0, thân vòng lặp chạy: <code>n % 10</code> là chữ số cuối, được cộng vào <code>total</code>, và <code>n //= 10</code> bỏ chữ số đó đi. Sau ${passes(T.digits, 3)} lượt, <code>n</code> bằng 0, điều kiện là False, và chương trình đi tiếp qua vòng lặp để in ${outLines(T.digits)[0]}, tổng các chữ số của ${n0}.</p>
      ${tbl(['pass', "n sau lượt đó", "total sau lượt đó"], digitRows)}
      <p>Một bảng như thế này, mỗi lượt một hàng với giá trị của từng tên, là một <b>bảng theo dõi</b>: cách chắc chắn nhất để thấy một vòng lặp làm gì, và để tìm xem nó sai ở đâu.</p>
      <p>Các dòng bên trong vòng lặp là <b>thân</b> của nó, được đánh dấu bằng <b>thụt lề</b>: Python không có dấu ngoặc nhọn, nên chính việc thụt lề cho biết dòng nào thuộc về <code>while</code>. Bốn khoảng trắng mỗi cấp là quy ước. Dòng mở một khối kết thúc bằng dấu hai chấm.</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "Một vòng lặp, từng lượt một",
  },
  {
    kicker: '2.1', title: "Điều kiện", sub: "phép so sánh, and, or, not",
    body: `
      <p class="lede">Một <b>điều kiện</b> là một biểu thức có giá trị <code>True</code> hoặc <code>False</code>. Các phép so sánh <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> và <code>&gt;=</code> đều cho ra một giá trị như vậy.</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> gán còn <code>==</code> so sánh: <code>age == 16</code> đặt một câu hỏi, <code>age = 16</code> gắn một tên. <code>and</code> là True khi cả hai vế đều True, <code>or</code> khi có ít nhất một vế True, và <code>not</code> đảo một giá trị. <code>not</code> kết hợp chặt nhất, rồi đến <code>and</code>, rồi <code>or</code>. Python cũng cho phép so sánh <b>chuỗi</b>: <code>13 &lt;= age &lt;= 19</code> nghĩa là <code>13 &lt;= age and age &lt;= 19</code>.</p>
      <p><code>and</code> và <code>or</code> <b>đánh giá tắt</b>: chúng dừng ngay khi đã biết đáp án. Ở dòng 5, <code>age == 16</code> đã là True, nên <code>or</code> không bao giờ tính <code>age / 0</code>, và không có ZeroDivisionError: nó in ${bl[3]}. Đặt phép kiểm tra an toàn lên trước (<code>x != 0 and 10 / x &gt; 1</code>) là một cách bảo vệ phổ biến. Chúng cũng trả về toán hạng đã quyết định kết quả, không phải lúc nào cũng là True hay False: <code>"" or "guest"</code> và <code>0 and 5</code> là ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}.</p>
      <p>Mọi giá trị đều có thể đứng làm điều kiện. Các giá trị <b>falsy</b> được coi là False: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, chuỗi rỗng và các vùng chứa rỗng. Mọi thứ còn lại là <b>truthy</b>, kể cả chuỗi <code>"0"</code>: dòng cuối cùng in ${bl[4]}.</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "Điều kiện",
  },
  {
    kicker: '2.2', title: "if, elif và else", sub: "điều kiện đúng đầu tiên thắng",
    body: `
      <p class="lede"><code>if</code> chỉ chạy khối của nó khi điều kiện đúng. <code>elif</code> (“else if”) thêm một phép thử khác, chỉ được thử nếu mọi phép thử phía trên đều sai, và <code>else</code> bắt phần còn lại.</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>Các phép thử chạy từ trên xuống, và phép thử đúng <b>đầu tiên</b> thắng: khối của nó chạy, và phần còn lại của chuỗi bị bỏ qua. Điểm ${val(T.grade, 'score')} không qua <code>score &gt;= 90</code>, qua <code>score &gt;= 80</code>, và nhận ${val(T.grade, 'grade')}; nó cũng đạt ít nhất 70, nhưng phép thử đó không bao giờ được thực hiện. Hình thả bốn điểm số xuống chiếc thang.</p>
      ${tbl(['score', "phép thử đúng đầu tiên", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>Vì vậy thứ tự các phép thử rất quan trọng: nếu <code>score &gt;= 70</code> đứng đầu, mọi điểm đạt đều sẽ được điểm C. Một <code>if</code> không cần <code>elif</code> hay <code>else</code>; không có <code>else</code>, không có gì chạy khi mọi phép thử đều sai. Các câu lệnh <code>if</code> riêng rẽ, khác với một chuỗi <code>elif</code>, được thử độc lập từng câu.</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "Một chuỗi if / elif / else",
  },
  {
    kicker: '2.3', title: "Vòng lặp while", sub: "lặp cho đến khi điều kiện sai",
    body: `
      <p class="lede">Một vòng lặp <code>while</code> kiểm tra điều kiện của nó, chạy thân nếu điều kiện đúng, rồi quay lại kiểm tra tiếp. Khi phép thử sai, chương trình đi tiếp sau vòng lặp.</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> nhân đôi mỗi lượt: ${dbSeq.join(', ')}. Sau ${dbSteps} lượt nó là ${dbN}, phép thử <code>n &lt;= 20</code> sai, và vòng lặp kết thúc. Thân vòng lặp không bao giờ chạy khi <code>n</code> lớn hơn 20, nhưng <code>n</code> có thể kết thúc ở giá trị lớn hơn 20: phép thử chỉ diễn ra ở đầu mỗi lượt.</p>
      <p>Mỗi lượt phải tiến gần hơn tới việc làm điều kiện sai. Nếu không có gì trong thân thay đổi <code>n</code>, vòng lặp không bao giờ kết thúc: một <b>vòng lặp vô hạn</b> (dừng một chương trình đang chạy bằng Ctrl-C). Nếu điều kiện sai ngay từ đầu, thân chạy không lần nào.</p>
      <p>Dùng <code>while</code> khi số lượt không biết trước: cho đến khi người dùng gõ “quit”, cho đến khi một giá trị đủ gần, cho đến khi hết chữ số.</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "Nhân đôi cho đến khi vượt 20",
  },
  {
    kicker: '2.4', title: "vòng lặp for và range", sub: "mỗi phần tử một lượt",
    body: `
      <p class="lede">Một vòng lặp <code>for</code> chạy thân của nó một lần cho mỗi phần tử của một dãy, gắn biến vòng lặp vào từng phần tử lần lượt. <code>range</code> tạo một dãy số nguyên để lặp qua.</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … đến stop nhưng không bao gồm stop"], ["<code>range(start, stop)</code>", "start, start + 1, … không bao gồm stop"], ["<code>range(start, stop, step)</code>", "start, start + step, …, dừng trước stop; bước âm thì đếm ngược"]])}
      <p>Hình nhảy dọc theo các số nguyên. <code>stop</code> không bao giờ được bao gồm, nên <code>range(5)</code> có đúng 5 giá trị, từ 0 đến 4, và <code>range(a, b)</code> có <code>b - a</code> giá trị. ${code('range(2, 11, 3)')} dừng ở 8, vì bước kế tiếp, 11, không nhỏ hơn 11. Với bước âm, <code>range(10, 0, -3)</code> đếm ngược khi còn lớn hơn 0.</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>Một chuỗi cũng là một dãy: <code>for ch in "abc"</code> lấy các ký tự của nó theo thứ tự. Dùng <code>for</code> khi biết trước số lượt (mỗi phần tử, hoặc <i>n</i> lần), và <code>while</code> khi không biết.</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "Tích lũy", sub: "một tổng và một số đếm, được xây dựng dần qua từng lượt",
    body: `
      <p class="lede">Nhiều vòng lặp xây dựng một đáp án: một tên được đặt trước vòng lặp (<b>biến tích lũy</b>), được cập nhật mỗi lượt, và được dùng sau vòng lặp.</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> và <code>count</code> bắt đầu từ 0. Vòng lặp đi qua <code>k</code> = 1 đến 5; <code>if</code> chỉ cho các số lẻ đi qua, nên <code>total</code> thành ${acSeq.slice(0, -1).join(', ')}, rồi ${acTotal} (${acKs.join(' + ')}) và <code>count</code> thành ${acCount}. Hình cho thấy mỗi thay đổi của tên ngay khi nó xảy ra.</p>
      <p>Mẫu này có ba phần, và mỗi lỗi có một triệu chứng kinh điển. Quên đặt biến tích lũy trước vòng lặp thì <code>+=</code> đầu tiên phát sinh một NameError. Đặt nó <i>bên trong</i> vòng lặp thì nó bị khởi động lại ở mỗi lượt. In nó bên trong vòng lặp thì bạn nhận được mọi tổng riêng phần thay vì đáp án.</p>
      <p>Giá trị khởi đầu phải hợp với phép toán: 0 cho tổng hay số đếm, 1 cho tích, <code>""</code> để xây một chuỗi, và phần tử đầu tiên (hoặc <code>None</code>) cho giá trị lớn nhất.</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "Tổng và số đếm các số lẻ",
  },
  {
    kicker: '2.6', title: "Vòng lặp lồng nhau", sub: "một vòng lặp bên trong một vòng lặp",
    body: `
      <p class="lede">Thân của một vòng lặp có thể chứa một vòng lặp khác. Vòng lặp trong chạy hết mọi lượt của nó cho mỗi một lượt của vòng lặp ngoài.</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>Vòng lặp ngoài đặt <code>row</code> lần lượt là 1, 2 và 3. Với mỗi giá trị, <code>line</code> bắt đầu rỗng và vòng lặp trong thêm một dấu sao mỗi lượt, tổng cộng <code>row</code> lượt, trước khi dòng được in. Phạm vi của vòng lặp trong phụ thuộc vào biến của vòng ngoài, nên tạo thành hình tam giác; thân vòng lặp trong chạy ${rows.join(' + ')} = ${passes(T.nested, 3)} lần tổng cộng.</p>
      <p>Với các phạm vi cố định, số lần nhân lên: một vòng ngoài 10 lượt bao quanh một vòng trong 10 lượt chạy thân vòng trong 100 lần. Tích đó là lý do các vòng lặp lồng nhau chậm với dữ liệu lớn (Chương 7).</p>
      <p>Thụt lề cho biết một dòng thuộc vòng lặp nào: <code>print(line)</code> nằm trong thân của vòng ngoài nhưng không nằm trong thân vòng trong, nên nó chạy một lần cho mỗi hàng.</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "Một vòng lặp trong cho mỗi hàng",
  },
  {
    kicker: '2.7', title: "break và continue", sub: "rời khỏi vòng lặp sớm",
    body: `
      <p class="lede"><code>continue</code> bỏ qua phần còn lại của lượt hiện tại và sang lượt kế tiếp. <code>break</code> rời khỏi vòng lặp ngay lập tức.</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> không bao giờ tự dừng: <code>break</code> là lối thoát duy nhất. ${j0 + 1} là số lẻ nhưng không chia hết cho 7; ${j0 + 2} là số chẵn, nên <code>continue</code> bỏ qua phép thử bên dưới; ${outLines(T.jump)[0]} là số lẻ và chia hết cho 7, nên <code>break</code> kết thúc vòng lặp. Python chuyển tới dòng đầu tiên sau vòng lặp.</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>Một vòng lặp có thể có khối <code>else</code>, chỉ chạy nếu vòng lặp kết thúc mà không gặp <code>break</code>. Ở đây không có ước nào từ 2 đến 6 chia hết 7, vòng lặp chạy hết, và <code>else</code> báo rằng 7 là số nguyên tố. <code>break</code> và <code>continue</code> chỉ ảnh hưởng đến vòng lặp trong cùng chứa chúng.</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "Bỏ qua, rồi dừng",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "Các điều kiện, được thử theo thứ tự. Điều kiện đúng đầu tiên quyết định; những điều kiện còn lại không bao giờ được thử.", facts: s => [['score', la(s).s], ["đúng đầu tiên", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "không có: else"]] },
  links: { text: "Nếu một phép thử sai, sang phép kế tiếp; nếu nó đúng, khối của nó chạy và chuỗi kết thúc.", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "Bốn khối. Với mỗi điểm số, đúng một khối chạy.", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "Điểm số đang được xếp loại, rơi xuống điều kiện đúng đầu tiên.", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "Các số nguyên từ 0 đến 12, mà range đếm dọc theo.", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "Mỗi bước cộng step vào giá trị trước: tiến lên với bước dương, lùi lại với bước âm.", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop: range kết thúc trước khi đến nó, nên nó không bao giờ là một trong các giá trị.", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
