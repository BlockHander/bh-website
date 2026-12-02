// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Giá trị, tên và kiểu dữ liệu", sub: "thứ mà một chương trình làm việc với",
    body: `
      <p class="lede">Một chương trình làm việc với các <b>giá trị</b>: số, văn bản, đúng và sai. Trong Python mọi giá trị đều là một <b>đối tượng</b> có kiểu, và một <b>tên</b> (một biến) tham chiếu tới một đối tượng.</p>
      ${pre(T.names.code, ['', "best tham chiếu tới cùng số 42", "một đối tượng mới, 43; best không đổi", '', "hai tên, một chuỗi"])}
      <p>Hình chạy các dòng này. ${code("score = 42")} tạo một đối tượng int 42 và gắn tên ${code('score')} vào nó. ${code("best = score")} gắn một tên thứ hai vào <i>cùng</i> đối tượng đó: không có gì được sao chép. ${code("score = score + 1")} tính một đối tượng mới, ${val(T.names, 'score')}, và trỏ ${code('score')} vào nó; ${code('best')} vẫn tham chiếu tới ${val(T.names, 'best')}.</p>
      <p>Đó là ý nghĩa của <code>=</code> trong Python: <b>phép gán gắn một tên vào một đối tượng</b>. Nó không bao giờ thay đổi đối tượng. Số nguyên và chuỗi hoàn toàn không thể thay đổi (chúng là <b>bất biến</b>), nên với chúng sự khác biệt hiếm khi lộ ra. Nó quan trọng với danh sách (Chương 4), nơi hai tên của một danh sách thấy được các thay đổi của nhau.</p>
      <p>Một tên gồm chữ cái, chữ số và dấu gạch dưới, không bắt đầu bằng chữ số, và phân biệt hoa thường (${code('score')} và ${code("Điểm")} là hai tên khác nhau). Các từ khóa của Python (${code('if')}, ${code('for')}, ${code('def')}, ${code("Đúng")} …) không thể làm tên. Theo quy ước, tên viết thường với dấu gạch dưới: ${code('next_year')}.</p>
      <p>Đây là chương đầu tiên trong bảy chương của một môn lập trình năm đầu đại học (thường gọi là CS1), bằng Python 3: giá trị và kiểu, quyết định và vòng lặp, hàm, danh sách, từ điển và tệp, lớp và ngoại lệ, và tìm kiếm và sắp xếp. Mọi chương trình trên các trang này đều được chạy trong Python ${PYTHON}, và các hình phát lại những gì nó đã làm.</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "Tên và đối tượng",
  },
  {
    kicker: '1.1', title: "Chương trình và lỗi", sub: "trình thông dịch chạy từng dòng một",
    body: `
      <p class="lede">Một chương trình Python là một tệp văn bản gồm các <b>câu lệnh</b>. <b>Trình thông dịch</b> (CPython, bản tiêu chuẩn) đọc cả tệp, dịch nó sang bytecode, và chạy các câu lệnh theo thứ tự, từ trên xuống dưới.</p>
      <p>Mã có thể được gõ vào trình thông dịch từng dòng một (<b>shell tương tác</b>, với dấu nhắc <code>&gt;&gt;&gt;</code>), hoặc được lưu thành tệp <code>.py</code> và chạy toàn bộ. Mọi thứ sau dấu <code>#</code> trên một dòng là một <b>chú thích</b>, dành cho con người; Python bỏ qua nó.</p>
      <p>Chương trình có thể sai theo ba cách.</p>
      ${pre(T.syntax.code, ['', "thiếu :"])}
      <p>Một <b>lỗi cú pháp</b> vi phạm quy tắc của ngôn ngữ. Python phát hiện nó khi đọc tệp, trước khi có gì chạy: chương trình này dừng với một ${code(T.syntax.err.type)} ở dòng ${T.syntax.err.line + 1}, và ngay cả dòng đầu tiên của nó cũng không bao giờ được in.</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p>Một <b>lỗi lúc chạy</b> (một <b>ngoại lệ</b>) xảy ra trong khi chương trình chạy. Hình chạy chương trình này: các dòng trước dòng ${T.crash.err.line + 1} chạy và in ra, rồi phép chia cho không phát sinh ${code(T.crash.err.type)}, và chương trình dừng với một <b>traceback</b> nêu tên dòng và lỗi. Dòng ${T.crash.code.length} không bao giờ chạy. (Chương 6 chỉ cách bắt một ngoại lệ thay vì để nó dừng chương trình.)</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p>Một <b>lỗi logic</b> chạy mà không phàn nàn gì và cho đáp án sai: trung bình của 7 và 8 là 7.5, không phải ${outLines(T.logic)[0]}. Phép chia đi trước phép cộng (trang 1.3), nên chương trình này tính 7 + 4.0. Chỉ có <b>kiểm thử</b>, chạy chương trình trên các đầu vào đã biết đáp án, mới tìm ra lỗi logic.</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "Một ngoại lệ dừng chương trình",
  },
  {
    kicker: '1.2', title: "Kiểu", sub: "int, float, str, bool và None",
    body: `
      <p class="lede">Mỗi đối tượng có một <b>kiểu</b>, quyết định nó có thể chứa những giá trị nào và có thể làm gì với nó. <code>type(x)</code> nêu tên kiểu đó.</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "số nguyên, kích thước bất kỳ", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "số có phần thập phân", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "văn bản: một dãy ký tự", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "các giá trị đúng sai", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "một giá trị có nghĩa là “không có gì”", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>Một tên không có kiểu riêng; đối tượng mà nó tham chiếu tới mới có. Python là ngôn ngữ <b>định kiểu động</b>: cùng một tên có thể tham chiếu tới một số nguyên bây giờ và một chuỗi sau đó, và một lỗi kiểu chỉ hiện ra khi chạy một dòng không thể làm việc với kiểu mà nó nhận được.</p>
      <p><code>n == x</code> so sánh các giá trị: số nguyên 7 bằng số thực 7.0, nên <code>ok</code> là ${val(T.types, 'ok')}. Nhưng một chuỗi không bao giờ bằng một số, nên <code>s == n</code> là ${outLines(T.types)[2]}: <code>"7"</code> là văn bản tình cờ trông giống một con số.</p>
      <p>Từ đây trở đi, hình ghi các giá trị nhỏ (số, chuỗi, <code>True</code>, <code>None</code>) ngay trong ô của tên tham chiếu tới chúng, như hầu hết các sơ đồ; danh sách và các đối tượng thay đổi được khác có ô và mũi tên riêng.</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "Năm giá trị, bốn kiểu",
  },
  {
    kicker: '1.3', title: "Số học", sub: '/, //, % and **',
    body: `
      <p class="lede">Python có bảy toán tử số học: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (chia), <code>//</code> (chia nguyên), <code>%</code> (số dư) và <code>**</code> (lũy thừa).</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> luôn cho một số thực, kể cả với <code>6 / 3</code> (${ar6}). <code>//</code> đếm các bước nhảy nguyên: ${code(`17 // 5`)} là ${a17.q}, và <code>%</code> cho phần còn dư, ${a17.r}. Cùng nhau chúng luôn thỏa mãn <code>(a // b) * b + a % b == a</code>.</p>
      <p>Hình nhảy dọc trục số. Phép chia nguyên làm tròn <b>xuống</b>, về phía âm vô cùng, không phải về phía không: ${code('-17 // 5')} là ${m17.q} (bốn bước nhảy 5 sang trái đến −20, qua −17), và số dư là ${m17.r}, đường quay lại −17. Java và C sẽ cho ${F.trunc} ở đây; Python giữ dấu của số dư giống dấu của số chia.</p>
      <p><b>Độ ưu tiên</b>: <code>**</code> trước, rồi <code>*</code> <code>/</code> <code>//</code> <code>%</code>, rồi <code>+</code> <code>-</code>; các toán tử cùng cấp đi từ trái sang phải, trừ <code>**</code>, đi từ phải sang trái (<code>2 ** 3 ** 2</code> là 2<sup>9</sup> = ${tower}). Vậy ${code('2 + 3 * 4 ** 2')} là 2 + 3 × 16 = ${arPrec}. Dấu ngoặc đơn ghi đè tất cả. Dấu <code>-</code> kết hợp lỏng hơn <code>**</code>: <code>-2 ** 2</code> là ${neg.replace('-', '−')}.</p>
      <p>Một số nguyên và một số thực cùng nhau cho một số thực (<code>1 + 2.0</code> là ${ar1}). <code>x += 1</code> là viết tắt của <code>x = x + 1</code>, và tương tự với <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code> và <code>**=</code>.</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "Chia nguyên",
  },
  {
    kicker: '1.4', title: "Số thực và số nguyên", sub: "gần đúng, và chính xác",
    body: `
      <p class="lede">Một <b>số thực</b> (float) được lưu trong 64 bit dưới dạng phân số nhị phân (một số double theo IEEE 754): khoảng 15 đến 17 chữ số có nghĩa. Hầu hết các phân số thập phân, như 0.1, không có dạng nhị phân chính xác, nên một số thực là giá trị gần nhất có thể có.</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>Hình cộng 0.1 và 0.2 trên trục số, rồi phóng to nơi tổng rơi vào. Gần 0.3, các số double cách nhau 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)}. Số thực 0.3 nằm giữa hai số double và được lưu là số thấp hơn, ${M.exact(L.near, 20)}…; các sai số làm tròn trong 0.1 và 0.2 đưa tổng tới số ${L.isNext ? "liền kề" : 'other'}, ${M.exact(L.sum, 20)}…, được in ra là ${flSum}.</p>
      <p>Vậy ${code('0.1 + 0.2 == 0.3')} là ${flEq}. Đừng bao giờ kiểm tra số thực bằng <code>==</code>: hãy kiểm tra xem chúng có gần nhau không (${code("abs(total - 0.3) < 1e-9")} là ${flClose}, <code>math.isclose(total, 0.3)</code> cũng vậy), và chỉ làm tròn để hiển thị: ${code('round(total, 2)')} cho ${flRound}. (<code>round</code> đưa một nửa chính xác về số chẵn lân cận: <code>round(2.5)</code>, <code>round(3.5)</code> và <code>round(-2.5)</code> là ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}.)</p>
      <p>Số nguyên không có giới hạn như vậy: Python giữ mọi chữ số, nhiều đến đâu cũng được. ${code('2 ** 100')} là ${flBig}, chính xác. (Một số thực chỉ có thể gần đúng: <code>2.0 ** 100</code> in ra là ${code(flApprox)}, ${flApprox.split('e')[0].replace('.', '').length} trong ${flBig.length} chữ số đó.)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2, được phóng to",
  },
  {
    kicker: '1.5', title: "Dây", sub: "các ký tự theo thứ tự, được đánh chỉ số từ cả hai đầu",
    body: `
      <p class="lede">Một <b>chuỗi</b> (<code>str</code>) là một dãy ký tự, viết trong dấu nháy đơn hoặc nháy kép: <code>'Ada'</code> và <code>"Ada"</code> là cùng một chuỗi.</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> là số ký tự, ${stLen}. Mỗi ký tự có một <b>chỉ số</b>, đếm từ 0 ở đầu, nên ký tự cuối ở <code>len(word) - 1</code>. Chỉ số âm đếm từ phía sau: <code>word[-1]</code> là ký tự cuối. <code>word[i]</code> cho một chuỗi mới gồm một ký tự (Python không có kiểu ký tự riêng).</p>
      <p><code>+</code> nối hai chuỗi (<b>phép ghép</b>) và <code>*</code> lặp một chuỗi: ${code("word + \"!\" * 3")} là ${stCat} (<code>*</code> trước, như trong số học). Trộn một chuỗi và một số bằng <code>+</code> là lỗi: <code>"Age: " + 16</code> phát sinh một <code>TypeError</code>; hãy chuyển đổi trước, bằng <code>str(16)</code>.</p>
      <p>Chuỗi là <b>bất biến</b>: không phép toán nào thay đổi một đối tượng chuỗi. Dòng cuối cùng thử làm vậy, và Python từ chối: <i>${esc(errText(T.strings))}</i>. Mọi phép toán trên chuỗi (Chương 4 có nhiều hơn nữa) tạo ra một chuỗi mới. Một chỉ số vượt quá cuối, như <code>word[6]</code>, phát sinh một <code>IndexError</code>.</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Chỉ số từ cả hai đầu",
  },
  {
    kicker: '1.6', title: "Nhập và chuyển đổi", sub: "input() luôn cho một chuỗi",
    body: `
      <p class="lede"><code>input(prompt)</code> in dấu nhắc, chờ người dùng gõ một dòng và nhấn Enter, rồi trả về những gì đã gõ, dưới dạng một <b>chuỗi</b>, không kèm ký tự xuống dòng.</p>
      ${pre(T.input.code)}
      <p>Người dùng đã gõ ${code(typed)}:</p>
      ${outPre(T.input)}
      <p><code>age</code> tham chiếu tới chuỗi ${val(T.input, 'age')}, không phải con số, nên <code>age + "1"</code> nối hai chuỗi: ${inCat}. Để làm phép tính, hãy chuyển đổi trước: <code>int(age)</code> là số nguyên ${typed}, và ${code("int(age) + 1")} là ${inAdd}.</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "một int", `<code>int("16")</code> là ${cv16}; <code>int(16.9)</code> là ${cv169} và <code>int(-16.9)</code> là ${cvNeg.replace('-', '−')} (nó bỏ phần thập phân)`], ["<code>float(x)</code>", "một số thực", `<code>float("2.5")</code> là ${cvF}`], ["<code>str(x)</code>", "một chuỗi", `<code>str(16)</code> là <code>${esc(cvS)}</code>`]])}
      <p>Một chuỗi không giống con số được yêu cầu thì không thể chuyển đổi: <code>int("16.5")</code> và <code>int("sixteen")</code> phát sinh một <code>ValueError</code>. Một chương trình thực sự sẽ kiểm tra những gì người dùng gõ, hoặc bắt lỗi (Chương 6).</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "input() trả về gì",
  },
  {
    kicker: '1.7', title: "In ra và f-string", sub: "sep, end và định dạng",
    body: `
      <p class="lede"><code>print</code> ghi các đối số của nó ra bảng điều khiển, phân cách bằng một khoảng trắng và kết thúc bằng một ký tự xuống dòng. <code>sep=</code> và <code>end=</code> thay đổi hai điều đó.</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} đặt một khoảng trắng giữa chúng. Với ${code("sep=\" | \"")}, chuỗi đó nằm giữa chúng thay thế. ${code("end=\" \"")} kết thúc dòng bằng một khoảng trắng thay vì ký tự xuống dòng, nên <code>print</code> kế tiếp tiếp tục trên cùng dòng: ${fmt[2]}.</p>
      <p>Một <b>f-string</b>, một chuỗi có chữ <code>f</code> đứng trước dấu nháy mở, đặt giá trị của mỗi biểu thức trong dấu ngoặc nhọn vào văn bản. Sau dấu hai chấm là một <b>đặc tả định dạng</b>: <code>.1f</code> hiển thị một số thực với một chữ số sau dấu chấm, đã làm tròn, nên ${val(T.format, 'score')} hiển thị là ${fmt[3].split(' ').at(-1)}.</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>: ba chữ số sau dấu chấm. <code>,</code>: dấu phẩy giữa các hàng nghìn. <code>.0%</code>: nhân 100, dưới dạng phần trăm. <code>5d</code>: một số nguyên, rộng 5 ký tự, căn phải.</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "Bảng điều khiển",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "Các số nguyên trên một trục số, cứ năm số thì đánh số một số.", facts: () => [['b', F.b]] },
  hops: { text: `a // b đếm các bước nhảy nguyên của b từ 0 hướng về a, và dừng ở bước cuối cùng chưa vượt qua a. Với a âm, đó là một bước nhảy qua phần nguyên: phép chia nguyên làm tròn xuống.`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "Bước nhảy đang được đếm.", facts: s => [["số bước nhảy cho đến nay", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b: khoảng cách từ bước nhảy nguyên cuối cùng đến a. Nó không bao giờ âm khi b dương.", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a, số bị chia.", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "Trục số từ 0 đến 0.5.", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 và 0.2, mỗi số được lưu là số double gần nó nhất, không số nào chính xác.", facts: () => [["0.1 được lưu là", M.exact(L.a, 22) + '…'], ["0.2 được lưu là", M.exact(L.b, 22) + '…']] },
  grid: { text: `Các số double gần 0.3, được phóng to. Mỗi số là một số nguyên chia cho một lũy thừa của 2; ở đây chúng cách nhau 2^${L.gapExp}, và không có gì nằm giữa chúng.`, facts: () => L.grid.map((v, i) => [['below', "0.3 được lưu là", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `Số thực 0.3, ở khoảng ${Math.round(L.truthAt * 100)}% quãng đường từ số double bên dưới nó đến số bên trên, nên nó được làm tròn xuống số bên dưới.`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "chưa"]] },
  chars: { text: `Chuỗi "${M.WORD}": ${M.WORD.length} ký tự, chỉ số từ 0 đến ${M.WORD.length - 1} tính từ đầu và từ −1 đến −${M.WORD.length} tính từ cuối.`, facts: () => [...M.WORD].map((c, i) => [`[${i}] or [${i - M.WORD.length}]`, c]) },
  pointer: { text: "Đánh chỉ số đọc một ký tự, và trả về nó dưới dạng một chuỗi mới có độ dài 1.", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "Chuỗi là bất biến: gán vào một chỉ số là một TypeError. Hãy tạo một chuỗi mới, chẳng hạn \"J\" + word[1:].", facts: () => [['error', esc(errText(T.strings))]] },
};
