// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const G1 = M.G1, D = M.DJ.dist, path = M.pathTo(M.DJ.prev, 'F');
const deg = v => M.ADJ1[v].length, degSum = G1.names.reduce((s, v) => s + deg(v), 0);
const w = (G, u, v) => G.E.find(([a, b]) => (a === u && b === v) || (!G.directed && a === v && b === u))[2];
const sptW = G1.names.filter(v => M.DJ.prev[v]).reduce((s, v) => s + w(G1, M.DJ.prev[v], v), 0);
const times = v => `${M.DF.start[v]}/${M.DF.finish[v]}`;
const skipped = M.MST.log.filter(l => !l.take);
const firstSkip = skipped[0];

export const PAGES = [
  {
    kicker: "Chương 6", title: "Thuật toán đồ thị", sub: "đỉnh, cạnh, và các đường đi giữa chúng",
    body: `
      <p class="lede">Một <b>đồ thị</b> là một tập các <b>đỉnh</b> nối với nhau bằng các <b>cạnh</b>. Thành phố và đường sá, trang web và liên kết, con người và tình bạn, các công việc và thứ tự chúng phải chạy: bất cứ thứ gì gồm các đối tượng và mối nối giữa chúng đều là một đồ thị, và cùng một vài thuật toán trả lời được câu hỏi về tất cả.</p>
      <p>Hình là một đồ thị <b>có trọng số</b>: mỗi cạnh có một độ dài. <b>Thuật toán Dijkstra</b> tìm đường đi ngắn nhất từ ${M.SRC} đến mọi đỉnh. Cạnh trực tiếp ${M.SRC}–B tốn ${w(G1, 'A', 'B')}, nhưng ${M.SRC}–C–B tốn ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B}; đường đi ngắn nhất đến F là ${path.join(' → ')}, độ dài ${D.F}.</p>
      <p>Ta viết <b>V</b> cho số đỉnh và <b>E</b> cho số cạnh (ở đây V = ${G1.names.length}, E = ${G1.E.length}). Thuật toán đồ thị được đo theo cả hai: những thuật toán tốt nhất chạy trong Θ(V + E), đúng bằng thời gian chỉ để đọc đồ thị.</p>
      <p>Chương này lưu trữ đồ thị (6.1), duyệt chúng theo chiều rộng và chiều sâu (6.2–6.3), sắp thứ tự công việc (6.4), tìm đường đi ngắn nhất khi có và không có trọng số âm (6.5–6.6), và nối mọi thứ lại với chi phí rẻ nhất có thể (6.7).</p>`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: "Đường đi ngắn nhất trong một đồ thị có trọng số",
  },
  {
    kicker: '6.1', title: "Lưu trữ một đồ thị", sub: "danh sách kề và ma trận kề",
    body: `
      <p class="lede">Một <b>danh sách kề</b> lưu, với mỗi đỉnh, danh sách các đỉnh lân cận của nó. Một <b>ma trận kề</b> là một bảng V × V mà ô (u, v) chứa trọng số của cạnh, hoặc để trống nếu không có cạnh.</p>
      ${pre(["adj = {", ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>Hình làm sáng một đỉnh mỗi lần: danh sách của nó, hàng của nó trong ma trận, và các cạnh của nó. Số đỉnh lân cận là <b>bậc</b> của đỉnh. Mỗi cạnh vô hướng xuất hiện trong hai danh sách, nên các bậc cộng lại bằng 2E: ở đây ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}. Cũng vì lý do đó, ma trận của một đồ thị vô hướng là đối xứng.</p>
      <table class="data"><tr><th></th><th>danh sách kề</th><th>ma trận kề</th></tr>
        <tr><td>bộ nhớ</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>có cạnh u–v không?</td><td>O(bậc của u)</td><td>O(1)</td></tr>
        <tr><td>duyệt các đỉnh lân cận của u</td><td>O(bậc của u)</td><td>Θ(V)</td></tr></table>
      <p>Hầu hết đồ thị thực tế là <b>thưa</b>: E thấp hơn nhiều so với V². Một bản đồ đường có vài con đường mỗi ngã tư; một mạng xã hội có một tỉ người thì mỗi người có vài trăm bạn. Danh sách là lựa chọn mặc định; ma trận chỉ đáng dùng cho đồ thị <b>dày</b>, hoặc khi việc kiểm tra cạnh trong thời gian hằng là quan trọng.</p>`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: "Một đồ thị, lưu theo hai cách",
  },
  {
    kicker: '6.2', title: "Tìm kiếm theo chiều rộng", sub: "khám phá theo từng vòng, bằng một hàng đợi",
    body: `
      <p class="lede"><b>Tìm kiếm theo chiều rộng</b> (BFS) thăm đỉnh xuất phát, rồi mọi đỉnh lân cận của nó, rồi mọi đỉnh lân cận của chúng, từng vòng một. Một <b>hàng đợi</b> (2.6) giữ thứ tự: các đỉnh được thăm theo thứ tự chúng được khám phá.</p>
      ${pre(M.BFS)}
      <p>Hình chạy nó từ 0. Mỗi đỉnh được <b>khám phá</b> (xanh, thêm vào hàng đợi) đúng một lần, lần đầu một cạnh chạm tới nó, và khoảng cách của nó hơn đỉnh mà từ đó nó được chạm tới một đơn vị. Các cạnh xanh tạo thành <b>cây BFS</b>.</p>
      <p>Vì hàng đợi đưa ra các đỉnh theo thứ tự khoảng cách, BFS tìm được <b>đường đi ngắn nhất trong đồ thị không có trọng số</b>: ít cạnh nhất từ đỉnh xuất phát. Đỉnh 7 cách ${M.BF.dist[7]} cạnh, và lần theo cây ngược từ 7 cho một đường đi như vậy.</p>
      <p>Mỗi đỉnh vào hàng đợi nhiều nhất một lần và mỗi danh sách kề được quét một lần, nên BFS chạy trong <b>Θ(V + E)</b>. Nó tìm số chặng ít nhất trong một mạng, số bậc ngăn cách giữa hai người, và số nước đi ít nhất để giải một câu đố mà các vị trí là các đỉnh.</p>`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: "Tìm kiếm theo chiều rộng từ 0",
  },
  {
    kicker: '6.3', title: "Tìm kiếm theo chiều sâu", sub: "đi sâu, rồi lùi lại",
    body: `
      <p class="lede"><b>Tìm kiếm theo chiều sâu</b> (DFS) đi theo các cạnh càng xa càng tốt, rồi lùi về đỉnh cuối cùng còn cạnh chưa khám phá. Đệ quy giữ dấu vết, như ngăn xếp lời gọi ở 1.5.</p>
      ${pre(M.DFS)}
      <p>Hình là một đồ thị <b>có hướng</b>: mỗi cạnh có một mũi tên. Một chiếc đồng hồ nhảy một lần khi DFS <b>khám phá</b> một đỉnh (đỏ) và một lần khi nó <b>hoàn tất</b> đỉnh đó (xanh), khi mọi cạnh của nó đã được khám phá. Mỗi nhãn là thời điểm khám phá/hoàn tất: u ${times('u')}, v ${times('v')}, y ${times('y')}, x ${times('x')}. Không còn gì đến được từ u, nên DFS khởi động lại tại w (${times('w')}).</p>
      <p>Các khoảng lồng nhau như dấu ngoặc: một đỉnh được khám phá khi đỉnh khác còn mở thì hoàn tất trước đỉnh đó. Một cạnh tới một đỉnh còn mở (đã khám phá, chưa hoàn tất) là một <b>cạnh ngược</b>: nó dẫn tới một tổ tiên trên dấu vết hiện tại, nên nó đóng một <b>chu trình</b>. Ở đây x → v đóng v → y → x → v. Một đồ thị có hướng có chu trình khi và chỉ khi DFS gặp một cạnh ngược.</p>
      <p>DFS cũng chạy trong <b>Θ(V + E)</b>. Nó tìm chu trình, các mảnh mà một đồ thị tách ra (các <b>thành phần liên thông</b>), giải mê cung, và là nền tảng của sắp xếp tô-pô.</p>`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: "Tìm kiếm theo chiều sâu với thời điểm khám phá và hoàn tất",
  },
  {
    kicker: '6.4', title: "Sắp xếp tô-pô", sub: "một thứ tự tôn trọng mọi mũi tên",
    body: `
      <p class="lede">Một <b>đồ thị có hướng không chu trình</b> (DAG) có các mũi tên nhưng không có chu trình. Một <b>thứ tự tô-pô</b> liệt kê các đỉnh của nó sao cho mọi mũi tên đều chỉ về phía trước: mỗi môn học đứng sau các môn tiên quyết, mỗi bước biên dịch đứng sau các tệp nó cần.</p>
      ${pre(M.KAHN)}
      <p><b>Thuật toán Kahn</b> đếm <b>bậc vào</b> của mỗi đỉnh, tức các mũi tên đi vào nó (các môn tiên quyết chưa học). Đỉnh nào có bậc vào 0 có thể đi tiếp; lấy nó ra sẽ gỡ các mũi tên của nó, có thể đưa các đỉnh khác về 0. Hình lấy các môn đã sẵn sàng theo thứ tự bảng chữ cái: ${M.TOPO.order.join(', ')}.</p>
      <p>Các thứ tự khác cũng hợp lệ như vậy (DM có thể đứng đầu); một DAG thường có rất nhiều thứ tự. Nếu tồn tại một chu trình, các đỉnh của nó không bao giờ đạt bậc vào 0, và thứ tự ra ngắn hơn đồ thị: đó là cách các công cụ biên dịch và bảng tính báo một phụ thuộc vòng.</p>
      <p>Mỗi đỉnh và mỗi cạnh được xử lý một lần: <b>Θ(V + E)</b>. DFS cho một cách khác: liệt kê các đỉnh theo thời điểm hoàn tất giảm dần (6.3), vì trong một DAG, với mọi cạnh u → v thì v hoàn tất trước u.</p>`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: "Thuật toán Kahn trên một kế hoạch học",
  },
  {
    kicker: '6.5', title: "Thuật toán Dijkstra", sub: "đường đi ngắn nhất có trọng số",
    body: `
      <p class="lede">Khi có trọng số, ít cạnh nhất không phải là đường đi ngắn nhất. <b>Thuật toán Dijkstra</b> giữ một khoảng cách tốt nhất đã biết cho mọi đỉnh (lúc đầu là ∞) và liên tục <b>chốt</b> đỉnh chưa chốt gần nhất, rồi <b>nới lỏng</b> các cạnh của nó: nếu đi qua nó ngắn hơn, khoảng cách của đỉnh lân cận giảm xuống.</p>
      ${pre(M.DIJKSTRA)}
      <p>Hình chốt ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}. D đầu tiên được 10 qua C, rồi 8 qua B; F đầu tiên được 14 qua D, rồi 12 qua E: đường đi ngắn nhất đến F là ${path.join(' → ')}, ${D.F}, dùng cạnh dài C–E (${w(G1, 'C', 'E')}).</p>
      <p>Vì sao đỉnh chưa chốt gần nhất là kết quả cuối cùng? Mọi đường đi khác đến nó phải rời tập đã chốt qua một đỉnh xa ít nhất bằng nó, và khi <b>không có trọng số âm</b>, phần còn lại của đường đi đó không thể làm nó ngắn hơn.</p>
      <p>Với một đống nhị phân (4.6) làm hàng đợi ưu tiên, mỗi đỉnh được lấy ra một lần và mỗi cạnh đẩy vào nhiều nhất một lần: <b>O((V + E) log V)</b>. Định tuyến bản đồ, định tuyến mạng (OSPF) và tìm đường trong game (A*, thêm một ước lượng khoảng cách) đều được xây trên nó.</p>`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: "Thuật toán Dijkstra với bảng khoảng cách của nó",
  },
  {
    kicker: '6.6', title: "Trọng số âm", sub: "chỗ Dijkstra thất bại, và Bellman–Ford",
    body: `
      <p class="lede">Một trọng số âm là một khoản lợi, không phải chi phí: tiền hoàn lại cho một chặng của chuyến đi, năng lượng thu hồi khi xuống dốc. Nó phá vỡ chứng minh của Dijkstra.</p>
      <p>Trong hình, Dijkstra từ S chốt A tại ${M.DJ5.A} (cạnh S → A) trước khi chốt B tại ${M.DJ5.B}. Cạnh B → A tốn −3, nên S → B → A là ${M.BF5.dist.A}, nhưng A đã được chốt: Dijkstra báo T = ${M.DJ5.T}, trong khi đường đi ngắn nhất S → B → A → T là ${M.BF5.dist.T}.</p>
      ${pre(M.BELLMAN)}
      <p><b>Bellman–Ford</b> không chốt gì sớm. Nó nới lỏng <b>mọi</b> cạnh, V − 1 lần. Một đường đi ngắn nhất dùng nhiều nhất V − 1 cạnh, và sau vòng k mọi đường đi k cạnh đều đã được tính, nên các khoảng cách lúc đó là chính xác. Ở đây vòng thứ hai đã cho T = ${M.BF5.dist.T}. Chi phí: <b>O(VE)</b>, chậm hơn Dijkstra.</p>
      <p>Nếu tổng trọng số của một chu trình là âm, đi vòng quanh nó thêm lần nữa luôn có lợi, và không tồn tại đường đi ngắn nhất. Một lượt cuối phát hiện ra nó: nếu còn cạnh nào nới lỏng được, thì có một <b>chu trình âm</b>. Trong giao dịch tiền tệ, với mỗi tỉ giá r được lưu thành trọng số −log r, một chu trình âm là một vòng giao dịch kết thúc với nhiều tiền hơn lúc bắt đầu.</p>`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: "Bellman–Ford, từng cạnh một",
  },
  {
    kicker: '6.7', title: "Cây khung nhỏ nhất", sub: "nối mọi thứ lại với chi phí rẻ nhất có thể",
    body: `
      <p class="lede">Một <b>cây khung</b> nối tất cả V đỉnh bằng V − 1 cạnh và không có chu trình. Một <b>cây khung nhỏ nhất</b> (MST) có tổng trọng số ít nhất: mạng cáp, ống dẫn hay đường rẻ nhất vươn tới mọi người.</p>
      ${pre(M.KRUSKAL)}
      <p><b>Thuật toán Kruskal</b> lấy các cạnh từ nhẹ nhất đến nặng nhất và giữ một cạnh trừ khi nó đóng một chu trình. Hình lấy ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')} và bỏ ${firstSkip.u}–${firstSkip.v} (${firstSkip.w}), vì A và B đã được nối qua C. Tổng: <b>${M.MST.total}</b>.</p>
      <p>Vì sao tham lam an toàn ở đây? Chia các đỉnh thành hai nhóm bất kỳ: cạnh nhẹ nhất bắc qua giữa chúng thuộc về một MST nào đó (<b>tính chất lát cắt</b>), và mỗi cạnh Kruskal lấy là cạnh nhẹ nhất nối hai mảnh của nó.</p>
      <p>Một cấu trúc <b>union–find</b> theo dõi mỗi đỉnh nằm trong mảnh nào; với hợp theo hạng và nén đường đi, các thao tác của nó gần như O(1), nên việc sắp xếp các cạnh chiếm ưu thế: <b>O(E log E)</b>. Thuật toán Prim thay vào đó nuôi một cây từ một đỉnh, theo kiểu Dijkstra.</p>
      <p>MST không phải là cây đường đi ngắn nhất. Cây Dijkstra từ ${M.SRC} (6.5) dùng C–E (${w(G1, 'C', 'E')}) và nặng ${sptW}; MST nặng ${M.MST.total} nhưng đường đi của nó từ ${M.SRC} đến F dài hơn. Một cái tối thiểu hóa cả mạng, cái kia tối thiểu hóa từng chuyến đi từ một nơi.</p>`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: "Cây khung nhỏ nhất của Kruskal",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `Sáu đỉnh, chín cạnh có trọng số. Các đỉnh đã chốt màu xanh; cạnh đỏ đang được nới lỏng.`, facts: nowFacts('cover') },
  rpGraph: { text: "Đồ thị. Các cạnh của đỉnh đang sáng là danh sách kề của nó.", facts: nowFacts('repr') },
  rpMat: { text: "Ma trận kề: hàng u, cột v chứa trọng số của u–v; ô trống là không có cạnh. Nó đối xứng.", facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ["tổng các bậc", degSum]] },
  bfGraph: { text: "BFS từ 0: mỗi số là khoảng cách của đỉnh tính bằng cạnh; các cạnh xanh tạo thành cây BFS.", facts: nowFacts('bfs') },
  bfQueue: { text: "Hàng đợi: các đỉnh đã khám phá chờ ở đây và rời đi từ phía trước.", facts: () => [["thứ tự thăm", M.BF.order.join(', ')]] },
  dfGraph: { text: "Thời điểm DFS, khám phá/hoàn tất. Đỏ: đang mở; xanh: đã hoàn tất; tối: một cạnh ngược (một chu trình).", facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: "Các môn học và môn tiên quyết. Số xám là bậc vào của mỗi môn: các môn tiên quyết chưa học.", facts: nowFacts('topo') },
  tpOut: { text: "Thứ tự mà thuật toán Kahn tạo ra.", facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: "Các đỉnh đã chốt và cây đường đi ngắn nhất màu xanh; cạnh đang được nới lỏng màu đỏ.", facts: nowFacts('dijkstra') },
  djTab: { text: "Bảng khoảng cách: khoảng cách tốt nhất từ A tìm được đến nay, cuối cùng khi chuyển xanh.", facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: "Bellman–Ford nới lỏng mọi cạnh trong mỗi vòng. Đỏ: một cạnh vừa cải thiện một khoảng cách.", facts: nowFacts('bellman') },
  msGraph: { text: "Cây Kruskal màu xanh; các cạnh tối sẽ đóng một chu trình.", facts: nowFacts('mst') },
};
