// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Lớp và ngoại lệ", sub: "tạo kiểu dữ liệu của riêng bạn",
    body: `
      <p class="lede">Một <b>lớp</b> định nghĩa một kiểu đối tượng mới: mỗi đối tượng giữ dữ liệu gì và làm được gì. Mỗi đối tượng được tạo từ nó là một <b>thể hiện</b>, với các <b>thuộc tính</b> riêng.</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> tạo một đối tượng Account mới, trống, và gọi phương thức <code>__init__</code> của nó trên đối tượng đó, với <code>self</code> tham chiếu tới đối tượng mới và <code>owner</code> tới "Ada". <code>self.owner = owner</code> lưu một thuộc tính vào đối tượng đó. Hình vẽ mỗi đối tượng thành một tấm bảng thuộc tính của nó.</p>
      <p><code>a</code> và <code>b</code> là hai đối tượng riêng biệt của cùng một lớp, nên <code>a.deposit(50)</code> chỉ thay đổi số dư của <code>a</code>: chương trình in ra ${aBal} và ${bBal}.</p>
      <p>Một lớp gói dữ liệu cùng các hàm làm việc trên nó (các <b>phương thức</b> của nó), nên mã dùng một Account chỉ gọi <code>deposit</code> và không cần biết số dư được lưu thế nào. Đó là <b>tính đóng gói</b>, bước đầu của <b>lập trình hướng đối tượng</b>.</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "Hai tài khoản, một lớp",
  },
  {
    kicker: '6.1', title: "self và các phương thức", sub: "đối tượng mà một phương thức làm việc trên",
    body: `
      <p class="lede">Một <b>phương thức</b> là một hàm được định nghĩa trong một lớp. Gọi nó trên một đối tượng, <code>c.tick()</code>, truyền đối tượng đó làm tham số đầu tiên, theo quy ước đặt tên là <code>self</code>.</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> và <code>Counter.tick(c)</code> là cùng một lời gọi: Python tìm <code>tick</code> trong lớp của <code>c</code> và truyền <code>c</code> làm <code>self</code>. Hình cho thấy khung của lời gọi với mũi tên của <code>self</code> trỏ tới đối tượng, nên <code>self.n += 1</code> thay đổi thuộc tính của <code>c</code>. Hai lời gọi làm nó thành ${outLines(T.counter)[0]}.</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>Quên <code>self</code> trong các tham số của một phương thức là lỗi thường gặp: lời gọi vẫn truyền đối tượng, nhưng không có chỗ nào để nhận nó. Bên trong một phương thức, hãy truy cập các thuộc tính và phương thức khác của đối tượng qua <code>self</code>: <code>n</code> trần sẽ chỉ là một tên cục bộ.</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self là đối tượng",
  },
  {
    kicker: '6.2', title: "Phương thức đặc biệt", sub: "in và so sánh các đối tượng của bạn",
    body: `
      <p class="lede">Các phương thức có tên bắt đầu và kết thúc bằng hai dấu gạch dưới là <b>phương thức đặc biệt</b> (phương thức “dunder”). Python gọi chúng giúp bạn: <code>__init__</code> khi một đối tượng được tạo, <code>__str__</code> khi nó được in, <code>__eq__</code> cho <code>==</code>.</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> gọi <code>p.__str__()</code> và in ra ${ptStr}. <code>p == q</code> gọi <code>p.__eq__(q)</code>, so sánh các tọa độ: ${ptEq}. Nhưng <code>p is q</code> là ${ptIs}: hình cho thấy hai đối tượng, bằng nhau về giá trị nhưng không phải cùng một đối tượng.</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p>Nếu không có <code>__eq__</code>, <code>==</code> quay về dùng <code>is</code>, nên hai đối tượng trông giống nhau vẫn so sánh ra False; nếu không có <code>__str__</code>, một đối tượng in ra dưới dạng <code>&lt;__main__.Plain object at 0x…&gt;</code>. Còn có <code>__len__</code> cho <code>len()</code>, <code>__lt__</code> cho <code>&lt;</code> (và do đó cho việc sắp xếp), và <code>__add__</code> cho <code>+</code>.</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "Bằng nhau, nhưng không phải cùng một đối tượng",
  },
  {
    kicker: '6.3', title: "Thuộc tính của lớp và của thể hiện", sub: "dùng chung, hoặc mỗi đối tượng một thuộc tính riêng",
    body: `
      <p class="lede">Một tên được gán trong thân lớp, bên ngoài mọi phương thức, là một <b>thuộc tính lớp</b>, được mọi thể hiện dùng chung. Các thuộc tính đặt qua <code>self</code> là <b>thuộc tính thể hiện</b>, mỗi đối tượng một bộ.</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p>Tra cứu <code>a.kind</code> kiểm tra các thuộc tính riêng của <code>a</code> trước, không thấy <code>kind</code>, rồi đi tiếp lên lớp: ${dA}. <code>b.kind = "robot"</code> không đổi lớp; nó cho <code>b</code> một thuộc tính thể hiện riêng, che mất thuộc tính của lớp. Vì vậy <code>b.kind</code> là ${dB}, còn <code>Dog.kind</code> vẫn là ${dC}. Hình vẽ lớp với thuộc tính của nó phía trên hai con chó.</p>
      <p>Dùng thuộc tính lớp cho các hằng số chung của mọi thể hiện. Một thuộc tính lớp là danh sách cũng được dùng chung, nên <code>self.items.append(x)</code> trên nó sẽ thay đổi danh sách của mọi thể hiện: hãy cho mỗi thể hiện một danh sách riêng trong <code>__init__</code>.</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "Lớp, và hai con chó",
  },
  {
    kicker: '6.4', title: "Kế thừa", sub: "một lớp xây dựng trên một lớp khác",
    body: `
      <p class="lede">Một lớp có thể <b>kế thừa</b> từ lớp khác: <code>class Square(Shape)</code> có mọi phương thức của Shape, và có thể thêm phương thức riêng hoặc <b>ghi đè</b> chúng bằng các phiên bản mới.</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> gọi <code>super().__init__("square")</code> để chạy phần thiết lập của Shape trên cùng đối tượng đó, rồi thêm <code>side</code>. Hình bắt lấy khoảnh khắc này: hai khung <code>__init__</code> trên ngăn xếp, cả hai đều có <code>self</code> trỏ vào một đối tượng mới duy nhất.</p>
      <p><code>s.describe()</code> không có trong Square, nên Python tìm thấy nó trong Shape. Bên trong nó, <code>self.area()</code> lại tra cứu <code>area</code> trên đối tượng, bắt đầu từ lớp của chính nó, Square, và tìm thấy phiên bản ghi đè: ${outLines(T.shapes)[0]}. Phương thức của Shape gọi đúng phiên bản cho từng loại hình là <b>đa hình</b>.</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>Một B là một A: <code>isinstance(B(), A)</code> là ${mro[1]}. Chiều ngược lại là ${mro[3]}. Dùng kế thừa cho quan hệ “là một”; với quan hệ “có một” (xe có động cơ), hãy lưu đối tượng kia làm thuộc tính.</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "super().__init__ trên cùng một đối tượng",
  },
  {
    kicker: '6.5', title: "Xử lý ngoại lệ", sub: "try và except",
    body: `
      <p class="lede">Một lỗi lúc chạy chương trình phát sinh một <b>ngoại lệ</b>, làm chương trình kết thúc trừ khi có gì đó bắt nó. Mã có thể thất bại được đặt trong khối <code>try</code>; khối <code>except</code> cho loại ngoại lệ đó chạy nếu nó xảy ra.</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> phát sinh một <code>ValueError</code>. Phần còn lại của khối <code>try</code> bị bỏ qua, <code>except</code> phù hợp chạy, và vòng lặp tiếp tục, nên tổng là ${outLines(T.catch).at(-1)}. Dòng sáng trong hình nhảy từ dòng bị lỗi thẳng tới <code>except</code>.</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p>Khối <code>finally</code> luôn chạy, kể cả khi <code>try</code> đã return: mỗi lời gọi in “checked” trước khi giá trị của nó được trả về, nên cả hai dòng đều đứng trước ${fin.at(-1)}. (Khối <code>else</code>, đặt sau các except, chỉ chạy nếu không có gì được phát sinh.)</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>Chỉ bắt những ngoại lệ bạn mong đợi và xử lý được, theo tên: ở đây lỗi là một <code>IndexError</code>, mà <code>except KeyError</code> không khớp, nên nó không bị bắt. Một <code>except:</code> trần còn che giấu cả các lỗi thật.</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "Bỏ qua phần bị lỗi",
  },
  {
    kicker: '6.6', title: "Phát sinh ngoại lệ", sub: "từ chối đầu vào sai",
    body: `
      <p class="lede">Mã của bạn có thể báo lỗi bằng <code>raise</code>, kèm một loại ngoại lệ và một thông báo. Nó kết thúc hàm ngay lập tức, như <code>return</code>, nhưng nơi gọi nhận một ngoại lệ thay vì một giá trị.</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>Lời gọi đầu tiên trả về 7. Lời gọi thứ hai đòi nhiều hơn số dư, nên <code>withdraw</code> phát sinh một <code>ValueError</code>: khung của nó biến mất, phép gán cho <code>left</code> không bao giờ xảy ra, và <code>except</code> của nơi gọi bắt lấy nó. <code>as e</code> gắn ngoại lệ vào tên e, và in nó ra cho ta thông báo của nó. <code>left</code> vẫn là ${outLines(T.raise).at(-1)}.</p>
      <p>Phát sinh ngoại lệ tốt hơn là trả về một giá trị đặc biệt như −1, thứ mà nơi gọi có thể quên kiểm tra. Hãy chọn loại phù hợp: <code>ValueError</code> cho giá trị sai, <code>TypeError</code> cho kiểu sai. Một chương trình có thể tự định nghĩa loại riêng, là một lớp kế thừa từ <code>Exception</code>.</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "Một ngoại lệ, được nơi gọi bắt",
  },
  {
    kicker: '6.7', title: "Mọi thứ đều là đối tượng", sub: "kể cả hàm và lớp",
    body: `
      <p class="lede">Trong Python mọi giá trị đều là một đối tượng có kiểu, số nguyên và chuỗi, cả hàm và lớp nữa. Đó là lý do một bức tranh duy nhất, các tên với mũi tên tới đối tượng, đã mô tả mọi chương trình trong cuốn sách này.</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p>Kiểu của <code>p</code> là lớp ${ty0}. Có thể thêm một thuộc tính vào đối tượng sau khi nó được tạo, như <code>p.name</code> ở đây (làm được, dù đặt mọi thuộc tính trong <code>__init__</code> thì rõ ràng hơn). <code>f = len</code> tạo một tên khác cho hàm dựng sẵn, có kiểu ${ty1}; <code>f(p.name)</code> gọi nó và cho ${ln}. Bản thân lớp <code>Pet</code> cũng là một đối tượng, có kiểu ${ty2}.</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>Ngay cả một số nguyên cũng có phương thức. <code>dir(x)</code> liệt kê các thuộc tính của một đối tượng, và <code>help(x)</code> giải thích chúng: cách nhanh nhất để biết một đối tượng lạ làm được gì.</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "Một đối tượng, một hàm, một lớp",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
