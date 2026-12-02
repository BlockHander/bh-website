// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "Chương 3", title: "Hàm số", sub: "lời gọi, khung và đệ quy",
    body: `
      <p class="lede">Một <b>hàm</b> là một khối mã có tên, chạy khi nó được <b>gọi</b>. Nó nhận giá trị vào qua các <b>tham số</b> và trả một giá trị về bằng <code>return</code>.</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> không chạy thân hàm. Nó tạo một đối tượng hàm và gắn tên <code>area</code> vào đó, như <code>=</code> vẫn làm: bước đầu tiên của hình vẽ mũi tên đó.</p>
      <p>Một <b>lời gọi</b>, <code>area(3, 4)</code>, tạo một <b>khung</b> mới cho lời gọi, gắn các tham số <code>w</code> và <code>h</code> vào các đối số 3 và 4, và chạy thân hàm trong đó. <code>return w * h</code> kết thúc lời gọi; giá trị của nó, 12, thế chỗ lời gọi, nên <code>a</code> trở thành ${aA}. Khung đó rồi biến mất. Lời gọi thứ hai có một khung mới của riêng nó, với <code>w</code> gắn vào giá trị của <code>a</code>, và cho ${aB}.</p>
      <p>Hàm cho phép viết, kiểm thử và đọc một chương trình theo từng phần nhỏ, và cho phép dùng lại một phần mà không phải chép nó: đó là <b>phân rã bài toán</b>. Một hàm tốt làm một việc, và tên của nó nói rõ việc đó.</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "Mỗi lời gọi có một khung",
  },
  {
    kicker: '3.1', title: "Tham số và đối số", sub: "theo vị trí, theo từ khóa, và giá trị mặc định",
    body: `
      <p class="lede"><b>Tham số</b> là các tên trong phần định nghĩa hàm; <b>đối số</b> là các giá trị mà một lời gọi truyền vào. Mỗi lời gọi gắn các tham số vào các đối số của nó, trong một khung riêng.</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>Các đối số khớp với tham số <b>theo vị trí</b>, đầu với đầu. Một tham số có <b>giá trị mặc định</b> (<code>greeting="Hello"</code>) có thể bỏ qua: lời gọi đầu tiên truyền một đối số, và <code>greeting</code> là <code>"Hello"</code>. Một <b>đối số từ khóa</b> nêu tên tham số của nó, nên thứ tự không còn quan trọng: lời gọi thứ ba truyền <code>greeting</code> trước.</p>
      <p>Các tham số có giá trị mặc định đứng sau những tham số không có. Một lời gọi phải cung cấp mọi tham số không có giá trị mặc định:</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Giá trị mặc định được tính một lần, khi <code>def</code> chạy, không phải ở mỗi lời gọi. Với một số hay một chuỗi thì không bao giờ thành vấn đề; nhưng một danh sách mặc định sẽ là một danh sách duy nhất được mọi lời gọi dùng chung, nên hãy viết <code>items=None</code> và tạo danh sách bên trong hàm.</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "Ba lời gọi, ba khung",
  },
  {
    kicker: '3.2', title: "return và print", sub: "trả một giá trị về không phải là hiển thị nó",
    body: `
      <p class="lede"><code>print</code> hiển thị một giá trị trên bảng điều khiển. <code>return</code> trao một giá trị về cho đoạn mã đã gọi hàm. Chúng dễ bị nhầm lẫn, vì trong shell cả hai đều làm một giá trị hiện ra.</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> in 10, nhưng không trả về gì, và một hàm kết thúc mà không có <code>return</code> sẽ trả về <code>None</code>. Vì vậy <code>a</code> là ${val(T.ret, 'a')}, thứ mà dòng cuối cùng in ra. <code>double(5)</code> không in gì và trả về 10, nên <code>b</code> là ${val(T.ret, 'b')}, một giá trị mà chương trình có thể tiếp tục dùng.</p>
      <p>Nên ưu tiên các hàm trả về kết quả của chúng: một giá trị được trả về có thể được in, lưu, so sánh hoặc truyền cho hàm khác; một giá trị đã in chỉ có thể được đọc. <code>return</code> cũng kết thúc lời gọi ngay lập tức, kể cả từ bên trong một vòng lặp, nên một hàm có thể trả về ngay khi biết đáp án.</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print, hay return",
  },
  {
    kicker: '3.3', title: "Tên cục bộ và tên toàn cục", sub: "mỗi lời gọi có tên riêng",
    body: `
      <p class="lede">Một tên được gán bên trong một hàm là <b>cục bộ</b>: nó sống trong khung của lời gọi đó và biến mất khi lời gọi trả về. Các tên được gán bên ngoài mọi hàm là <b>toàn cục</b>.</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>Hình cho thấy hai <code>count</code>. Gán <code>count = 99</code> bên trong <code>bump</code> tạo một tên cục bộ mới trong khung của <code>bump</code>; <code>count</code> toàn cục không bị động tới, nên chương trình in ${scCount} và ${scResult}.</p>
      <p>Để tìm một tên, Python tìm trong khung cục bộ, rồi trong khung của hàm bao ngoài (nếu có), rồi các tên toàn cục, rồi các tên dựng sẵn như <code>print</code> và <code>len</code> (quy tắc “LEGB”). Vì vậy một hàm có thể <i>đọc</i> một tên toàn cục mà nó không bao giờ gán. Nhưng nếu một hàm gán một tên ở bất cứ đâu trong thân, tên đó là cục bộ trong toàn bộ hàm:</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> khai báo rằng <code>total</code> nghĩa là tên toàn cục. Cách này dùng được, nhưng một hàm thay đổi các biến toàn cục khó kiểm thử và tái sử dụng hơn một hàm nhận đối số và trả về kết quả; hãy dùng nó một cách dè dặt.</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "Hai tên cùng gọi là count",
  },
  {
    kicker: '3.4', title: "Truyền đối tượng", sub: "một tham số tham chiếu tới đối tượng của nơi gọi",
    body: `
      <p class="lede">Gọi một hàm gắn mỗi tham số vào <i>cùng một đối tượng</i> mà đối số tham chiếu tới. Không có gì được sao chép. Vì vậy một hàm có thể thay đổi một đối tượng mà nó được trao, nếu đối tượng đó thay đổi được.</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p>Một <b>danh sách</b> (Chương 4) là một đối tượng có thể thay đổi. Trong <code>add_item</code>, <code>items</code> và <code>nums</code> tham chiếu tới một danh sách, và <code>items.append(4)</code> thay đổi nó: nơi gọi thấy số 4.</p>
      <p><code>replace</code> thì khác: <code>items = [0]</code> tạo một danh sách mới và gắn lại tên cục bộ <code>items</code> vào nó. Danh sách của nơi gọi không bị động tới, và danh sách mới biến mất khi lời gọi trả về. Hình cho thấy cả hai mũi tên từ khung của lời gọi.</p>
      <p>Đây là cách Python truyền mọi đối số (“theo tham chiếu đối tượng”). Với số nguyên, số thực, chuỗi và tuple, vốn không thay đổi được, nó trông giống như truyền một bản sao. Với danh sách, từ điển và các đối tượng thuộc lớp của riêng bạn, các thay đổi của hàm hiện ra bên ngoài nó, điều này hữu ích, và là nguồn gốc của lỗi khi không có chủ ý.</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "Thay đổi nó, hoặc gắn lại tên",
  },
  {
    kicker: '3.5', title: "Ngăn xếp lời gọi", sub: "hàm gọi hàm",
    body: `
      <p class="lede">Một hàm có thể gọi hàm khác. Nơi gọi chờ, khung của nó được giữ lại, cho đến khi lời gọi nó đã thực hiện trả về. Các khung đang chờ như vậy tạo thành <b>ngăn xếp lời gọi</b>.</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>Hình cho thấy ngăn xếp lớn lên rồi thu nhỏ lại. <code>print(sum_sq(3, 4))</code> gọi <code>sum_sq</code>, có khung chứa <code>a</code> và <code>b</code>. Nó gọi <code>square(3)</code>: một khung thứ ba, nằm trên cùng, trả về ${sq3} rồi biến mất. Sau đó <code>square(4)</code> có một khung mới và trả về ${sq4}. <code>sum_sq</code> cộng chúng và trả về ${outLines(T.stack)[0]}.</p>
      <p>Ở chỗ sâu nhất, có ${maxDepth(T.stack)} khung trên ngăn xếp: khung toàn cục, <code>sum_sq</code> và <code>square</code>. Chỉ khung trên cùng đang chạy. Một traceback (trang 1.1) chính là ngăn xếp này được in ra, từ khung toàn cục xuống tới lời gọi nơi lỗi xảy ra.</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "Các khung trên ngăn xếp",
  },
  {
    kicker: '3.6', title: "Đệ quy", sub: "một hàm tự gọi chính nó",
    body: `
      <p class="lede">Một hàm <b>đệ quy</b> tự gọi chính nó trên một phiên bản nhỏ hơn của bài toán. Nó cần một <b>trường hợp cơ sở</b>, đủ nhỏ để trả lời trực tiếp, để các lời gọi dừng lại.</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>! (<i>n</i> giai thừa) là 1 × 2 × … × <i>n</i>, và <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!. Hình chạy <code>fact(3)</code>. Nó chưa thể trả lời: nó cần <code>fact(2)</code>, cần <code>fact(1)</code>, là trường hợp cơ sở, trả về 1. Mỗi lời gọi đang chờ có một khung riêng với <code>n</code> riêng: ${maxDepth(T.fact) - 1} khung của <code>fact</code> nằm trên ngăn xếp cùng một lúc.</p>
      <p>Rồi các lời trả về được tháo dần: <code>fact(1)</code> cho ${returns(T.fact, 'fact')[0]}, <code>fact(2)</code> cho 2 × 1 = ${returns(T.fact, 'fact')[1]}, và <code>fact(3)</code> cho 3 × 2 = ${outLines(T.fact)[0]}.</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>Không có trường hợp cơ sở thì các lời gọi không bao giờ dừng. Python mặc định cho phép ${limit} khung trên ngăn xếp (<code>sys.getrecursionlimit()</code>), rồi phát sinh một <code>${T.deep.err.type}</code>. Hàm đệ quy nào cũng có thể được viết bằng vòng lặp; đệ quy rõ ràng nhất khi bản thân bài toán gồm các bản sao nhỏ hơn của chính nó (sắp xếp từng nửa của một danh sách, Chương 7).</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3), sâu ba khung",
  },
  {
    kicker: '3.7', title: "Hàm như giá trị", sub: "và kiểm thử chúng",
    body: `
      <p class="lede">Một hàm là một đối tượng như mọi đối tượng khác: một tên tham chiếu tới nó, và nó có thể được truyền cho hàm khác, được lưu, hoặc được trả về. Không có dấu ngoặc đơn, <code>inc</code> là chính hàm đó; có dấu ngoặc, <code>inc(5)</code> gọi nó.</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> nhận một hàm <code>f</code> và gọi nó hai lần: với <code>inc</code> nó cộng thêm 2, cho ${outLines(T.higher)[0]}; với hàm dựng sẵn <code>abs</code>, nó cho ${outLines(T.higher)[1]}. Hình cho thấy <code>f</code> tham chiếu tới cùng đối tượng hàm với <code>inc</code>.</p>
      <p>Chuỗi ngay dưới dòng <code>def</code> là một <b>docstring</b>: nó ghi tài liệu về việc hàm làm gì, và <code>help(apply_twice)</code> hiển thị nó.</p>
      <p><code>assert</code> kiểm tra một điều kiện và phát sinh một <code>AssertionError</code> nếu nó sai. Vài assert trên các đầu vào đã biết đáp án là các <b>phép kiểm thử</b> đơn giản nhất; dòng cuối cùng qua một cách lặng lẽ. Một hàm sai sẽ thất bại ầm ĩ:</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>Hãy kiểm thử các trường hợp thông thường và các trường hợp biên: số không, rỗng, một phần tử, số âm.</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "Một hàm được truyền làm đối số",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
