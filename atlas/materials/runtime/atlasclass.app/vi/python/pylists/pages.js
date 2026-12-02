// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Danh sách, tuple và chuỗi", sub: "các dãy, và hai tên cho một danh sách",
    body: `
      <p class="lede">Một <b>danh sách</b> chứa một dãy giá trị theo thứ tự, viết trong dấu ngoặc vuông. Không như số nguyên hay chuỗi, một danh sách có thể <b>thay đổi</b>: có thể thêm, xóa và thay thế phần tử, mà nó vẫn là cùng một danh sách.</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> không sao chép danh sách. Nó làm <code>b</code> tham chiếu tới cùng đối tượng danh sách với <code>a</code>, nên <code>b.append(4)</code> thay đổi danh sách duy nhất mà cả hai tên cùng thấy: hình vẽ hai mũi tên đi vào nó. Hai tên cho một đối tượng là các <b>bí danh</b>.</p>
      <p><code>a[:]</code> là một lát cắt của cả danh sách (trang 4.1), tạo một danh sách mới với cùng các phần tử. <code>c</code> tham chiếu tới bản sao đó, nên thêm 5 vào nó không động tới <code>a</code>. <code>list(a)</code> và <code>a.copy()</code> tạo cùng loại bản sao.</p>
      <p>Một <b>tuple</b> (trang 4.4) là một dãy không thể thay đổi, và một <b>chuỗi</b> là một dãy ký tự cũng không thể thay đổi. Cả ba đều có chung phép đánh chỉ số, cắt lát, <code>len</code>, <code>in</code> và <code>for</code>.</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "Hai tên, một danh sách",
  },
  {
    kicker: '4.1', title: "Đánh chỉ số và cắt lát", sub: "các vị trí từ 0, các cửa sổ giữa chúng",
    body: `
      <p class="lede">Mỗi phần tử có một <b>chỉ số</b>, vị trí của nó tính từ 0. <code>nums[0]</code> là phần tử đầu tiên và <code>nums[len(nums) - 1]</code> là phần tử cuối; các chỉ số âm đếm từ cuối, nên <code>nums[-1]</code> cũng là phần tử cuối.</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p>Một <b>lát cắt</b> <code>nums[start:stop]</code> là một danh sách mới gồm các phần tử từ chỉ số <code>start</code> đến trước <code>stop</code>, giống <code>range</code>. Hãy hình dung các chỉ số như những cột rào giữa các phần tử: hình vẽ chúng màu xanh, và lát cắt lấy những gì nằm giữa. Vậy ${sl(0)}, ${M.SLICES[0].idx.length} phần tử.</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "từ đầu"], ["<code>s[start:]</code>", "đến cuối"], ["<code>s[-k:]</code>", "k phần tử cuối"], ["<code>s[::step]</code>", "cứ mỗi step phần tử lấy một"], ["<code>s[::-1]</code>", "mọi phần tử, theo thứ tự ngược"]])}
      <p>Số thứ ba là <b>bước</b>: ${sl(4)}. Với bước âm, lát cắt chạy ngược, và ${code('nums[::-1]')} là danh sách đảo ngược. Hình đánh số các phần tử theo thứ tự lát cắt lấy chúng.</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>Một lát cắt tự cắt giới hạn của nó cho vừa danh sách, nên ${code('nums[1:10]')} chỉ dừng ở cuối. Một chỉ số vượt quá cuối là lỗi: danh sách 3 phần tử có chỉ số 0, 1 và 2.</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "Một lát cắt giữa các cột rào",
  },
  {
    kicker: '4.2', title: "Thay đổi một danh sách", sub: "các phương thức thay đổi nó tại chỗ",
    body: `
      <p class="lede">Một <b>phương thức</b> là một hàm thuộc về một đối tượng, được gọi bằng dấu chấm: <code>xs.append(5)</code>. Các phương thức của danh sách thay đổi danh sách đó <b>tại chỗ</b>; không có danh sách mới nào được tạo.</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "xs sau đó"], methodRows)}
      <p><code>append</code> thêm vào cuối và <code>insert(i, x)</code> thêm vào chỉ số i, đẩy phần còn lại sang một bên. Gán vào một chỉ số thay thế một phần tử. <code>pop()</code> xóa phần tử cuối và trả về nó, nên <code>last</code> là ${val(T.methods, 'last')}; <code>remove(x)</code> xóa phần tử đầu tiên bằng x. <code>sort()</code> đặt các phần tử theo thứ tự.</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>Các phương thức thay đổi danh sách trả về <code>None</code>, nên <code>print(ys.sort())</code> in ${so[0]}, và <code>ys = ys.sort()</code> sẽ làm mất danh sách. Hàm dựng sẵn <code>sorted</code> không động tới đối số của nó và trả về một danh sách mới đã sắp xếp.</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code> và <code>max</code> dùng được với mọi danh sách số; <code>+</code> và <code>*</code> tạo danh sách mới; <code>index(x)</code> tìm vị trí đầu tiên của x.</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "Một danh sách, được thay đổi tại chỗ",
  },
  {
    kicker: '4.3', title: "Lặp qua một danh sách", sub: "từng phần tử lần lượt",
    body: `
      <p class="lede"><code>for t in temps</code> gắn <code>t</code> vào từng phần tử của danh sách theo thứ tự. Với một biến tích lũy (trang 2.5), một vòng lặp có thể tìm một tổng, một số đếm, hoặc giá trị lớn nhất.</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> bắt đầu là phần tử đầu tiên, ${bests[0]}. Mỗi lượt so sánh nhiệt độ kế tiếp với giá trị tốt nhất cho đến lúc đó và giữ cái lớn hơn: <code>best</code> đi qua ${bests.join(', then ')}. Hàm dựng sẵn <code>max(temps)</code> cho cùng đáp án; vòng lặp là cách nó hoạt động.</p>
      <p>Bắt đầu <code>best</code> ở phần tử đầu tiên, không phải ở 0, giữ cho vòng lặp đúng với một danh sách các số âm.</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> cho mỗi phần tử kèm chỉ số của nó, khi vị trí cũng quan trọng. Để thay đổi các phần tử của một danh sách, hãy lặp qua các chỉ số của nó, <code>for i in range(len(xs))</code>, và gán <code>xs[i]</code>: gán cho biến vòng lặp chỉ gắn lại tên đó.</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "Giá trị lớn nhất cho đến lúc này",
  },
  {
    kicker: '4.4', title: "Tuple", sub: "dãy cố định, và giải nén",
    body: `
      <p class="lede">Một <b>tuple</b> là một dãy trong dấu ngoặc đơn, không thể thay đổi sau khi được tạo. Nó phù hợp với các giá trị đi cùng nhau, như hai tọa độ của một điểm.</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>Giải nén</b> gán các phần tử của một dãy cho nhiều tên cùng lúc: <code>x, y = point</code> cho x ${val(T.tuples, 'x')} và y ${val(T.tuples, 'y')}. Vế phải của <code>a, b = b, a</code> là một tuple được tạo trước khi có tên nào thay đổi, nên nó hoán đổi hai tên, không cần tên tạm. Dòng cuối cùng thử thay đổi tuple và thất bại.</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>Dấu phẩy tạo nên tuple, không phải dấu ngoặc: <code>(5)</code> chỉ là 5, và tuple một phần tử là <code>(5,)</code>. Chuỗi cũng là dãy, với <code>len</code>, <code>in</code> và cắt lát: <code>"Ada"[::-1]</code> là ${code(sg[1].split(' ')[2])}.</p>
      <p>Vì tuple không thể thay đổi, nó có thể làm khóa của từ điển (Chương 5), và một hàm có thể trả về một tuple để trao lại nhiều giá trị: <code>return lo, hi</code>.</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "Một tuple, được giải nén",
  },
  {
    kicker: '4.5', title: "Phương thức của String", sub: "mỗi phương thức tạo một chuỗi mới",
    body: `
      <p class="lede">Chuỗi không thể thay đổi, nên một phương thức chuỗi không bao giờ thay đổi chuỗi của nó: nó trả về một chuỗi mới. Các phương thức có thể nối chuỗi, mỗi phương thức làm việc trên kết quả của phương thức trước.</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> xóa các khoảng trắng ở hai đầu. <code>split(",")</code> cắt một chuỗi tại mỗi dấu phẩy thành một danh sách các chuỗi, và <code>" ".join(...)</code> làm ngược lại, dán một danh sách chuỗi lại với một khoảng trắng ở giữa. Bản thân <code>line</code> không bao giờ bị thay đổi; hình giữ nó lại, và kết quả của mỗi phương thức là một đối tượng mới.</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "chuỗi viết hoa, hoặc viết thường"], ["<code>s.strip()</code>", "không có khoảng trắng ở hai đầu"], ["<code>s.split(sep)</code>", "một danh sách các phần nằm giữa mỗi sep"], ["<code>sep.join(parts)</code>", "các phần, được dán lại bằng sep"], ["<code>s.replace(a, b)</code>", "mọi a được thay bằng b"], ["<code>s.find(t)</code>", "chỉ số nơi t bắt đầu lần đầu tiên, hoặc −1"], ["<code>s.count(t)</code>", "t xuất hiện bao nhiêu lần"]])}
      <p><code>clean.find("Love")</code> là ${fnd}: “Love” bắt đầu ở chỉ số ${fnd}. <code>count("a")</code> là ${cnt}, vì chữ A hoa trong “Ada” là một ký tự khác với a.</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "Các chuỗi mới, từng cái một",
  },
  {
    kicker: '4.6', title: "Biểu thức danh sách (list comprehension)", sub: "một danh sách được tạo trong một biểu thức",
    body: `
      <p class="lede">Một <b>biểu thức danh sách</b> (list comprehension) tạo một danh sách từ một vòng lặp trong một dòng: <code>[expression for name in sequence if condition]</code>.</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> giữ mỗi <code>n</code> của <code>nums</code> mà <code>n % 2 == 0</code>: ${outLines(T.comp)[0]}. <code>squares</code> không có điều kiện và biến đổi từng giá trị. Biểu thức đầu tiên làm đúng việc mà vòng lặp này làm:</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>Dùng biểu thức danh sách khi mỗi phần tử được tạo bởi một biểu thức; khi thân cần nhiều bước, một vòng lặp rõ ràng hơn.</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "Lọc, rồi biến đổi",
  },
  {
    kicker: '4.7', title: "Danh sách của các danh sách", sub: "một lưới, và một hàng dùng chung",
    body: `
      <p class="lede">Một danh sách có thể chứa các danh sách. Một lưới các hàng là một danh sách các danh sách hàng, và <code>grid[r][c]</code> là phần tử của hàng r ở cột c.</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>Biểu thức danh sách chạy <code>[0] * 3</code> một lần cho mỗi hàng, nên <code>grid</code> chứa hai danh sách hàng riêng biệt, và <code>grid[0][1] = 5</code> chỉ thay đổi hàng đầu.</p>
      <p><code>[[0] * 3] * 2</code> thì khác: nó tạo một hàng và lặp lại một <i>tham chiếu</i> tới nó. Cả hai ô của <code>bad</code> tham chiếu tới cùng một danh sách (hai mũi tên trong hình gặp nhau), nên đặt <code>bad[0][1]</code> thay đổi “cả hai hàng”. Đó lại là hiện tượng bí danh, từ trang đầu tiên của chương.</p>
      <p>Để lặp qua một lưới, hãy lồng các vòng lặp: <code>for row in grid:</code> và bên trong nó <code>for x in row:</code>.</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "Hai hàng, hoặc một hàng hai lần",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "Danh sách nums: sáu phần tử, mỗi phần tử ở một chỉ số tính từ 0 (bên dưới nó), hoặc tính từ cuối bằng chỉ số âm (dưới nữa). Các phần tử mà một lát cắt lấy được nhô lên, được đánh số theo thứ tự nó lấy chúng.", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "Start và stop nằm giữa các phần tử, như các cột rào: lát cắt lấy mọi thứ nằm giữa chúng, nên nó có stop − start phần tử.", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "với một bước, các phần tử được đánh số thay thế"]] },
};
