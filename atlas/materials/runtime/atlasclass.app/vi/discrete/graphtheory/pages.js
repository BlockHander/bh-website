// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every degree, path, tree and distance comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const W = M.WN, nm = k => `${W[M.WE[k][0]]}–${W[M.WE[k][1]]}`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Đồ thị và cây", sub: "các điểm và đoạn thẳng, và chúng mô hình hóa điều gì",
    body: `
      <p class="lede">Năm 1736, thành phố Königsberg có bảy cây cầu nối hai bờ sông, một hòn đảo và một vùng đất phía đông. Có thể đi bộ qua mỗi cây cầu đúng một lần không?</p>
      <p>Leonhard Euler nhận ra rằng hình dạng của thành phố không quan trọng, chỉ cần biết vùng đất nào nối với cây cầu nào. Ông vẽ mỗi vùng đất thành một điểm và mỗi cây cầu thành một đoạn nối hai điểm: một <b>đồ thị</b>.</p>
      <p>Rồi ông đếm. Một lần đi vào một vùng đất thì phải đi ra, dùng hai cây cầu mỗi lần đi ngang qua, nên mỗi vùng đất trừ điểm xuất phát và điểm kết thúc cần một số cầu <b>chẵn</b>. Ở Königsberg, các số đó là ${M.KDEG.join(', ')}: cả ${M.KODD} đều lẻ. Không tồn tại đường đi như vậy.</p>
      <p>Lập luận đó khai sinh lý thuyết đồ thị. Một đồ thị ${t("G = (V, E)")} gồm một tập <b>đỉnh</b> và một tập <b>cạnh</b>, mỗi cạnh nối hai đỉnh. Đồ thị mô hình hóa bản đồ đường bộ, mạng xã hội, các liên kết của web, mạch điện, phân tử và sự phụ thuộc giữa các công việc.</p>
      <p>Chương này gồm bậc của đỉnh (6.1), đường đi Euler (6.2), cây (6.3), cây khung nhỏ nhất (6.4), đường đi ngắn nhất (6.5), và tô màu và đồ thị phẳng (6.6).</p>`,
    cam: cam('open'), lit: 'land', look: {}, scene: 'open',
    fig: "Những cây cầu ở Königsberg",
  },
  {
    kicker: '6.1', title: "Bậc và bổ đề bắt tay", sub: "mỗi cạnh có hai đầu mút",
    body: `
      <p class="lede"><b>Bậc</b> của một đỉnh, ${t('\\deg(v)')}, là số cạnh gặp đỉnh đó. Hai đỉnh được nối bởi một cạnh gọi là <b>kề nhau</b>.</p>
      <p><b>Bổ đề bắt tay.</b> Trong mọi đồ thị,</p>
      <div class="eq">${tex("\\sum_{v \\in V} \\deg(v) = 2|E|")}</div>
      <p>vì mỗi cạnh cộng thêm 1 vào bậc của mỗi đầu mút trong hai đầu mút của nó. Trong hình, các cạnh lần lượt xuất hiện; tổng bậc luôn bằng hai lần số cạnh, kết thúc ở ${M.HSUM} = 2 × ${M.HE.length}.</p>
      <p>Một hệ quả: số đỉnh bậc lẻ luôn là số <b>chẵn</b> (ở đây là ${M.HDEG.filter(d => d % 2).length}). Vì vậy trong một bữa tiệc, số người đã bắt tay một số lẻ lần là số chẵn.</p>
      <p>Một ít từ vựng. Một <b>đường đi</b> là dãy cạnh nối một dãy các đỉnh phân biệt; một <b>chu trình</b> là đường đi quay về điểm xuất phát. Một đồ thị là <b>liên thông</b> nếu hai đỉnh bất kỳ được nối bởi một đường đi. <b>Đồ thị đầy đủ</b> ${t('K_n')} có một cạnh giữa mọi cặp đỉnh: ${t('\\binom{n}{2}')} cạnh (các cái bắt tay của Chương 4). Một đồ thị là <b>hai phía</b> nếu các đỉnh của nó chia thành hai nhóm sao cho mọi cạnh đều đi giữa hai nhóm; điều đó xảy ra đúng khi nó không có chu trình lẻ.</p>
      <p>Máy tính lưu một đồ thị dưới dạng <b>danh sách kề</b> (các đỉnh lân cận của từng đỉnh) hoặc <b>ma trận kề</b> (một bảng có số 1 ở chỗ hai đỉnh kề nhau).</p>`,
    cam: cam('degree'), lit: 'hVerts', look: {}, scene: 'degree',
    fig: "Tổng bậc bằng hai lần số cạnh",
  },
  {
    kicker: '6.2', title: "Đường đi và chu trình Euler", sub: "mỗi cạnh đúng một lần",
    body: `
      <p class="lede"><b>Đường đi Euler</b> đi qua mỗi cạnh của một đồ thị đúng một lần. <b>Chu trình Euler</b> cũng làm vậy và kết thúc ở nơi xuất phát.</p>
      <p><b>Định lý Euler.</b> Một đồ thị liên thông có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn. Nó có đường đi Euler (nhưng không có chu trình) khi và chỉ khi có đúng hai đỉnh bậc lẻ, và khi đó đường đi phải bắt đầu ở một trong hai đỉnh ấy và kết thúc ở đỉnh kia.</p>
      <p>“Ngôi nhà” trong hình là một hình vuông với cả hai đường chéo và một mái. Các bậc của nó là ${M.EDEG.join(', ')}: có đúng hai đỉnh bậc lẻ, là hai góc dưới. Vì vậy có thể vẽ nó bằng một nét, bắt đầu ở một góc dưới và kết thúc ở góc dưới kia. Bút vẽ một đường đi như vậy:</p>
      <p>${M.WALK.map(([v]) => v).join(' → ')}</p>
      <p>Phép chứng minh mang tính kiến thiết. <b>Thuật toán Hierholzer</b> (1873) đi cho đến khi bị kẹt, điều chỉ có thể xảy ra ở đỉnh cuối, rồi chèn thêm các đường vòng qua những cạnh chưa dùng. Thời gian chạy tỉ lệ với số cạnh.</p>
      <p><b>Đường đi Hamilton</b> thì thăm mỗi <i>đỉnh</i> đúng một lần. Nghe có vẻ giống, nhưng không biết có phép thử đơn giản nào như của Euler: việc quyết định một đồ thị có đường đi Hamilton hay không là NP-đầy đủ, và tìm chu trình Hamilton ngắn nhất là bài toán người bán hàng.</p>`,
    cam: cam('euler', { dy: 0.5 }), lit: 'house', look: {}, scene: 'euler',
    fig: "Một nét liền",
  },
  {
    kicker: '6.3', title: "Cây", sub: "liên thông và không có chu trình",
    body: `
      <p class="lede"><b>Cây</b> là một đồ thị liên thông không có chu trình. Cây gia phả, hệ thống tệp, HTML của một trang web và các cây quyết định ở Chương 4 đều là cây.</p>
      <p>Với một đồ thị có <i>n</i> đỉnh, các điều sau tương đương:</p>
      <ul>
        <li>nó là một cây;</li>
        <li>hai đỉnh bất kỳ được nối bởi đúng một đường đi;</li>
        <li>nó liên thông và có đúng ${t("n - 1")} cạnh;</li>
        <li>nó không có chu trình và có đúng ${t("n - 1")} cạnh.</li>
      </ul>
      <p>Cây trong hình có ${M.TN} đỉnh và ${M.TE.length} cạnh. Thêm một cạnh bất kỳ giữa hai đỉnh của nó sẽ tạo ra một chu trình, vì hai đỉnh đó đã được nối bởi một đường đi: cạnh đỏ 3–4 đóng kín 3 – 1 – 4. Bỏ đi một cạnh bất kỳ thì nó mất liên thông.</p>
      <p>Vì sao ${t("n - 1")}: một cây có ít nhất hai đỉnh thì có một <b>lá</b> (đỉnh bậc 1; đi theo một đường đi dài nhất đến đầu mút). Bỏ lá và cạnh của nó thì phần còn lại là một cây nhỏ hơn, nên quy nạp theo <i>n</i> cho ra số cạnh.</p>
      <p><b>Cây có gốc</b> chọn một đỉnh làm gốc, từ đó mỗi đỉnh khác có một đỉnh cha và cây trở thành một hệ thống phân cấp. <b>Cây nhị phân</b> cho mỗi đỉnh có nhiều nhất hai con; cây có chiều cao <i>h</i> chứa nhiều nhất ${t("2^{h+1} - 1")} đỉnh, vì thế các cây tìm kiếm cân bằng tìm được một phần tử trong một triệu phần tử chỉ sau khoảng 20 bước.</p>`,
    cam: cam('trees'), lit: 'extra', look: {}, scene: 'trees',
    fig: "Một cây, và thừa một cạnh",
  },
  {
    kicker: '6.4', title: "Cây khung", sub: "Thuật toán Kruskal",
    body: `
      <p class="lede"><b>Cây khung</b> của một đồ thị liên thông là một cây dùng mọi đỉnh và một số cạnh. Nếu các cạnh có <b>trọng số</b> (chi phí, độ dài), thì <b>cây khung nhỏ nhất</b> là cây có tổng trọng số nhỏ nhất: cách rẻ nhất để nối mọi thứ lại, như khi đặt cáp giữa các thị trấn.</p>
      <p><b>Thuật toán Kruskal</b> (1956) là thuật toán tham lam: sắp xếp các cạnh từ nhẹ nhất đến nặng nhất, và lấy từng cạnh trừ khi nó đóng kín một chu trình với các cạnh đã lấy. Dừng sau ${t("n - 1")} cạnh.</p>
      ${tbl(['edge', 'weight', 'decision'], M.KRUSKAL.map(([k, ok]) => [nm(k), M.WE[k][2], ok ? 'take' : "bỏ qua: đóng kín một chu trình"]))}
      <p>Cây dùng ${M.MST.map(nm).join(', ')}, với tổng trọng số ${M.MST_W}. Khi đã có năm cạnh, mọi cạnh về sau đều nối hai đỉnh đã liên thông, nên bị bỏ qua.</p>
      <p>Vì sao cách tham lam hiệu quả ở đây: với mọi cách chia các đỉnh thành hai nhóm, cạnh nhẹ nhất giữa hai nhóm thuộc về một cây khung nhỏ nhất nào đó (nếu một cây dùng cạnh nặng hơn đi qua hai nhóm, thay nó bằng cạnh nhẹ hơn sẽ tốn ít hơn). Kruskal chỉ lấy những cạnh như vậy. <b>Thuật toán Prim</b> thì phát triển một cây từ một đỉnh xuất phát, luôn thêm cạnh nhẹ nhất đi ra khỏi cây, và đạt cùng tổng trọng số.</p>`,
    cam: cam('mst'), lit: 'mstGraph', look: {}, scene: 'mst',
    fig: "Thuật toán Kruskal",
  },
  {
    kicker: '6.5', title: "Đường đi ngắn nhất", sub: "Thuật toán Dijkstra",
    body: `
      <p class="lede">Trên cùng đồ thị có trọng số này, đường đi ngắn nhất từ A đến mọi đỉnh khác là gì? <b>Thuật toán Dijkstra</b> (1959) giải được bài toán này cho mọi đồ thị có trọng số không âm.</p>
      <p>Giữ một khoảng cách tạm thời cho mỗi đỉnh, 0 cho A và ∞ cho các đỉnh còn lại. Lặp lại việc <b>chốt</b> đỉnh chưa chốt có khoảng cách tạm thời nhỏ nhất, rồi cập nhật các đỉnh kề của nó: nếu đi qua nó ngắn hơn thì giảm khoảng cách của chúng.</p>
      ${tbl(['settled', "khoảng cách từ A", "đường đi ngắn nhất"], M.DIJK.order.map(v => [W[v], M.DIJK.dist[v], M.pathTo(v).map(j => W[j]).join(' → ')]))}
      <p>Vì sao chốt đỉnh gần nhất là an toàn: mọi đường đi khác đến nó sẽ rời vùng đã chốt qua một đỉnh có khoảng cách ít nhất bằng nó, và trọng số không thể âm, nên đường đi đó không ngắn hơn.</p>
      <p>Cây đường đi ngắn nhất <b>không</b> phải là cây khung nhỏ nhất. Nó dùng A–B (trọng số 4) để đến B trực tiếp, trong khi cây khung dùng B–C (3), rẻ hơn cho mạng nhưng làm B cách A ${M.DIJK.dist[2] + 3} thay vì ${M.DIJK.dist[1]}. Cực tiểu hóa tổng và cực tiểu hóa từng khoảng cách là hai mục tiêu khác nhau.</p>
      <p>Ứng dụng bản đồ, định tuyến internet (giao thức OSPF chạy Dijkstra trên mỗi bộ định tuyến) và tìm đường trong trò chơi đều dựa trên ý tưởng này.</p>`,
    cam: cam('dijkstra'), lit: 'dijGraph', look: {}, scene: 'dijkstra',
    fig: "Thuật toán Dijkstra",
  },
  {
    kicker: '6.6', title: "Tô màu và đồ thị phẳng", sub: "V − E + F = 2",
    body: `
      <p class="lede">Một phép <b>tô màu</b> gán cho mỗi đỉnh một màu sao cho các đỉnh kề nhau khác màu. Số màu ít nhất đủ dùng là <b>sắc số</b> ${t('\\chi(G)')}.</p>
      <p>Tô màu mô hình hóa các xung đột: các kỳ thi có chung một sinh viên phải xếp vào các khung giờ khác nhau, và các tháp phát sóng ở gần nhau phải dùng các tần số khác nhau. Sắc số là số khung giờ hoặc tần số ít nhất cần dùng.</p>
      <p>Hình tô màu một <b>bánh xe</b>: một vành gồm 5 đỉnh tạo thành chu trình, và một tâm nối với tất cả các đỉnh đó. Một chu trình lẻ không thể luân phiên hai màu, nên vành cần 3 màu; tâm chạm tất cả các đỉnh vành, nên cần màu thứ 4. ${t(`\\chi = ${M.CHROMATIC}`)}. Tô từng đỉnh một bằng màu đầu tiên phù hợp (phương pháp <b>tham lam</b>) tình cờ tìm được kết quả này ở đây, nhưng nói chung nó có thể dùng nhiều màu hơn mức cần thiết.</p>
      <p>Một đồ thị là <b>phẳng</b> nếu có thể vẽ mà không có cạnh nào cắt nhau. Khi đó nó chia mặt phẳng thành các <b>mặt</b> (tính cả mặt ngoài), và với một đồ thị phẳng liên thông thì <b>công thức Euler</b> đúng:</p>
      <div class="eq">${tex("V - E + F = 2")}</div>
      <p>Với bánh xe: ${M.CV} − ${M.CEN} + ${M.CF} = ${M.CV - M.CEN + M.CF} (năm tam giác và mặt ngoài). Các cạnh của một hình lập phương cho 8 − 12 + 6 = 2.</p>
      <p>Công thức Euler cho thấy ${t('K_5')} và ${t('K_{3,3}')} không phẳng. Và <b>định lý bốn màu</b> (Appel và Haken, 1976, chứng minh lớn đầu tiên dựa vào máy tính) nói rằng mọi đồ thị phẳng đều có thể tô bằng nhiều nhất bốn màu: mọi bản đồ, tô sao cho các nước láng giềng khác màu.</p>`,
    cam: cam('color'), lit: 'colors', look: {}, scene: 'color',
    fig: "Bốn màu cho một bánh xe",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bridges: { text: "Bảy cây cầu, mỗi cầu một cạnh. Hai cặp cầu nối cùng các vùng đất.", facts: () => [['bridges', M.BRIDGES.length]] },
  land: { text: "Bốn vùng đất, mỗi vùng một đỉnh, ghi bậc của chúng.", facts: () => M.LAND.map((l, i) => [l, M.KDEG[i]]) },
  hEdges: { text: "Các cạnh, thêm lần lượt từng cạnh. Mỗi cạnh cộng 1 vào hai bậc.", facts: s => [['edges', M.reveal(at(s, 'degree'), 'degree', M.HE.length).k]] },
  hVerts: { text: "Các đỉnh, ghi bậc của chúng. Các đỉnh bậc lẻ (màu đỏ) luôn có số lượng chẵn.", facts: () => [["tổng bậc", M.HSUM], ['edges', M.HE.length]] },
  house: { text: "Ngôi nhà: một hình vuông, cả hai đường chéo và một mái. Vẽ bằng một nét.", facts: () => [['edges', M.EE.length], ['path', M.WALK.map(([v]) => v).join('→')]] },
  houseVerts: { text: "Các đỉnh của nó. Có đúng hai đỉnh bậc lẻ, nên đường đi Euler chạy từ đỉnh này đến đỉnh kia.", facts: () => [['degrees', M.EDEG.join(', ')]] },
  tree: { text: `Một cây có ${M.TN} đỉnh và ${M.TE.length} cạnh: liên thông, không có chu trình, một đường đi giữa hai đỉnh bất kỳ.`, facts: () => [['edges', `${M.TN} − 1 = ${M.TE.length}`]] },
  extra: { text: "Thêm một cạnh: hai đầu mút của nó đã được nối bởi một đường đi, nên nó đóng kín một chu trình.", facts: () => [['cycle', '3 – 1 – 4 – 3']] },
  mstGraph: { text: "Thuật toán Kruskal: các cạnh xanh lam được lấy; một cạnh đỏ bị bỏ qua vì nó đóng kín một chu trình.", facts: s => { const k = M.mstAt(at(s, 'mst')).k; return [["số cạnh đã xét", k], ["trọng số cây", M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((t2, [e]) => t2 + M.WE[e][2], 0)]]; } },
  dijGraph: { text: "Thuật toán Dijkstra từ A: các đỉnh xanh lam đã được chốt, với khoảng cách cuối cùng của chúng; các cạnh xanh lam tạo thành cây đường đi ngắn nhất.", facts: s => { const k = M.dijkAt(at(s, 'dijkstra')).k; return M.DIJK.order.slice(0, k).map(v => [W[v], M.DIJK.dist[v]]); } },
  wheel: { text: "Một bánh xe: một chu trình 5 đỉnh và một tâm nối với mọi đỉnh trên vành. Nó là đồ thị phẳng.", facts: () => [["V, E, F", `${M.CV}, ${M.CEN}, ${M.CF}`]] },
  colors: { text: "Một phép tô màu hợp lệ bằng đỏ, xanh lam, xám và đen: không có cạnh nào nối hai đỉnh cùng màu.", facts: () => [['colors', M.CHROMATIC]] },
};
