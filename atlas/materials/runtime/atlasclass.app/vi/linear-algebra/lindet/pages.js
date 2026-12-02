// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Định thức", sub: "một ma trận kéo giãn không gian bao nhiêu",
    body: `
      <p class="lede">Một ma trận vuông có một số cho biết nó kéo giãn không gian bao nhiêu: <b>định thức</b> của nó. Áp dụng ${tex.inline(String.raw`A = ${mt(A)}`)} lên khối lập phương đơn vị thì khối lập phương trở thành một hình hộp nghiêng, một <b>hình hộp</b> (parallelepiped), có các cạnh là các cột của <i>A</i>. Thể tích của nó là ${tex.inline(String.raw`|\det A| = ${M.D3}`)}.</p>
      <p>Mọi miền, không riêng khối lập phương, đều có thể tích được nhân với cùng một hệ số: một quả cầu thể tích 2 trở thành một quả cầu méo thể tích ${2 * M.D3}. Trong mặt phẳng, định thức cấp 2 × 2 nhân diện tích.</p>
      <p>Dấu cho biết ma trận giữ nguyên chiều của không gian (dương) hay biến nó thành ảnh phản chiếu (âm). Còn định thức bằng 0 cho biết ma trận nén không gian phẳng xuống, và đó chính là lúc nó không thể đảo ngược. Phép thử duy nhất đó, ${tex.inline(String.raw`\det A \ne 0`)}, được thêm vào danh sách của định lý ma trận khả nghịch.</p>
    `,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "Khối lập phương đơn vị trở thành một hình hộp thể tích 5",
  },
  {
    kicker: '3.1', title: "Định thức 2 × 2 là một diện tích", sub: "ad − bc, cắt ra từ một hình chữ nhật",
    body: `
      <p class="lede">Với ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, ${tex.inline(String.raw`\det A = ad - bc`)}, và ${tex.inline(String.raw`|\det A|`)} là diện tích của hình bình hành dựng trên các cột ${tex.inline(String.raw`\langle a, c\rangle`)} và ${tex.inline(String.raw`\langle b, d\rangle`)}.</p>
      <p>Hình kiểm tra điều đó cho ${tex.inline(String.raw`A = ${mt(M.AR)}`)}. Hình chữ nhật bao quanh hình bình hành là ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}. Bên ngoài hình bình hành có hai tam giác diện tích ${tex.inline(String.raw`\tfrac12 ac`)}, hai tam giác diện tích ${tex.inline(String.raw`\tfrac12 bd`)} và hai hình chữ nhật nhỏ diện tích <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>Với các số này, ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}. Khai triển vế trái chứng minh công thức cho mọi hình bình hành ở vị trí này.</p>
      <p>Ký hiệu: định thức còn được viết bằng hai gạch thẳng, ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}. Phép biến đổi ma trận ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} nhân mọi diện tích với ${tex.inline(String.raw`|\det A|`)}: nó đưa hình vuông đơn vị thành hình bình hành này, và mọi hình đều được lát bằng các hình vuông nhỏ li ti.</p>
    `,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc: hình chữ nhật, trừ đi các góc của nó",
  },
  {
    kicker: '3.2', title: "Khai triển theo phần bù đại số", sub: "định thức cấp bất kỳ",
    body: `
      <p class="lede">Một định thức <i>n</i> × <i>n</i> được xây dựng từ các định thức (<i>n</i> − 1) × (<i>n</i> − 1). Gạch bỏ hàng <i>i</i> và cột <i>j</i> của <i>A</i> để được <b>định thức con</b> ${tex.inline('A_{ij}')}; <b>phần bù đại số</b> là ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}, với dấu xếp theo bàn cờ. Khi đó, theo hàng đầu tiên,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>Với ma trận ở phần mở đầu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>Khai triển theo hàng nào hay cột nào cũng cho cùng một số, nên hãy chọn hàng hoặc cột có nhiều số 0 nhất. Với ma trận <b>tam giác</b>, khai triển xuống cột đầu tiên hết lần này đến lần khác chỉ còn lại tích các phần tử trên đường chéo: ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}.</p>
      <p>Khai triển theo phần bù đại số là một định nghĩa, không phải một phương pháp: một định thức 25 × 25 có ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} số hạng. Phép khử hàng (trang sau) chỉ cần khoảng ${tex.inline(String.raw`\tfrac23 n^3`)} phép tính, xấp xỉ mười nghìn với <i>n</i> = 25.</p>
      <p>Trong hình, cạnh thứ ba của hình hộp trượt song song với cạnh thứ nhất. Hình hộp nghiêng đi, nhưng thể tích của nó vẫn là ${M.D3}: cộng một bội của một cột vào cột khác không bao giờ làm đổi định thức.</p>
    `,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "Hình hộp nghiêng; thể tích của nó vẫn là 5",
  },
  {
    kicker: '3.3', title: "Các tính chất của định thức", sub: "các phép biến đổi hàng tác động thế nào",
    body: `
      <p class="lede">Mỗi phép biến đổi hàng làm đổi định thức theo một cách cố định:</p>
      <ul>
        <li><b>Phép thay</b> (cộng một bội của hàng này vào hàng khác): không đổi.</li>
        <li><b>Phép đổi chỗ</b> (đổi chỗ hai hàng): dấu đổi ngược.</li>
        <li><b>Phép nhân</b> một hàng với <i>k</i>: định thức được nhân với <i>k</i>.</li>
      </ul>
      <p>Vì ${tex.inline(String.raw`\det A^T = \det A`)}, điều tương tự đúng cho các phép biến đổi cột, như hình cho thấy. Xuất phát từ ${tex.inline(String.raw`${mt(M.PR)}`)}, hình thay cột thứ hai bằng chính nó trừ đi ⅓ cột thứ nhất. Hình bình hành bị trượt cho đứng thẳng, và diện tích của nó vẫn là ${M.det2(M.PR)}. Sau đó hình nhân đôi cột thứ hai, và diện tích tăng gấp đôi thành ${g(M.det2(M.PR_SCALED))}.</p>
      <p>Từ đó có cách tính thực hành: khử hàng về dạng bậc thang <i>U</i>, chỉ dùng phép thay và phép đổi chỗ, rồi ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}, trong đó <i>r</i> là số lần đổi chỗ.</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>Và nó giải thích sự thật then chốt: phép khử hàng không bao giờ biến một định thức khác 0 thành 0 hay ngược lại, nên <b>A khả nghịch đúng khi det A ≠ 0</b>. Một ma trận có hai hàng bằng nhau, một hàng bằng 0, hoặc các cột phụ thuộc tuyến tính thì có định thức 0. Cũng lưu ý ${tex.inline(String.raw`\det(kA) = k^n \det A`)} với ma trận <i>n</i> × <i>n</i>: mọi hàng đều bị nhân.</p>
    `,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "Phép thay giữ nguyên diện tích; phép nhân làm diện tích gấp đôi",
  },
  {
    kicker: '3.4', title: "Định thức của một tích", sub: "các hệ số kéo giãn nhân với nhau",
    body: `
      <p class="lede">Với các ma trận vuông cùng cấp,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>Hiểu theo phép kéo giãn, điều này không có gì lạ. <i>AB</i> áp dụng <i>B</i> trước, rồi đến <i>A</i>. <i>B</i> nhân mọi diện tích với ${tex.inline(String.raw`|\det B|`)}, sau đó <i>A</i> nhân với ${tex.inline(String.raw`|\det A|`)}. Trong hình,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>Hình vuông đơn vị trở thành một hình bình hành diện tích ${M.det2(M.PB)}, rồi một hình bình hành diện tích ${M.det2(M.PAB)}.</p>
      <p>Hệ quả: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, vì ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}; và ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}. Nhưng tổng thì không như vậy: ${tex.inline(String.raw`\det(A + B)`)} thường không bằng ${tex.inline(String.raw`\det A + \det B`)}. Chẳng hạn ${tex.inline(String.raw`\det I + \det I = 2`)}, trong khi ${tex.inline(String.raw`\det(2I) = 4`)} với các ma trận 2 × 2.</p>
    `,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "Diện tích ×2, rồi ×3: tổng cộng ×6",
  },
  {
    kicker: '3.5', title: "Định hướng: các định thức âm", sub: "ảnh phản chiếu",
    body: `
      <p class="lede">Diện tích không bao giờ âm, nhưng định thức thì có thể âm. Dấu ghi lại <b>định hướng</b>. Đi từ cột thứ nhất sang cột thứ hai ngược chiều kim đồng hồ, như từ <b>e</b>₁ sang <b>e</b>₂, cho định thức dương; theo chiều kim đồng hồ thì cho định thức âm.</p>
      <p>Hình trượt ma trận đơn vị về phía phép phản chiếu ${tex.inline(String.raw`${mt(M.REF)}`)} qua các ma trận ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)}. Định thức giảm từ 1, qua 0, lúc lá cờ bị ép xuống một đường thẳng đứng, đến −1, lúc nó xuất hiện lại với chữ bị đọc ngược. Một đường liên tục các ma trận đi từ định hướng này sang định hướng kia buộc phải đi qua định thức 0: không có cách nào biến bàn tay trái thành bàn tay phải chỉ bằng kéo giãn và xoay.</p>
      <p>Đổi chỗ hai cột làm đổi thứ tự các cạnh, nên dấu bị đổi ngược. Trong ba chiều, dấu cho biết các cột có tạo thành một bộ thuận tay phải, như ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}, hay một bộ thuận tay trái. <b>Tích có hướng</b> của vật lý bắt nguồn từ đây: ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}, một thể tích có dấu.</p>
    `,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "Qua det 0 đến một ảnh phản chiếu",
  },
  {
    kicker: '3.6', title: "Quy tắc Cramer", sub: "nghiệm là các tỉ số của các định thức",
    body: `
      <p class="lede">Với ma trận khả nghịch <i>A</i> cấp <i>n</i> × <i>n</i>, nghiệm của ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} có các thành phần</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>trong đó ${tex.inline(String.raw`A_i(\mathbf{b})`)} là <i>A</i> với cột <i>i</i> được thay bằng <b>b</b>. Với ${tex.inline(String.raw`A = ${mt(M.CA)}`)} và ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>Hình cho thấy vì sao, với ${tex.inline('x_1')}. Hình bình hành xanh lam dựng trên ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} có diện tích det <i>A</i>. Kéo giãn cạnh thứ nhất của nó đến ${tex.inline(String.raw`x_1\mathbf{a}_1`)} thì diện tích được nhân với ${tex.inline('x_1')}. Rồi trượt cạnh đó dọc theo ${tex.inline(String.raw`\mathbf{a}_2`)} cho đến khi nó chạm ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}: một phép trượt, giữ nguyên diện tích. Vậy hình bình hành dựng trên <b>b</b> và ${tex.inline(String.raw`\mathbf{a}_2`)}, có diện tích ${tex.inline(String.raw`\det A_1(\mathbf{b})`)}, bằng ${tex.inline('x_1')} lần hình xanh lam.</p>
      <p>Quy tắc Cramer là công cụ tốt cho các hệ 2 × 2 và 3 × 3 và cho các chứng minh: nó cho thấy nghiệm thay đổi thế nào khi các phần tử thay đổi. Với các hệ lớn thì nó chậm quá mức; máy tính dùng phép khử hàng. Áp dụng cho các cột của <i>I</i>, nó cho <b>công thức ma trận phụ hợp</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}, mà với 2 × 2 chính là quy tắc quen thuộc: đổi chỗ rồi đổi dấu.</p>
    `,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "x₁ là tỉ số của các diện tích",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "Khối lập phương đơn vị được A biến đổi: hình hộp dựng trên ba cột của A. Thể tích của nó tăng từ 1 đến |det A| = 5.", facts: s => { const X = M.openAt(P('open', s)); return [["thể tích hiện tại", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "Ảnh của e₁, e₂, e₃: các cột của A là ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩ ở mức đầy đủ.", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "Hình bình hành dựng trên ⟨3, 1⟩ và ⟨1, 2⟩. Diện tích của nó là 3·2 − 1·1 = 5.", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "Hai cột của A: ⟨a, c⟩ và ⟨b, d⟩.", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "Hình chữ nhật chứa hình bình hành, (a + b) nhân (c + d).", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "Phần nằm ngoài hình bình hành: bốn tam giác và hai hình vuông, tổng cộng 7 đơn vị diện tích.", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "Hình hộp dựng trên các cột của A, với cột thứ ba được thay bằng a₃ + s·a₁. Nghiêng dọc theo một cạnh giữ nguyên đáy và chiều cao, nên giữ nguyên thể tích.", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "Các cột; cột thứ ba trượt song song với cột thứ nhất.", facts: s => { const X = M.cofAt(P('cof', s)); return [["cột thứ ba", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "Hình bình hành của [[3, 1], [1, 2]] trước mọi phép biến đổi cột.", facts: () => [['area', '5']] },
  pPar: { text: "Hình bình hành của ma trận ở thời điểm hiện tại.", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "Cột thứ nhất ⟨3, 1⟩ được giữ cố định; cột thứ hai bị trượt cho đứng thẳng, rồi nhân đôi.", facts: s => { const X = M.propsAt(P('props', s)); return [["cột 2", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "Hình vuông đơn vị, diện tích 1.", facts: () => [['area', '1']] },
  mSq: { text: "Hình vuông đơn vị qua B, rồi qua cả A. Diện tích của nó là tích của hai hệ số kéo giãn.", facts: s => [["diện tích hiện tại", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "Lá cờ lúc trước: đọc từ trái sang phải, cột cờ ở bên trái.", facts: () => [['det', '1']] },
  rFlag: { text: "Lá cờ qua [[1 − 2t, 0], [0, 1]]. Tại t = ½ nó là một đoạn thẳng (det 0); tại t = 1 nó là một ảnh phản chiếu (det −1).", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "Cột thứ nhất chạy từ ⟨1, 0⟩ qua ⟨0, 0⟩ đến ⟨−1, 0⟩: phép quay từ nó sang cột thứ hai đổi từ ngược chiều kim đồng hồ sang cùng chiều kim đồng hồ.", facts: s => [["cột 1", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "Hình bình hành dựng trên các cột của A, diện tích det A = 5.", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "Cạnh thứ nhất của nó được kéo giãn đến x₁a₁ = 2a₁, rồi trượt dọc theo a₂ đến b. Kéo giãn làm diện tích gấp đôi; trượt giữ nguyên diện tích.", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["cạnh thứ nhất", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂: vế phải của hệ.", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂, cạnh chung của cả hai hình bình hành.", facts: () => [['a₂', '⟨1, 3⟩']] },
};
