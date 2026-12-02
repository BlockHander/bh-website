// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "Chương 2", title: "Danh sách, ngăn xếp và hàng đợi", sub: "mảng, danh sách liên kết, và hai kỷ luật",
    body: `
      <p class="lede">Một <b>cấu trúc dữ liệu</b> là một cách sắp xếp dữ liệu trong bộ nhớ để một số thao tác trở nên rẻ. Hai cách sắp xếp cơ bản của một dãy là <b>mảng</b>, một khối liền nhau, và <b>danh sách liên kết</b>, các nút riêng rẽ mà mỗi nút trỏ tới nút kế tiếp.</p>
      <p>Hình là một danh sách liên kết, ${arrow(M.COVER_VALS)}. Để chèn ${M.COVER_NEW} sau ${M.COVER_VALS[M.COVER_AFTER]}, tạo một nút, cho nó trỏ tới nút đứng sau ${M.COVER_VALS[M.COVER_AFTER]}, rồi cho ${M.COVER_VALS[M.COVER_AFTER]} trỏ tới nó:</p>
      ${pre(M.SPLICE)}
      <p>Hai con trỏ thay đổi, dù danh sách dài đến đâu: <b>O(1)</b>. Thứ tự của hai phép gán rất quan trọng: làm theo chiều ngược lại, prev.next sẽ đã trỏ vào nút mới và phần còn lại của danh sách sẽ bị mất.</p>
      <p>Chương này so sánh hai cách sắp xếp (2.1–2.3), rồi xây hai dãy bị hạn chế trên chúng: <b>ngăn xếp</b> (2.4) và <b>hàng đợi</b> (2.5), và kết thúc bằng cách chọn (2.6).</p>`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "Chèn một nút vào danh sách liên kết",
  },
  {
    kicker: '2.1', title: "Mảng", sub: "một khối: truy cập chỉ số nhanh, chèn chậm",
    body: `
      <p class="lede">Một <b>mảng</b> lưu các phần tử cạnh nhau trong một khối bộ nhớ. Phần tử i nằm ở địa chỉ <b>base + i × size</b>, nên đến bất kỳ chỉ số nào chỉ cần một phép nhân và một phép cộng: <b>truy cập ngẫu nhiên O(1)</b>.</p>
      <p>Trong hình mỗi giá trị chiếm ${M.ADDR.size} byte và khối bắt đầu ở một địa chỉ giả định ${M.ADDR.base}, nên a[${M.ARR_AT}] ở ${M.addr(M.ARR_AT)} và a[${M.ARR.length - 1}] ở ${M.addr(M.ARR.length - 1)}. Liền nhau cũng làm mảng nhanh trong thực tế: các phần tử lân cận dùng chung các dòng bộ nhớ đệm.</p>
      ${pre(M.INSERT)}
      <p>Cái giá là việc chèn. Để đặt ${M.ARR_V} vào chỉ số ${M.ARR_AT}, mọi phần tử từ đó đến cuối dịch sang phải một ô, phần tử cuối trước để không bị ghi đè: ở đây có ${M.ARR_RUN.moves} lần dịch, cho ra ${list(M.ARR_RUN.a)}. Chèn vào chỉ số i của n phần tử làm dịch n − i phần tử, nên chèn hay xóa gần đầu là <b>Θ(n)</b>. Thêm vào cuối không phải dịch gì.</p>
      <p>Khi khối đầy, một <b>mảng động</b> cấp phát một khối gấp đôi và sao chép (1.7), nhờ đó giữ append là O(1) khấu hao.</p>`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "Chèn vào một mảng làm dịch phần còn lại",
  },
  {
    kicker: '2.2', title: "Danh sách liên kết đơn", sub: "các nút và con trỏ next",
    body: `
      <p class="lede">Một <b>danh sách liên kết đơn</b> là một chuỗi các <b>nút</b>. Mỗi nút giữ một giá trị và một con trỏ <b>next</b> tới nút kế tiếp; nút cuối trỏ tới None. Bản thân danh sách chỉ là một con trỏ tới nút đầu tiên, tức <b>head</b>.</p>
      ${pre(M.FIND)}
      <p>Không có phép tính địa chỉ: cách duy nhất đến nút thứ k là đi theo k con trỏ từ head. Tìm ${M.LL_FIND} trong ${arrow(M.LL)} thăm ${M.FIND_STEPS} nút. Truy cập theo vị trí, và tìm kiếm, là <b>Θ(n)</b> trong trường hợp xấu nhất.</p>
      ${pre(M.PUSH_FRONT)}
      <p>Điều danh sách liên kết làm tốt là đổi hình dạng. Đẩy ${M.LL_PUSH} vào đầu chỉ tạo một nút và dời head: <b>O(1)</b>, không dịch gì cả. Chèn sau một nút bạn đang nắm cũng là O(1), như ở trang đầu của chương này. Mỗi nút tốn bộ nhớ cho con trỏ của nó, và các nút rải rác trong bộ nhớ thì duyệt chậm hơn khối của một mảng.</p>`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "Duyệt một danh sách liên kết, rồi đẩy vào đầu",
  },
  {
    kicker: '2.3', title: "Xóa, và danh sách liên kết đôi", sub: "nút đứng trước là nút bị thay đổi",
    body: `
      <p class="lede">Để xóa một nút khỏi danh sách liên kết đơn, đổi con trỏ <b>next</b> của nút <b>đứng trước</b> nó để bỏ qua nó.</p>
      ${pre(M.REMOVE)}
      <p>Xóa ${M.DEL_V} khỏi ${arrow(M.DEL)}: prev đi cho đến khi prev.next giữ ${M.DEL_V}, rồi prev.next = prev.next.next. Không còn gì trỏ tới nút đã gỡ, và bộ thu gom rác của Python thu hồi nó. Xóa head là một trường hợp đặc biệt: head mới là head.next.</p>
      <p>Hai cải tiến loại bỏ hầu hết các trường hợp đặc biệt:</p>
      <p><b>Danh sách liên kết đôi.</b> Mỗi nút còn có một con trỏ <b>prev</b>. Cho một nút, nó có thể tự gỡ mình trong O(1): node.prev.next = node.next và node.next.prev = node.prev, không cần đi tìm nút đứng trước. Một con trỏ tail làm append cũng O(1). collections.deque của Python và LinkedList của Java là danh sách liên kết đôi.</p>
      <p><b>Nút canh.</b> Một nút giả đứng trước nút thật đầu tiên (và, trong danh sách liên kết đôi, sau nút cuối) nghĩa là mọi nút thật đều có láng giềng ở mỗi bên, nên chèn hay xóa ở hai đầu không cần mã đặc biệt.</p>`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "Gỡ liên kết một nút",
  },
  {
    kicker: '2.4', title: "Ngăn xếp", sub: "vào sau, ra trước",
    body: `
      <p class="lede">Một <b>ngăn xếp</b> chỉ cho phép thay đổi ở một đầu, <b>đỉnh</b>: <b>push</b> thêm một phần tử vào đó và <b>pop</b> lấy ra phần tử vừa được push gần nhất. Vào sau, ra trước (<b>LIFO</b>). Cả hai đều O(1) trên một mảng động (push và pop ở cuối) hoặc trên một danh sách liên kết (ở head).</p>
      ${pre(M.MATCH)}
      <p>Kiểm tra ngoặc là việc kinh điển của ngăn xếp: một ngoặc mở phải được đóng bởi ngoặc đóng tương ứng, cái gần nhất trước. Với ${C(`"${M.BRACKETS}"`)}, mỗi ngoặc mở được push và mỗi ngoặc đóng pop cặp của nó; ngăn xếp không bao giờ sâu hơn ${M.BAL.maxDepth} và kết thúc rỗng, nên nó cân bằng. ${C(`"${M.BRACKETS_BAD}"`)} thất bại: ${C(')')} xuất hiện khi ${C('[')} đang ở đỉnh.</p>
      <p>Ngăn xếp điều khiển mọi chương trình: mỗi lời gọi hàm push một <b>khung</b> chứa các biến cục bộ và nơi quay về, và việc trả về pop nó ra. <b>Ngăn xếp lời gọi</b> đó là lý do đệ quy được tháo ra theo thứ tự ngược. Lịch sử hoàn tác và tìm kiếm theo chiều sâu (Chương 6) cũng là ngăn xếp.</p>`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "Một ngăn xếp khớp ngoặc",
  },
  {
    kicker: '2.5', title: "Hàng đợi", sub: "vào trước, ra trước, trong một bộ đệm vòng",
    body: `
      <p class="lede">Một <b>hàng đợi</b> thêm ở cuối (<b>enqueue</b>) và lấy ra từ đầu (<b>dequeue</b>): vào trước, ra trước (<b>FIFO</b>), như một hàng người ở quầy.</p>
      <p>Trên một mảng thường, dequeue từ chỉ số 0 sẽ dịch mọi thứ sang trái: Θ(n). Một <b>bộ đệm vòng</b> (mảng tuần hoàn) thay vào đó giữ một chỉ số <b>head</b> và một kích thước, và để các chỉ số quay vòng bằng %:</p>
      ${pre(M.RING)}
      <p>Hình chạy ${RING_DESC} trên sức chứa ${M.RING_CAP}. Các giá trị rời đi theo thứ tự chúng đến, ${M.RING_RUN.out.join(', ')}, và lần enqueue 6 quay vòng sang ô 0 trong khi các ô 4 và 5 đang được dùng. Cả hai thao tác đều <b>O(1)</b>; khi bộ đệm đầy nó có thể nhân đôi, như một mảng động.</p>
      <p>Một danh sách liên kết có con trỏ head và tail cũng là một hàng đợi O(1). Một <b>deque</b> (hàng đợi hai đầu) cho phép cả hai thao tác ở cả hai đầu. Hàng đợi sắp lịch các công việc in và gói tin mạng, và điều khiển tìm kiếm theo chiều rộng (Chương 6).</p>`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "Một hàng đợi trong bộ đệm vòng",
  },
  {
    kicker: '2.6', title: "Chọn một cấu trúc", sub: "các thao tác quyết định",
    body: `
      <p class="lede">Một <b>kiểu dữ liệu trừu tượng</b> nói cấu trúc cung cấp những thao tác nào (một danh sách, một ngăn xếp, một hàng đợi); một <b>cấu trúc dữ liệu</b> nói chúng được thực hiện thế nào. Cùng một ADT có thể được xây trên một trong hai cách sắp xếp, và chi phí khác nhau:</p>
      <table class="data"><tr><th>thao tác</th><th>mảng động</th><th>danh sách liên kết</th></tr>
        <tr><td>lấy phần tử thứ i</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>tìm một giá trị</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>chèn hoặc xóa ở đầu</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>chèn hoặc xóa ở cuối</td><td>O(1) khấu hao</td><td>O(1) với tail (xóa cần liên kết đôi)</td></tr>
        <tr><td>chèn hoặc xóa cạnh một nút bạn đang nắm</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>bộ nhớ mỗi phần tử</td><td>giá trị (cộng sức chứa dự phòng)</td><td>giá trị và một hoặc hai con trỏ</td></tr></table>
      <p>Hình thêm 1 vào đầu ${M.PRE.length} mỗi cái. Mảng dịch 0, 1, 2, … phần tử mỗi lần, tổng cộng ${M.preMoves(M.PRE.length)} (n(n − 1)/2 cho n lần thêm vào đầu: bậc hai). Danh sách liên kết không dịch gì.</p>
      <p>Trong thực tế mảng động thắng thường xuyên hơn bảng gợi ý: các phần tử của nó nằm cạnh nhau trong bộ nhớ, điều mà bộ nhớ đệm thưởng cho. Hãy chọn danh sách liên kết khi việc chính là chèn ghép tại các vị trí đã biết.</p>`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "Thêm vào đầu: mảng so với danh sách liên kết",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "Một danh sách liên kết đơn: mỗi nút giấy giữ một giá trị; mỗi mũi tên là con trỏ next của nó. head (xanh) trỏ tới nút đầu tiên.", facts: nowFacts('cover') },
  cvNew: { text: `Nút mới. Trước hết nó được trỏ tới nút đứng sau, rồi nút đứng trước được trỏ tới nó.`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["con trỏ bị đổi", 2]] },
  arBlock: { text: `Một mảng: một khối, phần tử i tại ${M.ADDR.base} + ${M.ADDR.size}·i. Chèn làm dịch mọi phần tử sau sang phải.`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}, được ghi vào chỗ trống sau khi việc dịch đã tạo ra nó.`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur (đỏ) đi theo các con trỏ next từ head; các nút đã đi qua tối đi. Không có đường tắt đến giữa.", facts: nowFacts('walk') },
  wkNew: { text: "push_front: nút mới trỏ tới head cũ, và head dời sang nó.", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev dừng ở nút đứng trước ${M.DEL_V}; con trỏ next của nó được dời qua nó.`, facts: nowFacts('del') },
  skStr: { text: "Xâu, được đọc từng ký tự một (đỏ); các ký tự đã đọc tối đi.", facts: nowFacts('stack') },
  skStack: { text: "Ngăn xếp các ngoặc mở chưa khớp. Một ngoặc đóng phải khớp với đỉnh, nếu không xâu không cân bằng.", facts: () => [["độ sâu tối đa", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "không cân bằng"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "không cân bằng"]] },
  rgBuf: { text: "Một bộ đệm vòng: head là đầu hàng đợi, tail là ô trống kế tiếp; cả hai quay vòng từ ô cuối về 0.", facts: nowFacts('ring') },
  chArr: { text: "Thêm vào đầu một mảng làm dịch mọi phần tử sang phải mỗi lần.", facts: () => [["số lần dịch cho 5 lần thêm vào đầu", M.preMoves(M.PRE.length)]] },
  chList: { text: "Thêm vào đầu một danh sách liên kết chỉ thêm một nút và một con trỏ; không gì phải dịch.", facts: () => [['moves', 0]] },
};
