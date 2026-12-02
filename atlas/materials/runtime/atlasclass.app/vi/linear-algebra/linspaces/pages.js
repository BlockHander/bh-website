// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Không gian vectơ", sub: "không gian sinh, cơ sở và số chiều",
    body: `
      <p class="lede">Lấy hai vectơ trong không gian, ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} và ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}, và lập mọi tổ hợp ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}. Các tổ hợp lấp đầy một mặt phẳng qua gốc tọa độ, ${tex.inline("x_1 - 2x_2 + x_3 = 0")}. Trong hình, các trọng số thay đổi, và mũi tên đỏ không bao giờ rời khỏi mặt phẳng.</p>
      <p>Mặt phẳng đó tự nó là một <b>không gian vectơ</b>: cộng hai vectơ của nó, hoặc nhân một vectơ với một số, bạn vẫn ở trong mặt phẳng. Nó là một <b>không gian con</b> của ${tex.inline('\\mathbb{R}^3')}, với <b>a</b> và <b>b</b> là một <b>cơ sở</b>, hai vectơ sinh ra nó mà không thừa vectơ nào. Vậy <b>số chiều</b> của nó là 2.</p>
      <p>Chương này làm cho những từ đó trở nên chính xác, và tìm hai không gian con mà mọi ma trận đều mang: các vectơ nó đưa về không, và các vectơ nó có thể đạt tới. Số chiều của chúng luôn cộng lại bằng số cột.</p>
    `,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "Mọi s·a + t·b đều nằm trong một mặt phẳng",
  },
  {
    kicker: '4.1', title: "Không gian vectơ và không gian con", sub: "đóng với phép cộng và phép nhân với số",
    body: `
      <p class="lede">Một <b>không gian vectơ</b> là một tập <i>V</i> gồm các đối tượng mà bạn có thể cộng và nhân với một số, tuân theo mười quy tắc (tiên đề): tổng và các bội vẫn ở trong <i>V</i>; phép cộng giao hoán và kết hợp; có một vectơ không và mỗi <b>u</b> đều có một vectơ đối; và phép nhân với số có tính phân phối và hoạt động như với các số. ${tex.inline('\\mathbb{R}^n')} là mô hình mẫu, nhưng các đối tượng có thể là bất cứ thứ gì tuân theo các quy tắc: đa thức bậc không quá <i>n</i> (${tex.inline('\\mathbb{P}_n')}), ma trận <i>m</i> × <i>n</i>, các hàm liên tục trên một khoảng.</p>
      <p>Một <b>không gian con</b> của <i>V</i> là một tập con <i>H</i> có ba tính chất:</p>
      <ul>
        <li>vectơ không của <i>V</i> thuộc <i>H</i>;</li>
        <li><i>H</i> đóng với phép cộng: <b>u</b>, <b>v</b> thuộc <i>H</i> thì <b>u</b> + <b>v</b> thuộc <i>H</i>;</li>
        <li><i>H</i> đóng với phép nhân với số: <b>u</b> thuộc <i>H</i> thì <i>c</i><b>u</b> thuộc <i>H</i> với mọi vô hướng <i>c</i>.</li>
      </ul>
      <p>Hình kiểm tra hai đường thẳng trong ${tex.inline('\\mathbb{R}^2')}. Trên ${tex.inline("y = x/2")}, đi qua gốc tọa độ, tổng của hai điểm rơi lại trên đường thẳng. Trên ${tex.inline("y = x/2 + 1")} thì không bao giờ: tổng rơi trên ${tex.inline("y = x/2 + 2")}. Đường thẳng đó cũng không qua gốc tọa độ, chỉ riêng điều này đã loại nó.</p>
      <p>Ví dụ chủ chốt: với mọi ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")} trong <i>V</i>, <b>không gian sinh</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} là một không gian con, vì tổng hay bội của các tổ hợp tuyến tính lại là một tổ hợp tuyến tính. Các không gian con duy nhất của ${tex.inline('\\mathbb{R}^2')} là riêng gốc tọa độ, các đường thẳng qua gốc tọa độ, và chính ${tex.inline('\\mathbb{R}^2')}.</p>
    `,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "Các tổng vẫn ở trên một đường thẳng qua 0, và rời khỏi đường thẳng không qua nó",
  },
  {
    kicker: '4.2', title: "Không gian nghiệm và không gian cột", sub: "những gì ma trận triệt tiêu, và những gì nó đạt tới",
    body: `
      <p class="lede">Một ma trận <i>A</i> cấp <i>m</i> × <i>n</i> mang hai không gian con. <b>Không gian nghiệm</b> ${tex.inline("\\operatorname{Nul} A")} là tập các nghiệm của ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}, một không gian con của ${tex.inline('\\mathbb{R}^n')}. <b>Không gian cột</b> ${tex.inline("\\operatorname{Col} A")} là không gian sinh bởi các cột, tập mọi <b>b</b> mà ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} có nghiệm, một không gian con của ${tex.inline('\\mathbb{R}^m')}.</p>
      <p>Xét ${tex.inline(String.raw`A = ${mt(A)}`)}, có cột thứ ba là tổng của hai cột đầu. Khử hàng cho</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>nên ${tex.inline("x_1 = -x_3")}, ${tex.inline("x_2 = -x_3")} với ${tex.inline('x_3')} tự do, và ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: đường thẳng đỏ. Các phần tử trụ nằm ở cột 1 và 2, nên các cột đó của <i>A</i> sinh ra ${tex.inline("\\operatorname{Col} A")}: mặt phẳng xanh lam ${tex.inline("x_3 = x_1 + x_2")}.</p>
      <p>Trong hình, một điểm <b>x</b> đi khắp không gian, và <i>A</i><b>x</b> (vẽ ở nửa tỉ lệ) đi theo nó, không bao giờ rời khỏi mặt phẳng. Một vectơ <b>b</b> nằm ngoài mặt phẳng, như ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}, làm cho ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} vô nghiệm.</p>
      <p>Cùng những từ đó dùng được cho mọi <b>phép biến đổi tuyến tính</b> <i>T</i>: <b>hạt nhân</b> của nó là mọi thứ bị đưa về <b>0</b>, và <b>miền giá trị</b> của nó là mọi thứ nó đạt tới. Với ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")}, đó là Nul <i>A</i> và Col <i>A</i>. Vì <i>A</i> này bằng chuyển vị của nó, đường thẳng đỏ tình cờ vuông góc với mặt phẳng; chương 6 giải thích lý do.</p>
    `,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A là một đường thẳng, Col A là một mặt phẳng",
  },
  {
    kicker: '4.3', title: "Cơ sở", sub: "đủ vectơ để sinh, không thừa vectơ nào",
    body: `
      <p class="lede">Một <b>cơ sở</b> của một không gian con <i>H</i> là một tập vectơ độc lập tuyến tính và sinh ra <i>H</i>. Quá ít vectơ thì không thể sinh; quá nhiều vectơ thì không thể độc lập. Cơ sở là điểm cân bằng.</p>
      <p><b>Cơ sở chuẩn tắc</b> của ${tex.inline('\\mathbb{R}^n')} là các cột ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")} của ma trận đơn vị. Nhưng mọi <i>n</i> vectơ độc lập trong ${tex.inline('\\mathbb{R}^n')} cũng tạo thành một cơ sở (lại là định lý ma trận khả nghịch). Hình biến lưới ô vuông của ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} thành lưới nghiêng của ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} và ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)}. Chúng độc lập, vì ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}, nên lưới của chúng vẫn phủ kín cả mặt phẳng.</p>
      <p><b>Định lý tập sinh.</b> Nếu một vectơ trong một tập sinh là tổ hợp của các vectơ còn lại, thì bỏ nó đi không làm đổi không gian sinh. Cứ bỏ tiếp thì còn lại một cơ sở. Với ma trận ở 4.2, cột 3 = cột 1 + cột 2, nên</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>Tổng quát, <b>các cột trụ của <i>A</i> tạo thành một cơ sở của Col <i>A</i></b>. Hãy lấy chúng từ chính <i>A</i>, không phải từ dạng bậc thang của nó: các phép biến đổi hàng giữ nguyên các hệ thức phụ thuộc giữa các cột nhưng làm đổi không gian cột.</p>
      <p>Với Nul <i>A</i>, giải ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} dưới dạng tham số cho một vectơ ứng với mỗi biến tự do, và các vectơ đó tự động độc lập: một cơ sở.</p>
    `,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "Lưới của một cơ sở vẫn phủ kín mặt phẳng",
  },
  {
    kicker: '4.4', title: "Hệ tọa độ", sub: "cùng một vectơ, nói bằng lời khác",
    body: `
      <p class="lede">Nếu ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} là một cơ sở của <i>V</i>, mọi <b>x</b> trong <i>V</i> đều là ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} với đúng một danh sách trọng số (hai danh sách khác nhau sẽ cho một hệ thức phụ thuộc giữa các <b>b</b>). Các trọng số đó là <b>tọa độ của x theo</b> ${tex.inline('\\mathcal{B}')}:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>Hình đi từng bước với cơ sở của 4.3: ${M.XC[0]} bước của ${tex.inline('\\mathbf{b}_1')}, rồi ${M.XC[1]} của ${tex.inline('\\mathbf{b}_2')}, đến</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>nên ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)} trong khi tọa độ chuẩn tắc của cùng điểm đó là ${tex.inline(String.raw`${cv(M.XV)}`)}. Trên lưới b, <b>x</b> nằm ở một giao điểm: sang 3 đường, lên 2 đường.</p>
      <p><b>Ma trận chuyển tọa độ</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} biến tọa độ theo ${tex.inline('\\mathcal{B}')} thành tọa độ chuẩn tắc, ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}. Đi ngược lại cần nghịch đảo của nó:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>Tọa độ làm cho mọi không gian <i>n</i> chiều trông như ${tex.inline('\\mathbb{R}^n')}. Trong ${tex.inline('\\mathbb{P}_2')} với cơ sở ${tex.inline("\\{1, t, t^2\\}")}, đa thức ${tex.inline("3 - t + 4t^2")} có tọa độ ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}, và cộng các đa thức là cộng các vectơ tọa độ của chúng. Ánh xạ ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} là một <b>phép đẳng cấu</b>: đơn ánh, toàn ánh và tuyến tính.</p>
    `,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂: tọa độ ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "Số chiều và hạng", sub: "hạng + số chiều không gian nghiệm = số cột",
    body: `
      <p class="lede">Mọi cơ sở của một không gian vectơ <i>V</i> đều có cùng số vectơ (một tập có nhiều vectơ hơn một cơ sở thì phải phụ thuộc tuyến tính). Số đó là <b>số chiều</b> của <i>V</i>: ${tex.inline("\\dim \\mathbb{R}^n = n")}, ${tex.inline("\\dim \\mathbb{P}_n = n + 1")}, một mặt phẳng qua gốc tọa độ có số chiều 2, và ${tex.inline('\\{\\mathbf{0}\\}')} có số chiều 0.</p>
      <p>Với một ma trận, <b>hạng</b> là ${tex.inline("\\dim \\operatorname{Col} A")}, số cột trụ, và <b>số chiều của không gian nghiệm</b> là ${tex.inline("\\dim \\operatorname{Nul} A")}, số biến tự do. Mỗi cột thuộc loại này hoặc loại kia, nên với ma trận <i>m</i> × <i>n</i>:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>Đây là <b>định lý hạng</b> (còn gọi là định lý hạng–số chiều không gian nghiệm). Với ma trận ở 4.2, ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}. Hình áp dụng <i>A</i> lên một mạng gồm ${M.LATTICE.length} điểm lấp đầy một khối lập phương. Không gian bị ép: cả mạng rơi xuống không gian cột 2 chiều, và các điểm đỏ trên đường không gian nghiệm rơi xuống gốc tọa độ. Mất đi một chiều, và đó chính là không gian nghiệm.</p>
      <p>Hạng cũng đếm số <b>hàng</b> độc lập: ${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}, vì các hàng khác 0 của một dạng bậc thang là một cơ sở của không gian hàng và mỗi phần tử trụ ứng với một hàng. Vậy ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}.</p>
      <p>Hai ứng dụng nhanh. Một ma trận 5 × 7 có hạng nhiều nhất là 5, nên không gian nghiệm của nó có số chiều ít nhất là 2: ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} có nghiệm không tầm thường. Và một ma trận <i>n</i> × <i>n</i> khả nghịch đúng khi hạng của nó là <i>n</i>, hoặc không gian nghiệm của nó là ${tex.inline('\\{\\mathbf{0}\\}')}: thêm hai mệnh đề nữa cho định lý ma trận khả nghịch.</p>
    `,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "Toàn bộ R³ rơi xuống một mặt phẳng: 2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "Mặt phẳng qua gốc tọa độ được sinh bởi a và b: mọi điểm thỏa x₁ − 2x₂ + x₃ = 0. Pháp tuyến của nó là a × b = ⟨2, −4, 2⟩.", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ và b = ⟨0, 1, 2⟩. Không vectơ nào là bội của vectơ kia, nên chúng độc lập: một cơ sở của mặt phẳng.", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "Tổ hợp s·a + t·b với các trọng số thay đổi. Dù s và t là gì, nó vẫn thỏa x₁ − 2x₂ + x₃ = 0.", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2, các bội của ⟨2, 1⟩: một đường thẳng qua gốc tọa độ, nên là một không gian con.", facts: () => [["chứa 0", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1: cùng phương, bị dịch lên. Nó không qua gốc tọa độ, nên không phải là không gian con.", facts: () => [["chứa 0", 'no'], ['closed', 'no']] },
  sSums: { text: "Hai điểm trên mỗi đường thẳng và tổng của chúng. Trên y = x/2 tổng vẫn nằm trên đường thẳng; trên y = x/2 + 1 các độ dịch cộng lại, và tổng rơi trên y = x/2 + 2.", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["tổng trên đường thẳng bị dịch", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A, được sinh bởi các cột trụ ⟨1, 0, 1⟩ và ⟨0, 1, 1⟩: mặt phẳng x₃ = x₁ + x₂. Ax = b có nghiệm đúng khi b nằm trên nó.", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["số chiều (hạng)", `${M.RANK}`]] },
  nNul: { text: "Nul A, các nghiệm của Ax = 0: mọi bội của ⟨−1, −1, 1⟩. Chấm đỏ trượt dọc theo nó, và A đưa mọi điểm của nó về 0.", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["số chiều (của không gian nghiệm)", `${M.NULLITY}`]]; } },
  nX: { text: "Một điểm x đi khắp không gian (mực) và Ax ở nửa tỉ lệ (xanh lam). Ax vẫn ở trên mặt phẳng x₃ = x₁ + x₂.", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["x₃ − x₁ − x₂ của Ax", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "Các đường c₁ = hằng số và c₂ = hằng số của cơ sở ở thời điểm hiện tại. Một cơ sở của R² luôn cho một lưới phủ kín mặt phẳng.", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "Các vectơ cơ sở, được đưa từ e₁, e₂ đến b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩.", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "Lưới của cơ sở {b₁, b₂}. Các giao điểm của nó là những điểm có tọa độ B là số nguyên.", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ và b₂ = ⟨−1, 1⟩, các bước của lộ trình.", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "Lộ trình từ 0 đến x: 3 bước của b₁ (đỏ), rồi 2 bước của b₂ (xanh lam). Số bước là [x]_B.", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "x = ⟨4, 5⟩ theo tọa độ chuẩn tắc; [x]_B = ⟨3, 2⟩. Một điểm, hai cách mô tả.", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A, mặt phẳng x₃ = x₁ + x₂. Số chiều của nó, 2, là hạng của A.", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "27 điểm có tọa độ −1, 0 hoặc 1, được A biến đổi (vẽ ở tỉ lệ ¾). Ở mức đầy đủ, mọi điểm đều nằm trên Col A.", facts: s => { const X = M.rankAt(P('rank', s)); return [["ngoài mặt phẳng", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "Đường không gian nghiệm qua ⟨−1, −1, 1⟩. Các điểm của nó, ±⟨−1, −1, 1⟩ (đỏ), rơi xuống 0: số chiều mà A đánh mất, tức là số chiều của không gian nghiệm.", facts: () => [['nullity', `${M.NULLITY}`], ["hạng + số chiều không gian nghiệm", `${M.RANK + M.NULLITY}`]] },
};
