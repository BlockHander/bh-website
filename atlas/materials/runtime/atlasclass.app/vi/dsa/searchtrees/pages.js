// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Cây và đống", sub: "các phân cấp giữ dữ liệu có thứ tự",
    body: `
      <p class="lede">Một <b>cây tìm kiếm nhị phân</b> giữ các khóa có thứ tự để tìm kiếm giống tìm kiếm nhị phân: tại mỗi nút, khóa cần tìm hoặc ở đây, hoặc nhỏ hơn (đi sang trái), hoặc lớn hơn (đi sang phải).</p>
      ${pre(M.SEARCH)}
      <p>Hình chứa ${list(M.KEYS)}. Tìm ${M.FIND_K} so sánh nó với ${M.FIND.path.join(', ')}: ${M.FIND.path.length} lần so sánh trong một cây ${M.KEYS.length} khóa. Chi phí của một lần tìm là độ dài một đường đi từ gốc đến lá, tức <b>chiều cao</b> của cây, không phải kích thước của nó.</p>
      <p>Khác với bảng băm, một cây tìm kiếm còn trả lời được các câu hỏi về thứ tự: khóa nhỏ nhất, khóa kế tiếp sau x, mọi khóa giữa a và b.</p>
      <p>Chương này nói về từ vựng của cây (4.1) và các phép duyệt chúng (4.2), cây tìm kiếm nhị phân (4.3–4.4), giữ chúng cân bằng (4.5), và một loại cây khác cho một việc khác, <b>đống</b> đứng sau hàng đợi ưu tiên (4.6–4.7).</p>`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "Tìm kiếm trong một cây tìm kiếm nhị phân",
  },
  {
    kicker: '4.1', title: "Cây", sub: "gốc, con, lá, độ sâu và chiều cao",
    body: `
      <p class="lede">Một <b>cây</b> là một tập các <b>nút</b> nối bằng các cạnh, với một nút, <b>gốc</b>, ở trên cùng, và đúng một đường đi từ gốc đến mỗi nút. Trong một <b>cây nhị phân</b>, mỗi nút có nhiều nhất hai <b>con</b>, một trái và một phải.</p>
      <p>Một nút không có con là một <b>lá</b>: trong hình, ${M.LEAVES.join(', ')}. <b>Độ sâu</b> của một nút là số cạnh từ gốc đến nó (gốc có độ sâu 0); <b>chiều cao</b> của cây là độ sâu lớn nhất, ở đây ${M.H}. Một nút cùng các hậu duệ của nó tạo thành một <b>cây con</b>.</p>
      <p>Độ sâu d chứa nhiều nhất 2<sup>d</sup> nút, nên một cây nhị phân chiều cao h có nhiều nhất 2<sup>h+1</sup> − 1 nút, và một cây nhị phân n nút có chiều cao ít nhất ⌊log₂ n⌋. Với ${M.N_NODES} khóa này, giá trị tối thiểu đó là ${M.minHeight(M.N_NODES)}; cây này đạt ${M.H}. Ở thái cực kia, một cây có thể chỉ là một đường đi, chiều cao n − 1.</p>
      <p>Cây mô hình hóa mọi phân cấp: thư mục trên đĩa, HTML của một trang web, một biểu thức như (2 + 3) × 4, sơ đồ tổ chức của một công ty. Trong mã, một nút là một đối tượng có một khóa và hai con trỏ con, giống hệt nút danh sách liên kết có một con trỏ.</p>`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "Từng độ sâu một, rồi các lá",
  },
  {
    kicker: '4.2', title: "Các phép duyệt cây", sub: "thăm mỗi nút một lần",
    body: `
      <p class="lede">Một <b>phép duyệt</b> thăm mỗi nút của cây một lần. Ba thứ tự theo chiều sâu chỉ khác nhau ở lúc một nút được thăm so với các cây con của nó:</p>
      <table class="data"><tr><th>thứ tự</th><th>quy tắc</th><th>trên cây của hình</th></tr>
        <tr><td>duyệt trước</td><td>nút, trái, phải</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>duyệt giữa</td><td>trái, nút, phải</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>duyệt sau</td><td>trái, phải, nút</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>duyệt theo mức</td><td>độ sâu 0, rồi 1, rồi 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>Hình chạy phép duyệt giữa. Trên một cây tìm kiếm nhị phân, nó liệt kê các khóa theo <b>thứ tự đã sắp xếp</b>: mọi thứ bên trái một nút đều nhỏ hơn và được thăm trước. Mỗi nút được thăm một lần và mỗi lời gọi làm công việc hằng ngoài hai lời gọi đệ quy của nó, nên mọi phép duyệt đều là <b>Θ(n)</b>.</p>
      <p>Duyệt trước sao chép một cây (nút cha trước các con); duyệt sau xóa một cây hoặc tính một cây biểu thức (các con trước nút cha). Duyệt theo mức dùng một hàng đợi thay cho đệ quy: đó là tìm kiếm theo chiều rộng (Chương 6) trên một cây.</p>`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "Một phép duyệt giữa, từng nút một",
  },
  {
    kicker: '4.3', title: "Cây tìm kiếm nhị phân", sub: "tìm và chèn trong O(h)",
    body: `
      <p class="lede">Một <b>cây tìm kiếm nhị phân</b> (BST) là một cây nhị phân trong đó, với mọi nút, mọi khóa trong cây con trái của nó nhỏ hơn và mọi khóa trong cây con phải của nó lớn hơn. (Các khóa bằng nhau đi về một phía cố định, hoặc không được phép.)</p>
      ${pre(M.INSERT)}
      <p>Chèn chạy một lần tìm, và đặt khóa mới ở chỗ lần tìm rơi khỏi cây, như một lá. Hình chèn ${M.INS_KEYS.join(', ')} theo thứ tự đó. Khóa cuối, ${M.INS_KEYS.at(-1)}, so sánh với ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} và trở thành con trái của ${M.INS_PATHS.at(-1).at(-2)}.</p>
      <p>Tìm, chèn, nhỏ nhất (cứ đi trái), lớn nhất (cứ đi phải) và kế vị đều đi theo một đường xuống, nên mỗi thao tác tốn <b>O(h)</b> cho một cây chiều cao h. Cây này có chiều cao ${M.height(M.INS_TREE)}.</p>
      <p>Hình dạng phụ thuộc vào thứ tự chèn. Cùng các khóa chèn theo thứ tự khác cho một cây khác, và chèn theo thứ tự đã sắp xếp thì cho một đường đi duy nhất (4.5).</p>`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "Dựng một BST, mỗi lần chèn một khóa",
  },
  {
    kicker: '4.4', title: "Xóa khỏi một BST", sub: "ba trường hợp",
    body: `
      <p class="lede">Xóa một khóa phải để lại một BST hợp lệ. Có ba trường hợp, tùy nút có bao nhiêu con:</p>
      <p><b>Không có con</b> (một lá): gỡ nó đi. <b>Một con</b>: con đó thế chỗ nút dưới nút cha của nó.</p>
      <p><b>Hai con</b>: thay khóa của nút bằng <b>nút kế vị</b> của nó, khóa nhỏ nhất trong cây con phải, tìm bằng cách đi phải một lần rồi đi trái đến hết mức. Nút kế vị không có con trái, nên gỡ nó khỏi chỗ cũ là một trong các trường hợp dễ.</p>
      <p>Hình xóa ${M.DEL_K}, là gốc, khỏi ${list(M.DEL_KEYS)}. Nút kế vị của nó là ${M.DEL.succ}. ${M.DEL.succ} chuyển lên gốc, và con phải của ${M.DEL.succ} thế chỗ cũ của ${M.DEL.succ} làm con trái của ${M.DEL.succParent}. Một phép duyệt giữa vẫn cho thứ tự đã sắp xếp: ${M.inorder(M.DEL.T).join(', ')}.</p>
      <p>Nút tiền nhiệm (khóa lớn nhất trong cây con trái) cũng hoạt động tốt như vậy. Mọi trường hợp làm O(h) công việc: một đường đi xuống để tìm nút, và một để tìm nút kế vị của nó.</p>`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "Xóa một nút có hai con",
  },
  {
    kicker: '4.5', title: "Cây cân bằng", sub: "giữ chiều cao ở mức logarit",
    body: `
      <p class="lede">Một BST chỉ nhanh khi nó thấp. Chèn ${M.SORTED.join(', ')} theo thứ tự đã sắp xếp thì mọi khóa đều đi phải: cây là một đường đi chiều cao ${M.height(M.CHAIN)}, và tìm kiếm là Θ(n), một danh sách liên kết. Chèn theo thứ tự 4, 2, 6, 1, 3, 5, 7, cùng các khóa đó cho chiều cao ${M.height(M.BALANCED)}.</p>
      <p>Một BST <b>tự cân bằng</b> sửa lại hình dạng sau mỗi lần chèn và xóa, đảm bảo chiều cao <b>O(log n)</b>, nên mọi thao tác là O(log n) trong trường hợp xấu nhất. Công cụ của nó là <b>phép xoay</b>, đổi một cặp cha–con mà vẫn giữ thứ tự duyệt giữa:</p>
      ${pre(M.ROTATE)}
      <p>Hình chèn ${M.ROT_KEYS.join(', ')}, tạo thành một đường đi; một phép xoay trái tại 10 nâng 20 lên gốc với 10 và 30 làm con. Chiều cao giảm từ 2 xuống 1, và duyệt giữa vẫn là 10, 20, 30.</p>
      <p><b>Cây AVL</b> giữ chiều cao của hai cây con của mỗi nút chênh nhau không quá 1; chiều cao của chúng nhiều nhất khoảng 1.44 log₂(n + 2). <b>Cây đỏ–đen</b> tô màu các nút và giữ mọi đường đi từ gốc đến lá trong phạm vi hệ số 2 so với các đường khác: chiều cao nhiều nhất 2 log₂(n + 1). Với một triệu khóa, các cận đó là ${Math.floor(M.avlBound(1e6))} và ${Math.floor(M.rbBound(1e6))} tầng. TreeMap của Java và std::map của C++ là cây đỏ–đen. <b>Cây B</b>, với nhiều khóa mỗi nút, giữ cho cơ sở dữ liệu và hệ thống tệp nông trên đĩa.</p>`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "Một phép xoay trái khôi phục cân bằng",
  },
  {
    kicker: '4.6', title: "Đống nhị phân", sub: "một cây đầy đủ lưu trong một mảng",
    body: `
      <p class="lede">Một <b>đống tối thiểu</b> là một cây nhị phân có hai tính chất. <b>Hình dạng:</b> nó đầy đủ, mọi tầng đều đầy trừ có thể tầng cuối, được điền từ bên trái. <b>Thứ tự:</b> mỗi nút cha nhỏ hơn hoặc bằng các con của nó, nên giá trị nhỏ nhất ở gốc. (Một đống tối đa đảo ngược thứ tự.)</p>
      <p>Tính đầy đủ cho phép một đống nằm trong một mảng thường không cần con trỏ: gốc ở chỉ số 0, các con của chỉ số i ở <b>2i + 1</b> và <b>2i + 2</b>, nút cha của nó ở <b>(i − 1) // 2</b>. Hình cho thấy đống ${list(M.HEAP)} theo cả hai cách.</p>
      ${pre(M.PUSH_CODE)}
      <p>Để <b>push</b>, thêm giá trị mới vào cuối (chỗ trống kế tiếp ở tầng dưới cùng), rồi <b>đẩy nó lên</b>: đổi chỗ với nút cha khi nút cha lớn hơn. Push ${M.HEAP_PUSH} tốn ${M.PUSHED.swaps.length} lần đổi chỗ, đi hết đường lên gốc, cho ra ${list(M.PUSHED.a)}.</p>
      <p>Một cây đầy đủ n nút có chiều cao ⌊log₂ n⌋, nên push là <b>O(log n)</b>. Một đống không được sắp xếp, chỉ có thứ tự dọc theo mỗi đường đi: 9 nằm trên 12 và 10, nhưng lớn hơn 3 và 4 ở nhánh kia.</p>`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "Push vào một đống: đẩy lên",
  },
  {
    kicker: '4.7', title: "Hàng đợi ưu tiên", sub: "lấy ra giá trị nhỏ nhất, đẩy xuống",
    body: `
      <p class="lede">Một <b>hàng đợi ưu tiên</b> giữ các phần tử có độ ưu tiên và luôn đưa ra phần tử khẩn cấp nhất trước: push, và pop giá trị nhỏ nhất. Một đống nhị phân làm cả hai trong O(log n), và xem giá trị nhỏ nhất trong O(1).</p>
      ${pre(M.POP_CODE)}
      <p>Để <b>pop</b>, lấy gốc, chuyển phần tử cuối vào chỗ của nó, rồi <b>đẩy nó xuống</b>: đổi chỗ với con nhỏ hơn khi con đó nhỏ hơn. Từ ${list(M.PUSHED.a)}, pop trả về ${M.POPPED.top}; ${M.PUSHED.a.at(-1)} chuyển lên gốc và chìm ${M.POPPED.swaps.length} tầng, để lại ${list(M.POPPED.a)}.</p>
      <p><b>Heapify.</b> Dựng một đống từ n giá trị bằng n lần push tốn O(n log n), nhưng đẩy xuống mọi nút không phải lá từ nút cuối ngược về gốc chỉ tốn <b>O(n)</b>: hầu hết các nút ở gần đáy và chỉ chìm một hai tầng. ${list(M.HEAPIFY_IN)} trở thành ${list(M.HEAPIFIED.a)} trong ${M.HEAPIFIED.swaps} lần đổi chỗ.</p>
      <p>Hàng đợi ưu tiên sắp lịch các tiến trình, trộn các tệp đã sắp xếp, và chạy các thuật toán Dijkstra và Prim (Chương 6). Mô-đun heapq của Python chính xác là đống tối thiểu dựa trên mảng này. Pop lần lượt mọi phần tử sẽ sắp xếp chúng: <b>sắp xếp vun đống</b> (Chương 5).</p>`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "Lấy ra giá trị nhỏ nhất: đẩy xuống",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `Một BST gồm ${M.KEYS.length} khóa. Một lần tìm đi theo một đường (đỏ) từ gốc.`, facts: () => [["tìm", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "Các nút ở mỗi độ sâu (đỏ), rồi các lá (xanh), không có con.", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["chiều cao nhỏ nhất có thể", M.minHeight(M.N_NODES)]] },
  trTree: { text: "Duyệt giữa: mọi thứ bên trái một nút, rồi nút đó, rồi mọi thứ bên phải nó.", facts: nowFacts('trav') },
  trOut: { text: "Các khóa theo thứ tự được thăm: đã sắp xếp, vì cây là một BST.", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "Mỗi khóa mới (xanh) đi theo đường tìm (đỏ) và trở thành một lá ở chỗ nó rơi khỏi cây.", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} có hai con, nên nút kế vị ${M.DEL.succ} thế chỗ nó.`, facts: nowFacts('del') },
  blTree: { text: "Một phép xoay trái: con phải đi lên, gốc cũ trở thành con trái của nó, và thứ tự duyệt giữa được giữ.", facts: nowFacts('balance') },
  hpTree: { text: "Đống như một cây: mỗi nút cha ≤ các con của nó. Một khóa mới được đẩy lên cho đến khi nút cha của nó nhỏ hơn.", facts: nowFacts('heap') },
  hpArr: { text: "Cũng đống đó như một mảng, từng tầng một. Nút cha của i: (i − 1) // 2.", facts: () => [['before', list(M.HEAP)], ["sau push", list(M.PUSHED.a)]] },
  pqTree: { text: "Pop: gốc rời đi, phần tử cuối thay thế nó và được đẩy xuống qua các con nhỏ hơn của nó.", facts: nowFacts('pq') },
  pqArr: { text: "Mảng sau khi pop.", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};
