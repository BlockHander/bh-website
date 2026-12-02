// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ma trận và phép biến đổi", sub: "mỗi ma trận là một hàm của không gian",
    body: `
      <p class="lede">Chương 1 dùng ma trận để lưu một hệ phương trình. Chương này đọc nó theo chiều ngược lại: một ma trận là một cỗ máy nhận vào một vectơ và cho ra một vectơ khác, ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}. Khi cho vào tất cả các vectơ của mặt phẳng cùng lúc, nó di chuyển cả mặt phẳng.</p>
      <p>Hình đưa tờ giấy kẻ ô qua ba ma trận lần lượt: một phép trượt, một phép kéo giãn, rồi một phép quay. Dù tờ giấy bị đẩy thế nào, các đường của nó vẫn thẳng, các đường song song vẫn song song và các đường cách đều vẫn cách đều, còn gốc tọa độ không bao giờ di chuyển. Đó là những dấu hiệu của một <b>phép biến đổi tuyến tính</b>.</p>
      <p>Các mũi tên đỏ và xanh lam là nơi hai vectơ đơn vị ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} và ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} đổ xuống. Chúng là các cột của ma trận, và chúng quyết định mọi thứ còn lại: mỗi điểm của lưới là một số bước theo vectơ này cộng một số bước theo vectơ kia.</p>
      <p>Mọi thứ máy tính vẽ trong 2D hay 3D, từ một phông chữ đến một khung hình phim, đều được đặt như vậy, bằng cách nhân tọa độ với các ma trận.</p>
    `,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "Mặt phẳng bị trượt, kéo giãn và quay",
  },
  {
    kicker: '2.1', title: "Phép biến đổi tuyến tính", sub: "tổng và các bội đều được bảo toàn",
    body: `
      <p class="lede">Một <b>phép biến đổi</b> <i>T</i> từ ${tex.inline(String.raw`\mathbb{R}^n`)} đến ${tex.inline(String.raw`\mathbb{R}^m`)} gán cho mỗi vectơ <b>x</b> trong ${tex.inline(String.raw`\mathbb{R}^n`)} một <b>ảnh</b> ${tex.inline(String.raw`T(\mathbf{x})`)} trong ${tex.inline(String.raw`\mathbb{R}^m`)}. Nó là <b>tuyến tính</b> khi, với mọi vectơ và vô hướng,</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>Mọi phép biến đổi ma trận ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} đều tuyến tính, vì ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} và ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}. Một ánh xạ tuyến tính luôn đưa <b>0</b> về <b>0</b>, nên ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}, một phép tịnh tiến, không tuyến tính.</p>
      <p>Hình áp dụng ${tex.inline(String.raw`A = ${mt(M.AL)}`)} cho ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} và tổng của chúng ${tex.inline(cv(M.LW))}:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>Hình bình hành dựng trên <b>u</b> và <b>v</b> được đưa thành hình bình hành dựng trên <i>A</i><b>u</b> và <i>A</i><b>v</b>, đường chéo của nó thành đường chéo. Đó là tất cả những gì tính tuyến tính nói, được vẽ ra: <b>các ánh xạ tuyến tính đưa hình bình hành thành hình bình hành</b>. Kết hợp hai quy tắc, ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}: một ánh xạ tuyến tính tôn trọng mọi tổ hợp tuyến tính. Các kỹ sư gọi đây là <b>nguyên lý chồng chất</b>.</p>
    `,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "Ma trận của một phép biến đổi tuyến tính", sub: "các cột của nó là ảnh của e₁ và e₂",
    body: `
      <p class="lede">Mỗi vectơ là một tổ hợp của các vectơ đơn vị, ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}, nên theo tính tuyến tính ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}. Biết các vectơ đơn vị đi đến đâu là biết mọi thứ đi đến đâu.</p>
      <p>Vì vậy mỗi phép biến đổi tuyến tính từ ${tex.inline(String.raw`\mathbb{R}^n`)} đến ${tex.inline(String.raw`\mathbb{R}^m`)} là một phép biến đổi ma trận, với <b>ma trận chuẩn tắc</b> của nó</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>Để tìm một ma trận, hãy hỏi mỗi vectơ đơn vị đổ xuống đâu rồi viết các câu trả lời thành các cột. Bốn ma trận trong hình:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>Các cột của phép quay là ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} và ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}, nên các phần tử chính xác của nó là ${tex.inline(String.raw`\tfrac12`)} và ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}.</p>
      <p>Một phép biến đổi là <b>đơn ánh</b> nếu không có hai vectơ nào có chung ảnh, và với một ma trận điều đó nghĩa là các cột của nó độc lập tuyến tính. Nó là <b>toàn ánh</b> nếu mọi vectơ của ${tex.inline(String.raw`\mathbb{R}^m`)} đều là một ảnh, nghĩa là các cột của nó sinh ra ${tex.inline(String.raw`\mathbb{R}^m`)}. Phép chiếu không phải là cái nào: nó ép phẳng mặt phẳng xuống trục <i>x</i>, đưa ⟨1, 0⟩ và ⟨1, 1⟩ về cùng một chỗ và không có gì nằm ngoài trục.</p>
    `,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "Bốn ma trận chuẩn tắc, theo các cột của chúng",
  },
  {
    kicker: '2.3', title: "Các phép toán trên ma trận", sub: "nhân là làm phép này rồi phép kia",
    body: `
      <p class="lede">Các ma trận cùng cấp cộng với nhau theo từng phần tử và nhân với vô hướng theo từng phần tử. Phép toán thú vị là phép nhân. Áp dụng <i>B</i>, rồi <i>A</i>, đưa <b>x</b> đến ${tex.inline(String.raw`A(B\mathbf{x})`)}; ma trận duy nhất làm được cả hai là <b>tích</b> <i>AB</i>, có các cột là <i>A</i> nhân với các cột của <i>B</i>:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>Theo từng phần tử, đây là <b>quy tắc hàng–cột</b>: phần tử (<i>i</i>, <i>j</i>) của <i>AB</i> là tích vô hướng của hàng <i>i</i> của <i>A</i> với cột <i>j</i> của <i>B</i>. <i>AB</i> tồn tại khi <i>A</i> có số cột bằng số hàng của <i>B</i>: một ma trận <i>m</i> × <i>n</i> nhân với một ma trận <i>n</i> × <i>p</i> cho ma trận <i>m</i> × <i>p</i>.</p>
      <p>Thứ tự rất quan trọng. Cho <i>A</i> quay mặt phẳng 90° và <i>B</i> làm nó trượt:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>Trượt rồi quay (<i>AB</i>, bên trái) và quay rồi trượt (<i>BA</i>, bên phải) để lá cờ ở những chỗ khác nhau. Nói chung ${tex.inline(String.raw`AB \ne BA`)}, và ${tex.inline(String.raw`AB = AC`)} không có nghĩa là ${tex.inline(String.raw`B = C`)}. Những điều vẫn đúng: ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}, và ma trận đơn vị <i>I</i> không làm đổi gì.</p>
      <p><b>Ma trận chuyển vị</b> ${tex.inline(String.raw`A^T`)} đổi chỗ hàng và cột, và đảo ngược các tích: ${tex.inline(String.raw`(AB)^T = B^TA^T`)}. Lũy thừa là các tích lặp lại: ${tex.inline(String.raw`A^k = A \cdots A`)}.</p>
    `,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB và BA: cùng hai phép biến đổi, theo hai thứ tự",
  },
  {
    kicker: '2.4', title: "Ma trận nghịch đảo", sub: "hoàn tác một phép biến đổi",
    body: `
      <p class="lede">Một ma trận vuông <i>A</i> là <b>khả nghịch</b> khi có một ma trận ${tex.inline('A^{-1}')} hoàn tác nó: ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}. Khi đó ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} có đúng một nghiệm với mỗi <b>b</b>, ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}.</p>
      <p>Với một ma trận 2 × 2 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} có ${tex.inline(String.raw`ad - bc \ne 0`)}, hãy đổi chỗ các phần tử trên đường chéo, đổi dấu các phần tử còn lại và chia cho ${tex.inline("ad - bc")}. Ma trận trong hình có ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>Trong hình, <i>A</i> đưa lá cờ, và điểm <b>x</b> = ${vec(M.IX)} đến <b>b</b> = ${vec(M.IB)}; rồi ${tex.inline('A^{-1}')} đưa cả hai về lại chỗ cũ.</p>
      <p>Với các ma trận lớn hơn, hãy khử hàng <i>A</i> bên cạnh <i>I</i>: nếu <i>A</i> rút gọn thành <i>I</i>, thì cùng các bước đó biến <i>I</i> thành ${tex.inline('A^{-1}')}, còn nếu không thì <i>A</i> không có nghịch đảo.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>Các nghịch đảo đảo ngược các tích, như cởi tất rồi cởi giày: ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}. Cũng có ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} và ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}.</p>
    `,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A, rồi A⁻¹ đưa nó về lại",
  },
  {
    kicker: '2.5', title: "Định lý ma trận khả nghịch", sub: "nhiều câu hỏi, một câu trả lời",
    body: `
      <p class="lede">Với một ma trận vuông <i>A</i> cấp <i>n</i> × <i>n</i>, các mệnh đề sau hoặc <b>đều đúng hoặc đều sai</b>:</p>
      <ul>
        <li><i>A</i> khả nghịch.</li>
        <li><i>A</i> khử hàng được về <i>I</i>; nó có <i>n</i> phần tử trụ.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} chỉ có nghiệm tầm thường; các cột độc lập tuyến tính; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} là đơn ánh.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} có nghiệm với mọi <b>b</b>; các cột sinh ra ${tex.inline(String.raw`\mathbb{R}^n`)}; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} là toàn ánh.</li>
        <li>${tex.inline('A^T')} khả nghịch; ${tex.inline(String.raw`\det A \ne 0`)} (Chương 3).</li>
      </ul>
      <p>Vậy với ma trận vuông, đơn ánh và toàn ánh đi cùng nhau. Hình cho thấy trường hợp không thỏa mãn trông thế nào. ${tex.inline(String.raw`S = ${mt(M.SG)}`)} có các cột nằm trên một đường thẳng, vì ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}. Nó ép cả mặt phẳng xuống đường thẳng đó (xanh lam): mọi đầu ra đều là một bội của ⟨2, 1⟩, nên ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} vô nghiệm với mọi <b>b</b> nằm ngoài đường thẳng đó.</p>
      <p>Và nó không phải đơn ánh: mọi bội của ${vec(M.SG_NULL)} (đỏ) đều rơi vào <b>0</b>, vì ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}. Cả những đường thẳng gồm các điểm bị ép về từng điểm. Không gì có thể làm mặt phẳng phồng lại: <i>S</i> không có nghịch đảo.</p>
    `,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "Một ma trận suy biến ép phẳng mặt phẳng",
  },
  {
    kicker: '2.6', title: "Phân rã LU", sub: "phép khử, được lưu lại để dùng lại",
    body: `
      <p class="lede">Phép khử hàng không đổi chỗ viết <i>A</i> thành <i>LU</i>: <i>U</i> là dạng bậc thang, tam giác trên, còn <i>L</i> là ma trận tam giác dưới với các số 1 trên đường chéo, chứa các hệ số nhân mà phép khử đã dùng.</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>Ở đây phép khử trừ ${M.LL[1][0]} × hàng 1 khỏi hàng 2, và ${M.LL[1][0]} đó nằm trong <i>L</i>. Xét như các phép biến đổi, <i>A</i> = <i>LU</i> nghĩa là <i>U</i> tác động trước (một phép kéo giãn và một phép trượt dọc theo trục <i>x</i>), rồi đến <i>L</i> (một phép trượt dọc theo trục <i>y</i>), như hình cho thấy.</p>
      <p>Để giải ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} với ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)}, hãy giải hai hệ tam giác, mỗi hệ bằng phép thế:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>Kiểm tra: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}. Vì sao phải làm vậy? Phân rã một ma trận <i>n</i> × <i>n</i> tốn khoảng ${tex.inline(String.raw`\tfrac23 n^3`)} phép tính số học, chỉ một lần; mỗi <b>b</b> mới sau đó chỉ tốn khoảng ${tex.inline('2n^2')}. Phần mềm kỹ thuật giải cùng một hệ với hàng nghìn vế phải (tải trọng lên một cây cầu, đầu vào của một mạch điện) phân rã một lần rồi dùng lại <i>L</i> và <i>U</i>.</p>
    `,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "U trước, rồi L: cùng nhau là A",
  },
  {
    kicker: '2.7', title: "Ma trận trong đồ họa máy tính", sub: "thêm một tọa độ, và các phép dịch chuyển trở thành các tích",
    body: `
      <p class="lede">Một ma trận 2 × 2 có thể quay, phản chiếu, làm trượt và kéo giãn, nhưng không bao giờ tịnh tiến: nó luôn giữ nguyên gốc tọa độ. Đồ họa cũng cần tịnh tiến, nên nó thêm cho mỗi điểm một tọa độ thứ ba, bằng 1. Trong các <b>tọa độ thuần nhất</b> này, (<i>x</i>, <i>y</i>) là ${tex.inline(String.raw`(x, y, 1)`)}, và một phép tịnh tiến theo (<i>h</i>, <i>k</i>) là một ma trận:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>Bây giờ mỗi phép dịch chuyển là một ma trận 3 × 3, và một chuỗi phép dịch chuyển là một tích duy nhất. Để quay lá cờ ${M.HDEG}° quanh điểm (${M.HC.join(', ')}) thay vì quanh gốc tọa độ: tịnh tiến (${M.HC.join(', ')}) về gốc tọa độ, quay, rồi tịnh tiến ngược lại. Đọc từ phải sang trái,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>Kiểm tra một góc: góc của lá cờ tại (3, 1) đi đến ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}, một phép quay một phần tư vòng quanh (2, 1).</p>
      <p>Đồ họa 3D dùng các ma trận 4 × 4 theo cách tương tự, với tọa độ thứ tư; chip đồ họa nhân hàng triệu điểm với chúng ở mỗi khung hình. Các hình trong cuốn sách này được vẽ theo cách đó.</p>
    `,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "Một phép quay quanh một điểm, dưới dạng một tích 3 × 3",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "Tờ giấy kẻ ô, được ma trận ở thời điểm hiện tại biến đổi. Các đường vẫn thẳng, song song và cách đều; gốc tọa độ đứng yên.", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "Ảnh của e₁ (đỏ) và e₂ (xanh lam): cột thứ nhất và cột thứ hai của ma trận.", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["cột 1", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["cột 2", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "Lưới được biến đổi bởi A = [[2, −1], [1, 1]], tăng dần từ I rồi trở lại.", facts: s => [["ma trận hiện tại", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "u = ⟨1, 1⟩, v = ⟨1, −1⟩ và u + v = ⟨2, 0⟩ trước khi A tác động.", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "Ảnh của u: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩.", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "Ảnh của v: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩.", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "Ảnh của u + v. Nó là đường chéo của hình bình hành dựng trên Au và Av: A(u + v) = Au + Av.", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "T(e₁) màu đỏ và T(e₂) màu xanh lam: đọc chúng ra làm các cột.", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB: trượt trước (B), rồi quay (A). Đọc một tích từ phải sang trái.", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "Các cột của tích cho đến lúc này.", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["ma trận hiện tại", mstr(A)]]; } },
  pBA: { text: "BA: quay trước (A), rồi trượt (B). Một ma trận khác, nên ở một chỗ khác.", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "Các cột của tích cho đến lúc này.", facts: s => [["ma trận hiện tại", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "Tờ giấy qua A = [[2, 1], [1, 1]], rồi qua A⁻¹ = [[1, −1], [−1, 2]], đưa nó trở lại.", facts: s => [["ma trận hiện tại", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "Các cột của ma trận ở thời điểm hiện tại.", facts: s => [["ma trận hiện tại", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ là vectơ duy nhất thỏa Ax = b = ⟨3, 2⟩; A⁻¹ tìm ra nó từ b.", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "Một mạng điểm 5 × 5, được S = [[1, 2], [½, 1]] biến đổi. Mọi điểm đều rơi xuống đường thẳng qua ⟨2, 1⟩.", facts: s => [["ma trận hiện tại", cur('imt', s, M.imtAt)], ["det hiện tại", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "Các bội của ⟨−2, 1⟩. S đưa mọi bội đó về 0: ⟨−2 + 2, −1 + 1⟩.", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "Đường thẳng các bội của ⟨2, 1⟩, nơi mọi đầu ra của S rơi xuống. Các vectơ nằm ngoài nó không bao giờ đạt tới.", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "Tờ giấy qua U, rồi qua L. Tích của chúng là A = [[2, 1], [4, 5]].", facts: s => [["ma trận hiện tại", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "Các cột của ma trận ở thời điểm hiện tại; lúc cuối, các cột ⟨2, 4⟩ và ⟨1, 5⟩ của A.", facts: s => [["ma trận hiện tại", cur('lu', s, M.luAt)]] },
  hFlag: { text: "Lá cờ, được quay quanh (2, 1) bởi một ma trận 3 × 3 duy nhất T(2, 1) R T(−2, −1).", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "Điểm mà phép quay xoay quanh. Nó đứng yên tại chỗ: tịnh tiến về 0, quay (0 vẫn là 0), rồi tịnh tiến ngược lại.", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "Gốc tọa độ. Một ma trận 2 × 2 chỉ quay được quanh nó; tọa độ thuần nhất quay được quanh điểm bất kỳ.", facts: () => [["(0, 0) đi đến", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
