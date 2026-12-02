// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Phương trình tuyến tính", sub: "các đường thẳng, các mặt phẳng và nơi chúng gặp nhau",
    body: `
      <p class="lede">Một phương trình tuyến tính cộng các ẩn của nó, mỗi ẩn nhân với một số, và cho tổng bằng một số: ${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}. Không có bình phương, không có tích của các ẩn, không có căn bậc hai. Một <b>hệ</b> là nhiều phương trình như vậy phải cùng đúng một lúc.</p>
      <p>Mỗi phương trình ba ẩn là một mặt phẳng trong không gian. Hình cho thấy ba mặt phẳng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>Khi các vế phải thay đổi, các mặt phẳng trượt đi mà không quay, và điểm mà cả ba gặp nhau di chuyển theo chúng. Khi các mặt phẳng dừng ở chỗ các phương trình đặt ra, chúng gặp nhau tại đúng một điểm, ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}: hãy kiểm tra rằng nó thỏa cả ba.</p>
      <p>Đại số tuyến tính là môn học nghiên cứu các hệ như vậy, và các vectơ cùng ma trận mô tả chúng. Nó nằm bên dưới đồ họa máy tính, khớp dữ liệu, công cụ tìm kiếm, học máy, mạch điện và cơ học lượng tử, bởi vì rất nhiều bài toán hoặc là tuyến tính hoặc được giải bằng cách xấp xỉ chúng bằng một thứ tuyến tính.</p>
    `,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Ba mặt phẳng, một điểm",
  },
  {
    kicker: '1.1', title: "Hệ phương trình tuyến tính", sub: "một nghiệm, vô nghiệm, hoặc vô số nghiệm",
    body: `
      <p class="lede">Một <b>nghiệm</b> của một hệ là một danh sách các số làm cho mọi phương trình đồng thời đúng. <b>Tập nghiệm</b> là tất cả các nghiệm đó. Hai hệ là <b>tương đương</b> khi chúng có cùng tập nghiệm.</p>
      <p>Với hai ẩn, mỗi phương trình là một đường thẳng, và một nghiệm là một điểm nằm trên mọi đường thẳng. Hai đường thẳng chỉ có thể gặp nhau theo ba cách, được thể hiện từ trái sang phải trong hình:</p>
      <ul>
        <li><b>Một lần.</b> ${tex.inline("x + y = 3")} và ${tex.inline("x - y = 1")} cắt nhau tại ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}: đúng một nghiệm.</li>
        <li><b>Không bao giờ.</b> ${tex.inline("x + y = 3")} và ${tex.inline("x + y = 1")} song song. Không điểm nào có tổng bằng 3 và bằng 1: vô nghiệm. Hệ <b>không tương thích</b>.</li>
        <li><b>Ở mọi nơi.</b> ${tex.inline("2x + 2y = 6")} là phương trình thứ nhất nhân đôi, cùng một đường thẳng. Mọi điểm trên nó đều là một nghiệm: vô số nghiệm.</li>
      </ul>
      <p>Điểm xám chạy trên đường thẳng thứ nhất. Nó chỉ là nghiệm của hệ ở chỗ nó cũng nằm trên đường xanh lam.</p>
      <p>Ba kết quả đó đúng cho bất kỳ số phương trình và số ẩn nào. Một hệ tuyến tính có <b>vô nghiệm, đúng một nghiệm, hoặc vô số nghiệm</b>; không bao giờ có đúng hai nghiệm. Nếu có hai nghiệm, mọi điểm trên đường thẳng đi qua chúng cũng sẽ là nghiệm.</p>
    `,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "Hai đường thẳng gặp nhau một lần, không bao giờ, hoặc ở mọi nơi",
  },
  {
    kicker: '1.2', title: "Khử hàng và các dạng bậc thang", sub: "đơn giản hóa các phương trình, giữ nguyên các nghiệm",
    body: `
      <p class="lede">Một hệ được lưu thành <b>ma trận mở rộng</b> của nó: các hệ số, rồi một vạch, rồi các vế phải. Ba <b>phép biến đổi hàng sơ cấp</b> đưa nó thành một hệ tương đương: thay một hàng bằng chính nó cộng một bội của hàng khác (<b>phép thay</b>), đổi chỗ hai hàng (<b>phép đổi chỗ</b>), và nhân một hàng với một số khác 0 (<b>phép nhân</b>).</p>
      <p>Mỗi phép đều khả nghịch, và mỗi phép giữ nguyên mọi nghiệm, nên có thể dùng thoải mái để đơn giản hóa. Lấy ${tex.inline("x + 2y = 5")}, ${tex.inline("3x - y = 1")}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>Ma trận cuối đọc là ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}. Trong hình, mỗi phép biến đổi làm một đường thẳng quay, nhưng luôn quanh cùng một điểm (1, 2): hàng mới là một tổ hợp của các hàng mà (1, 2) đã thỏa.</p>
      <p>Một ma trận ở <b>dạng bậc thang</b> khi các hàng toàn số 0 (nếu có) nằm ở dưới cùng và phần tử khác 0 đầu tiên của mỗi hàng (<b>phần tử trụ</b> của nó) nằm bên phải phần tử trụ của hàng ở trên. Ở <b>dạng bậc thang rút gọn</b>, mọi phần tử trụ đều bằng 1 và là phần tử khác 0 duy nhất trong cột của nó. Mọi ma trận đều khử hàng được về đúng một dạng bậc thang rút gọn.</p>
      <p>Các cột có phần tử trụ thuộc về các <b>biến cơ sở</b>; các cột còn lại là các <b>biến tự do</b>, có thể nhận giá trị bất kỳ. Một hệ tương thích đúng khi không có hàng nào rút gọn thành ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} với ${tex.inline(String.raw`c \ne 0`)}; khi đó nó có một nghiệm nếu không có biến tự do và có vô số nghiệm nếu có ít nhất một biến tự do. Thủ tục này là <b>phép khử Gauss</b>, dù các nhà toán học Trung Hoa đã dùng nó, trên các bàn tính thẻ, trong <i>Cửu chương toán thuật</i> khoảng hai nghìn năm trước.</p>
    `,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "Các phép biến đổi hàng làm quay các đường thẳng, không làm đổi nghiệm",
  },
  {
    kicker: '1.3', title: "Phương trình vectơ", sub: "cùng một hệ, đọc theo các cột",
    body: `
      <p class="lede">Một <b>vectơ</b> trong ${tex.inline(String.raw`\mathbb{R}^n`)} là một danh sách <i>n</i> số, viết thành một cột. Các vectơ cộng với nhau theo từng phần tử và nhân với vô hướng theo từng phần tử. Một <b>tổ hợp tuyến tính</b> của ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} là ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)} với các trọng số ${tex.inline('c_i')} nào đó.</p>
      <p>Hệ ở trang trước đòi hỏi các trọng số cho các cột của nó:</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>Đọc theo hàng, đây lại là hai phương trình. Đọc dưới dạng vectơ, nó hỏi: cần bao nhiêu ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} và bao nhiêu ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} để cộng lại bằng <b>b</b>? Hình đặt ${tex.inline(String.raw`x_1\mathbf{a}_1`)} và ${tex.inline(String.raw`x_2\mathbf{a}_2`)} nối đầu với đuôi. Với các trọng số từ phép khử hàng, ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} và ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}, chúng rơi đúng vào <b>b</b>:</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>Hai bức tranh của một bài toán: <b>bức tranh hàng</b> (các đường thẳng cắt nhau) và <b>bức tranh cột</b> (các mũi tên kết hợp). Một phương trình vectơ ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} có cùng nghiệm với hệ có ma trận mở rộng là ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)}.</p>
    `,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b, nối đầu với đuôi",
  },
  {
    kicker: '1.4', title: "Phương trình ma trận Ax = b", sub: "và không gian sinh bởi các cột",
    body: `
      <p class="lede">Tích của một ma trận <i>A</i> có các cột ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} với một vectơ <b>x</b> trong ${tex.inline(String.raw`\mathbb{R}^n`)} là tổ hợp của các cột với các thành phần của <b>x</b> làm trọng số: ${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}. Vậy một hệ, một phương trình vectơ và <b>phương trình ma trận</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} là ba cách viết một bài toán.</p>
      <p><b>Không gian sinh</b> của một tập vectơ là mọi tổ hợp tuyến tính của chúng. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} có nghiệm đúng khi <b>b</b> nằm trong không gian sinh bởi các cột của <i>A</i>.</p>
      <p>Trong hình, ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} và ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} sinh ra một mặt phẳng qua gốc tọa độ, mặt phẳng ${tex.inline("x_3 = x_1 + x_2")}. Mũi tên đỏ là một tổ hợp có các trọng số thay đổi; nó không bao giờ rời khỏi mặt phẳng. Vectơ ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} nằm trên đó. Vectơ ${tex.inline(cv(M.BOUT))} thì không, vì ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}, và phép khử hàng cũng cho biết như vậy:</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>Hàng cuối nói ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}: vô nghiệm. Với một ma trận <i>m</i> × <i>n</i>, các mệnh đề sau hoặc đều đúng hoặc đều sai: ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} có nghiệm với mọi <b>b</b>; các cột sinh ra ${tex.inline(String.raw`\mathbb{R}^m`)}; <i>A</i> có một phần tử trụ ở mọi hàng. Hai cột không bao giờ sinh ra được ${tex.inline(String.raw`\mathbb{R}^3`)}: chúng cho nhiều nhất hai phần tử trụ cho ba hàng.</p>
    `,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "Hai vectơ sinh ra một mặt phẳng trong R³",
  },
  {
    kicker: '1.5', title: "Tập nghiệm của các hệ tuyến tính", sub: "một nghiệm riêng cộng với các nghiệm thuần nhất",
    body: `
      <p class="lede">Một hệ ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} là <b>thuần nhất</b>. Nó luôn có <b>nghiệm tầm thường</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}, và có thêm nghiệm khác đúng khi nó có một biến tự do.</p>
      <p>Lấy một phương trình duy nhất ${tex.inline("x_1 + 2x_2 = 0")}. Cho ${tex.inline("x_2 = t")} tự do; khi đó ${tex.inline("x_1 = -2t")}, và mọi nghiệm là</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>Đây là <b>dạng vectơ tham số</b>: một đường thẳng qua gốc tọa độ, màu xanh lam trong hình. Bây giờ đổi vế phải thành ${M.EQ[2]}: ${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}. Một nghiệm là ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}, vì ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}. Tất cả các nghiệm là</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>đường thẳng đỏ: đường xanh lam được dịch đi một đoạn <b>p</b>. Hình di chuyển <i>t</i>: mũi tên xanh lam ${tex.inline(String.raw`t\mathbf{v}`)} là một nghiệm thuần nhất, và cùng mũi tên đó đặt từ đầu mút của <b>p</b> kết thúc trên đường thẳng đỏ.</p>
      <p>Điều này đúng với mọi hệ tương thích: <b>các nghiệm của</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>là một nghiệm riêng cộng với mọi nghiệm của</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}. Lý do chỉ gói trong một dòng: nếu ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} và ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}, thì ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}.</p>
    `,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv, bên cạnh x = tv",
  },
  {
    kicker: '1.6', title: "Tính độc lập tuyến tính", sub: "khi không vectơ nào thừa",
    body: `
      <p class="lede">Các vectơ ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} là <b>độc lập tuyến tính</b> nếu các trọng số duy nhất làm cho ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} đều bằng không. Nếu có những trọng số, không phải tất cả bằng không, làm cho tổng bằng không, thì các vectơ là <b>phụ thuộc tuyến tính</b>, và phương trình đó là một <b>hệ thức phụ thuộc</b>.</p>
      <p>Lấy ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}. Vì ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)},</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>Trong hình, ba vectơ đã nhân trọng số, nối đầu với đuôi, khép lại thành một vòng và kết thúc ở chỗ chúng bắt đầu. Đó là dáng vẻ của sự phụ thuộc: một trong các vectơ là tổ hợp của các vectơ còn lại và không thêm gì vào không gian sinh của chúng. Ở đây ${tex.inline(String.raw`\mathbf{v}_1`)} và ${tex.inline(String.raw`\mathbf{v}_2`)} một mình đã sinh ra toàn bộ ${tex.inline(String.raw`\mathbb{R}^2`)}.</p>
      <p>Kiểm tra điều đó là khử hàng: các cột của <i>A</i> độc lập đúng khi ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} chỉ có nghiệm tầm thường, tức là đúng khi mọi cột đều có phần tử trụ. Một vài lối tắt:</p>
      <ul>
        <li>Hai vectơ phụ thuộc đúng khi một vectơ là bội của vectơ kia.</li>
        <li>Mọi tập chứa <b>0</b> đều phụ thuộc.</li>
        <li>Số vectơ nhiều hơn số thành phần luôn phụ thuộc: <i>p</i> vectơ trong ${tex.inline(String.raw`\mathbb{R}^n`)} với ${tex.inline("p > n")} không thể đều có phần tử trụ, vì chỉ có <i>n</i> hàng. Ba vectơ trong ${tex.inline(String.raw`\mathbb{R}^2`)}, như các vectơ này, phụ thuộc trước khi tính bất cứ phép tính nào.</li>
      </ul>
    `,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "Một hệ thức phụ thuộc, khép thành một vòng",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6: mọi điểm có tổng các tọa độ bằng 6. Pháp tuyến của nó, ⟨1, 1, 1⟩, là hàng các hệ số.", facts: () => [['normal', '⟨1, 1, 1⟩'], ["vế phải", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5. Đổi vế phải làm mặt phẳng trượt dọc theo pháp tuyến ⟨1, −1, 2⟩ của nó mà không quay.", facts: s => [['normal', '⟨1, −1, 2⟩'], ["vế phải hiện tại", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1, mặt phẳng thứ ba. Hai mặt phẳng bất kỳ gặp nhau theo một đường thẳng; mặt phẳng thứ ba cắt đường thẳng đó tại một điểm.", facts: s => [['normal', '⟨2, 1, −1⟩'], ["vế phải hiện tại", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "Điểm duy nhất nằm trên cả ba mặt phẳng. Vì pháp tuyến của không mặt phẳng nào là tổ hợp của hai pháp tuyến kia, luôn có đúng một điểm như vậy, dù các mặt phẳng trượt đến đâu.", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["đứng yên", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3: mọi điểm có tổng các tọa độ bằng 3.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1, hệ số góc 1. Hệ số góc khác nhau: các đường thẳng cắt nhau đúng một lần.", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "Điểm duy nhất nằm trên cả hai đường thẳng: 2 + 1 = 3 và 2 − 1 = 1.", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "Một điểm chuyển động dọc theo x + y = 3. Nó chỉ là nghiệm của hệ tại (2, 1).", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1: cùng hệ số góc, khác tung độ gốc. Các đường thẳng song song không bao giờ gặp nhau.", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "Mọi điểm trên đường thẳng thứ nhất có x + y = 3, không bao giờ bằng 1: hệ không tương thích.", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 là x + y = 3 nhân với 2: cùng các điểm, cùng một đường thẳng.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "Mọi điểm trên đường thẳng đều là nghiệm của cả hai phương trình: vô số nghiệm, mỗi x một nghiệm.", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "Hàng 1. Bước cuối trừ 2 × hàng 2 khỏi nó, còn lại x = 1: một đường thẳng đứng.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "Hàng 2. Trừ 3 × hàng 1 làm mất x, còn lại −7y = −14: một đường nằm ngang, y = 2.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "Nghiệm. Mỗi phép biến đổi hàng thay một hàng bằng một tổ hợp của các hàng, và mọi tổ hợp các phương trình mà (1, 2) thỏa thì (1, 2) cũng thỏa.", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "Các cột của ma trận hệ số, a₁ = ⟨1, 3⟩ và a₂ = ⟨2, −1⟩: các hệ số của x và các hệ số của y.", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "x₁ bản sao của a₁. Tăng x₁ làm trượt dọc theo đường thẳng qua a₁.", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₂ bản sao của a₂, bắt đầu từ chỗ x₁a₁ kết thúc. Cả hai cùng đến b khi x₁ = 1 và x₂ = 2.", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "Vế phải dưới dạng một vectơ, b = ⟨5, 1⟩.", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "Mọi tổ hợp của a₁ và a₂. Mỗi điểm có x₃ = x₁ + x₂, vì cả hai cột đều như vậy. Nó đi qua gốc tọa độ (cả hai trọng số bằng 0).", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "Hai cột. Không cột nào là bội của cột kia, nên cùng nhau chúng sinh ra một mặt phẳng, không chỉ một đường thẳng.", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "Một tổ hợp s·a₁ + t·a₂ với s và t thay đổi. Dù các trọng số đổi thế nào, đầu mút vẫn ở trên mặt phẳng.", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂. Nó nằm trong không gian sinh, nên Ax = b có nghiệm x = ⟨1, 1⟩.", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ nằm ngoài mặt phẳng: ngay phía trên nó mặt phẳng ở độ cao 2, nơi ⟨1, 1, 2⟩ nằm, còn nó ở độ cao 0. Không trọng số nào đạt tới nó.", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "Các nghiệm của x₁ + 2x₂ = 0: đường thẳng qua gốc tọa độ theo phương v = ⟨−2, 1⟩.", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "Các nghiệm của x₁ + 2x₂ = 4: cùng phương, qua p. Song song với đường thẳng thuần nhất, không bao giờ qua gốc tọa độ.", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "Một nghiệm riêng, p = ⟨2, 1⟩. Nghiệm nào khác cũng được: ⟨4, 0⟩ cho cùng một đường thẳng.", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v, một nghiệm của phương trình thuần nhất, vẽ từ gốc tọa độ và lại từ p.", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "Ba vectơ trong R². Mỗi vectơ chỉ có hai thành phần, nên nhiều nhất hai phần tử trụ: chúng phải phụ thuộc.", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "Đoạn đầu tiên, trọng số 1 trên v₁.", facts: () => [['weight', '1']] },
  iL2: { text: "Đoạn thứ hai, trọng số 1 trên v₂, từ đầu mút của v₁. Cùng nhau chúng đến ⟨3, 3⟩ = v₃.", facts: () => [['weight', '1'], ["cho đến lúc này", vec(M.V3)]] },
  iL3: { text: "Trọng số −1 trên v₃ đưa đường đi về lại điểm xuất phát: v₁ + v₂ − v₃ = 0, một hệ thức phụ thuộc.", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
