// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 1", title: "Vectơ và không gian", sub: "ba số cho mỗi điểm",
    body: `
      <p class="lede">Giải tích một biến sống trên một đường thẳng và trong mặt phẳng. Giải tích nhiều biến tiến vào không gian, nơi một điểm cần ba số và một hướng cần một vectơ.</p>
      <p>Chương này xây dựng ngôn ngữ mà phần còn lại của cuốn sách được viết bằng: tọa độ trong ba chiều, các vectơ và hai cách nhân chúng, và những đối tượng đơn giản nhất trong không gian, đường thẳng và mặt phẳng, cùng các mặt bậc hai cong.</p>
      <p>Hình đi từ gốc tọa độ đến điểm (3, 2, 4), từng trục một, rồi đi thẳng đến đó. Độ dài của nó, √29, có được bằng cách dùng định lý Pythagore hai lần.</p>
      <p>Mọi thứ về sau đều xây trên những công cụ này. Mặt phẳng tiếp xúc cần vectơ pháp tuyến (Chương 3), gradient là các vectơ (Chương 4), và thông lượng cần tích có hướng (Chương 7).</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "Ba bước, hoặc một",
  },
  {
    kicker: '1.1', title: "Tọa độ ba chiều", sub: "x, y, z và khoảng cách giữa các điểm",
    body: `
      <p class="lede">Ba trục đôi một vuông góc gặp nhau tại gốc tọa độ <i>O</i>. Đặt các ngón tay phải dọc theo trục <i>x</i> dương và cuộn chúng về phía trục <i>y</i> dương: ngón cái của bạn chỉ dọc theo trục <i>z</i> dương. Đó là một hệ <b>thuận tay phải</b>, hệ mà mọi sách giáo khoa đều dùng.</p>
      <p>Điểm <i>P</i>(3, 2, 4) là một đỉnh của hình hộp 3 nhân 2 nhân 4 có đỉnh đối diện là <i>O</i>. Khoảng cách của nó từ <i>O</i> là đường chéo dài của hộp. Đường chéo của đáy là √(3² + 2²), và đó là một cạnh góc vuông của một tam giác vuông có cạnh góc vuông kia là chiều cao 4:</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>Giữa hai điểm bất kỳ, cùng ý tưởng đó cho <b>công thức khoảng cách</b>:</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>Từ (1, −1, 1) đến (3, 2, 4), các hiệu là 2, 3 và 3, nên <i>d</i> = √22 ≈ ${f(M.D12, 3)}.</p>
      <p>Các điểm cách tâm (<i>a</i>, <i>b</i>, <i>c</i>) một khoảng cố định <i>r</i> tạo thành một <b>mặt cầu</b>: (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>². Trong không gian, phương trình <i>z</i> = 4 không phải là một đường thẳng mà là cả một mặt phẳng, song song với sàn.</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "Điểm (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "Vectơ", sub: "một độ dài và một hướng",
    body: `
      <p class="lede">Một <b>vectơ</b> có độ dài và hướng nhưng không có vị trí cố định. Các thành phần của nó cho biết nó đi bao xa dọc theo mỗi trục: <b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>, trong đó <b>i</b>, <b>j</b>, <b>k</b> là các vectơ đơn vị dọc theo các trục.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>Phép cộng</b> được làm theo từng thành phần, và vẽ nối đuôi đầu: trượt <b>v</b> sao cho nó bắt đầu ở nơi <b>u</b> kết thúc, và tổng chạy từ điểm đầu của <b>u</b> đến điểm cuối của <b>v</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>Tổng là đường chéo của hình bình hành mà hai vectơ căng ra, và <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>.</p>
      <p><b>Phép nhân với một số</b> nhân mọi thành phần: 2<b>u</b> = ⟨4, 2, 4⟩ dài gấp đôi, và −<b>u</b> hướng ngược lại. Chia một vectơ cho độ dài của nó cho <b>vectơ đơn vị</b> theo hướng của nó:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v, nối đầu với đuôi",
  },
  {
    kicker: '1.3', title: "Tích vô hướng", sub: "hai vectơ đồng thuận đến mức nào",
    body: `
      <p class="lede"><b>Tích vô hướng</b> nhân các thành phần tương ứng rồi cộng lại. Kết quả là một số, không phải một vectơ:</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>Nó cũng đo góc θ giữa hai vectơ, theo định lý cosin:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>Dấu cho biết tất cả. Dương nghĩa là góc nhọn, bằng không nghĩa là các vectơ <b>vuông góc</b> (trực giao), và âm nghĩa là góc tù. Trong hình <b>v</b> xoay quanh trong khi giữ nguyên độ dài, và số đọc cho thấy <b>u</b> · <b>v</b> theo |<b>u</b>||<b>v</b>| cos θ.</p>
      <p><b>Hình chiếu</b> của <b>v</b> lên <b>u</b> là cái bóng mà <b>v</b> đổ xuống đường thẳng của <b>u</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>Công do một lực <b>F</b> sinh ra trên một độ dời <b>D</b> là <b>F</b> · <b>D</b>: chỉ phần của lực dọc theo chuyển động mới tính.</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "Bóng của v trên u",
  },
  {
    kicker: '1.4', title: "Tích có hướng", sub: "một vectơ vuông góc với cả hai",
    body: `
      <p class="lede"><b>Tích có hướng</b> của hai vectơ trong không gian là một vectơ thứ ba, vuông góc với cả hai. Cách dễ nhất để tính là dùng định thức:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>Kiểm tra nó vuông góc với cả hai: ⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0, và ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0.</p>
      <p><b>Độ dài của nó là diện tích</b> hình bình hành mà <b>u</b> và <b>v</b> căng ra:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>Hướng của nó theo <b>quy tắc bàn tay phải</b>: cuộn các ngón tay từ <b>u</b> về phía <b>v</b> thì ngón cái chỉ dọc theo <b>u</b> × <b>v</b>. Đổi thứ tự thì đảo hướng, nên <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>). Các vectơ song song không căng ra diện tích nào, nên tích có hướng của chúng là <b>0</b>. Khi <b>v</b> xoay trong hình, mũi tên dài nhất khi góc là 90°.</p>
      <p>Với một vectơ thứ ba <b>w</b>, <b>tích hỗn tạp</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| là thể tích của hình hộp xiên mà ba vectơ căng ra.</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "u × v, đứng trên hình bình hành của nó",
  },
  {
    kicker: '1.5', title: "Đường thẳng trong không gian", sub: "một điểm và một hướng",
    body: `
      <p class="lede">Một đường thẳng trong không gian được xác định bởi một điểm trên nó, <b>r</b><sub>0</sub>, và một vectơ chỉ phương <b>d</b>. Mọi điểm trên đường thẳng là <b>r</b><sub>0</sub> cộng với một bội nào đó của <b>d</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>Viết từng tọa độ một, đây là các <b>phương trình tham số</b> <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 3 − <i>t</i>. Giải mỗi phương trình theo <i>t</i> cho các <b>phương trình chính tắc</b>:</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>Trong mặt phẳng, hai đường thẳng hoặc cắt nhau hoặc song song. Trong không gian có khả năng thứ ba. Đường thẳng xanh ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ không song song với đường thứ nhất, vì phương của nó không phải là bội của ⟨2, 1, −1⟩, nhưng hai đường không bao giờ gặp nhau. Chúng là hai đường thẳng <b>chéo nhau</b>.</p>
      <p>Khoảng cách ngắn nhất giữa chúng chạy dọc theo <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩, vuông góc với cả hai đường. Chiếu vectơ giữa hai điểm gốc của chúng lên nó: |⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}.</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "Mặt phẳng", sub: "một điểm và một pháp tuyến",
    body: `
      <p class="lede">Một mặt phẳng được xác định bởi một điểm <b>r</b><sub>0</sub> trên nó và một <b>vectơ pháp tuyến</b> <b>n</b> vuông góc với nó. Một điểm <b>r</b> nằm trong mặt phẳng đúng khi mũi tên từ <b>r</b><sub>0</sub> đến <b>r</b> vuông góc với <b>n</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>Với <b>n</b> = ⟨1, 2, 2⟩ và <b>r</b><sub>0</sub> = (1, 1, 1): 1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0, hay</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p>Các hệ số của <i>x</i>, <i>y</i>, <i>z</i> chính là pháp tuyến, nên có thể đọc ngay một pháp tuyến từ phương trình của bất kỳ mặt phẳng nào. Khoảng cách từ một điểm (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) đến mặt phẳng <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> ở bên dưới; từ gốc tọa độ nó là |0 − 5|/√9 = 5/3.</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>Để tìm nơi một đường thẳng cắt mặt phẳng, hãy thế nó vào. Với đường thẳng ở 1.5: (1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 cho 7 + 2<i>t</i> = 5, nên <i>t</i> = ${M.TMEET} và điểm đó là (${M.MEET.join(', ').replace(/-/g, '−')}).</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 và pháp tuyến của nó",
  },
  {
    kicker: '1.7', title: "Mặt bậc hai", sub: "phương trình bậc hai, nhìn qua các vết của chúng",
    body: `
      <p class="lede">Một phương trình bậc nhất theo <i>x</i>, <i>y</i>, <i>z</i> là một mặt phẳng. Một phương trình bậc hai là một <b>mặt bậc hai</b>. Sáu hình dạng bao quát gần như mọi trường hợp, và mỗi hình được nhận ra qua các <b>vết</b> của nó, những đường cong nơi nó gặp các mặt phẳng <i>x</i> = <i>k</i>, <i>y</i> = <i>k</i> hoặc <i>z</i> = <i>k</i>.</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "toàn là elip"],
        ["paraboloid eliptic", "<i>z</i> = <i>x</i>² + <i>y</i>²", "đường tròn theo chiều ngang, parabol theo chiều dọc"],
        ["paraboloid hyperbolic", "<i>z</i> = <i>x</i>² − <i>y</i>²", "hyperbol theo chiều ngang, parabol theo chiều dọc"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "đường tròn theo chiều ngang; hai đường thẳng cắt nhau qua trục"],
        ["hyperboloid một tầng", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "đường tròn theo chiều ngang, hyperbol theo chiều dọc"],
        ["hyperboloid hai tầng", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "đường tròn khi |<i>z</i>| &gt; 1, không có gì ở giữa"]])}
      <p><b>Yên ngựa</b> <i>z</i> = <i>x</i>² − <i>y</i>² tăng dọc theo trục <i>x</i> và giảm dọc theo trục <i>y</i>, nên gốc tọa độ là cực tiểu theo một hướng và cực đại theo hướng kia. Chương 4 sẽ gọi một điểm như vậy là điểm yên ngựa.</p>
      <p>Hình biến một mặt thành mặt tiếp theo. Hãy đếm các dấu trừ. Không có dấu nào thì mặt là mặt kín (elipxoit). Có một dấu thì là hyperboloid một tầng. Có hai dấu thì là hyperboloid hai tầng. Khi một biến chỉ xuất hiện ở lũy thừa bậc nhất, mặt là một paraboloid.</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "Năm mặt bậc hai, lần lượt từng mặt",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "Chiếc hộp có một đỉnh ở gốc tọa độ và đỉnh đối diện ở P. Các cạnh của nó chạy dọc theo các trục, dài 3, 2 và 4.", facts: () => [['edges', '3, 2, 4'], ["đường chéo đáy", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "Ba bước mà các tọa độ mô tả: 3 dọc theo x, 2 dọc theo y, 4 lên dọc theo z. Thứ tự không quan trọng; mọi lộ trình đều kết thúc ở cùng một đỉnh.", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "Lộ trình thẳng từ O đến P, đường chéo dài của hộp. Dùng định lý Pythagore hai lần cho ta độ dài của nó.", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "Điểm P(3, 2, 4). Từ bất kỳ điểm nào, đoạn rơi xuống sàn rồi đi đến mỗi trục cho ta đọc ra các tọa độ của nó.", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["khoảng cách từ O", f(M.DIST0, 3)]] },
  u: { text: "Vectơ u = ⟨2, 1, 2⟩, vẽ từ gốc tọa độ. Cùng mũi tên ấy vẽ ở bất kỳ đâu khác vẫn là cùng một vectơ.", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "Vectơ v = ⟨1, 3, 0⟩. Nó nằm phẳng, vì thành phần z của nó là 0. Một bản sao trượt đến đầu mút của u để cộng chúng.", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v, từ điểm đầu của u đến điểm cuối của v đã dời: đường chéo của hình bình hành mà hai vectơ căng ra.", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "Vectơ đơn vị û = u/|u|: hướng của u, độ dài 1.", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "Vectơ cố định u = ⟨2, 1, 2⟩ và cả đường thẳng đi qua nó, nơi bóng của v rơi xuống.", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v giữ nguyên độ dài √10 trong khi góc của nó với u thay đổi. Tích vô hướng của nó với u là |u||v| cos θ.", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "Hình chiếu của v lên u: chân đường vuông góc hạ từ đầu mút của v xuống đường thẳng của u. Nó hướng theo u khi θ < 90° và ngược với u khi θ > 90°.", facts: s => [["thành phần vô hướng", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩, một cạnh của hình bình hành.", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v, cạnh còn lại, xoay lại gần u rồi ra xa. Độ dài của nó vẫn là √10.", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "Hình bình hành căng bởi u và v. Diện tích của nó là đáy nhân chiều cao: |u| · |v| sin θ.", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "u × v, vuông góc với hình bình hành, vẽ bằng 0.4 độ dài thật. Quy tắc bàn tay phải xác định nó hướng về phía nào.", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "Đường thẳng r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩, vẽ cho −2.6 ≤ t ≤ 1.6. Nó kéo dài mãi về cả hai phía.", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "Điểm gốc r₀ = ⟨1, 0, 3⟩, nơi t = 0. Bất kỳ điểm nào khác của đường thẳng cũng có thể làm điểm gốc.", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "t nhân vectơ chỉ phương, cộng vào r₀. Khi t chạy, đầu mút chạy dọc cả đường thẳng.", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "Một đường thẳng thứ hai, ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩. Không song song với đường đầu và không bao giờ gặp nó: các đường thẳng chéo nhau chỉ tồn tại trong ba chiều trở lên.", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["khoảng cách gần nhất", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "Mặt phẳng x + 2y + 2z = 5. Các giao điểm với trục của nó là x = 5, y = 5/2 và z = 5/2.", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "Vectơ pháp tuyến n = ⟨1, 2, 2⟩ tại r₀ = (1, 1, 1), vẽ bằng 0.6 độ dài thật. Các thành phần của nó là các hệ số trong phương trình.", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "Một điểm r quay quanh r₀ trong mặt phẳng, và vectơ r − r₀ từ r₀ đến nó. Nó luôn vuông góc với n.", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["góc quanh r₀", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "Đoạn ngắn nhất từ gốc tọa độ đến mặt phẳng chạy dọc theo n và gặp mặt phẳng tại (5/9)⟨1, 2, 2⟩.", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "Đường thẳng ở 1.5 cắt mặt phẳng nơi các tọa độ của nó thỏa x + 2y + 2z = 5, tại t = −1.", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "Một tấm biến đổi từ mặt bậc hai này sang mặt tiếp theo. Ở mỗi mặt, mọi lát cắt song song với một mặt phẳng tọa độ là một đường conic: một elip, một parabol hoặc một hyperbol.", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
