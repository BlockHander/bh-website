// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Phân tích nút và vòng", sub: "hai cách có hệ thống để giải mọi mạch điện",
    body: `
      <p class="lede">Phép thu gọn nối tiếp–song song nhanh chóng bó tay. Phân tích điện áp nút và dòng điện vòng thì lúc nào cũng dùng được: mỗi phương pháp biến một mạch điện thành một hệ phương trình tuyến tính, mỗi ẩn một phương trình, có thể giải bằng tay hoặc bằng máy tính.</p>
      <ul class="rules">
        <li><b>Phân tích điện áp nút (phương pháp nút)</b> chọn một nút tham chiếu rồi tìm điện áp của mọi nút còn lại, dùng KCL tại từng nút.</li>
        <li><b>Phân tích dòng điện vòng (phương pháp vòng)</b> gán cho mỗi ô của một mạch phẳng một dòng điện chạy vòng rồi tìm các dòng đó, dùng KVL quanh từng vòng.</li>
      </ul>
      <p>Mạch trong hình có một nút chưa biết (màu đỏ, ${g(M.MEV)} V) và hai vòng (màu xanh, ${g(M.MEI[0])} A và ${g(M.MEI[1])} A). Bộ ẩn nào cũng cho ra mọi điện áp và dòng điện còn lại trong mạch nhờ định luật Ohm. Chương này trình bày từng phương pháp, các trường hợp đặc biệt của nó (một nguồn nằm ở vị trí khó xử giữa hai ẩn, và các nguồn phụ thuộc), cùng cách chọn giữa hai phương pháp.</p>
      <p>Các trình mô phỏng mạch như SPICE dùng một dạng của phân tích nút (phân tích nút cải biên) để giải những mạch có hàng nghìn nút.</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "Một nút, hay hai vòng",
  },
  {
    kicker: '3.1', title: "Phương pháp điện áp nút", sub: "KCL tại mọi nút trừ một nút",
    body: `
      <p class="lede">Các bước thực hiện:</p>
      <ol class="rules">
        <li>Chọn một <b>nút tham chiếu</b> (đất, 0 V), thường là nút có nhiều nhánh nhất.</li>
        <li>Đặt tên điện áp của mọi nút khác so với nó: <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, ….</li>
        <li>Tại mỗi nút đó, viết KCL, biểu diễn dòng điện qua mỗi điện trở bằng các điện áp nút: từ nút <i>j</i> đến nút <i>k</i> qua <i>R</i> có dòng (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i> chạy qua.</li>
        <li>Giải các phương trình.</li>
      </ol>
      <p>Trong hình, các dòng điện đi ra khỏi mỗi nút qua các điện trở của nó bằng dòng của nguồn đi vào nút đó:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>Khi gộp lại, các phương trình có một quy luật đáng nhớ: trên đường chéo là tổng các điện dẫn tại mỗi nút; ngoài đường chéo là trừ đi điện dẫn nối hai nút; vế phải là dòng của nguồn đi vào mỗi nút.</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>Giải ra được <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b> và <i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>. Kiểm tra tại nút 1: ${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A. Dòng điện qua điện trở ${N1.R2} Ω là ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A, chạy từ nút 2 sang nút 1.</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "Hai nút chưa biết",
  },
  {
    kicker: '3.2', title: "Nguồn áp và siêu nút", sub: "khi một nguồn nối hai nút chưa biết",
    body: `
      <p class="lede">Một nguồn áp nối với nút tham chiếu chỉ đơn giản cố định điện áp của nút đó, bớt đi một ẩn. Một nguồn áp <b>giữa hai nút không phải nút tham chiếu</b> thì khó hơn: không thể viết dòng điện qua nó bằng định luật Ohm, nên KCL tại riêng một nút nào cũng có thêm một ẩn.</p>
      <p>Cách xử lí là dùng <b>siêu nút</b>: vẽ một ranh giới bao quanh cả hai nút và nguồn, rồi viết KCL cho toàn bộ vùng đó (dòng điện của nguồn nằm gọn bên trong). Khi đó nguồn cho ta phương trình thứ hai:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>Thay <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>Lúc này dòng điện của nguồn dễ tính rồi: ${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A đi ra khỏi cực + của nó qua ${N2.R2} Ω, nên nó cung cấp ${g(N2.Vs * -M.N2IS)} W. Nguồn ${N2.I} A có dòng ${N2.I} A, chia thành chia thành ${g(M.N2V[0] / N2.R1)} A vào ${N2.R1} Ω và ${g(-M.N2IS)} A đi tiếp qua nguồn áp.</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "Một siêu nút",
  },
  {
    kicker: '3.3', title: "Nguồn phụ thuộc", sub: "thêm một phương trình: biến điều khiển",
    body: `
      <p class="lede">Nguồn phụ thuộc được viết vào các phương trình nút giống như nguồn độc lập, dùng kí hiệu của nó (ở đây là ${N3.beta}<i>i<sub>x</sub></i>). Sau đó cần thêm một phương trình biểu diễn biến điều khiển theo các điện áp nút.</p>
      <p>Trong hình, một nguồn dòng được điều khiển bằng dòng đẩy ${N3.beta}<i>i<sub>x</sub></i> vào nút 2, trong đó <i>i<sub>x</sub></i> là dòng điện qua điện trở ${N3.R1} Ω đầu tiên:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>Thay phương trình điều khiển vào rồi giải: <i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>, <i>i<sub>x</sub></i> = ${g(M.N3IX)} A, nên nguồn phụ thuộc cung cấp ${g(N3.beta * M.N3IX)} A.</p>
      <p>Kiểm tra nút 2: ${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}. Có một điều thay đổi khi có nguồn phụ thuộc: ma trận hệ số không còn đối xứng, và quy luật “tổng các điện dẫn” gọn gàng ở 3.1 không còn đúng nữa.</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "Một nguồn phụ thuộc trong phân tích nút",
  },
  {
    kicker: '3.4', title: "Phương pháp dòng điện vòng", sub: "KVL quanh từng ô",
    body: `
      <p class="lede">Một <b>vòng</b> là một đường kín không chứa đường kín nào khác bên trong: một ô của hình vẽ phẳng. Gán cho mỗi vòng một dòng điện chạy quanh nó (theo thói quen là chiều kim đồng hồ). Một nhánh dùng chung của hai vòng mang dòng điện bằng hiệu của hai dòng vòng.</p>
      <ol class="rules">
        <li>Gán các dòng điện vòng <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, ….</li>
        <li>Viết KVL quanh mỗi vòng, với điện áp trên mỗi điện trở bằng <i>R</i> nhân với dòng điện thực chạy qua nó.</li>
        <li>Giải.</li>
      </ol>
      <p>Đi theo chiều kim đồng hồ quanh vòng 1, nguồn ${ME.V1} V là một độ tăng; quanh vòng 2, nguồn ${ME.V2} V được đi vào ở cực − và ra ở cực +, cũng là một độ tăng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>Đây là hình ảnh phản chiếu của quy luật phương pháp nút: trên đường chéo là tổng điện trở quanh mỗi vòng (${ME.R1 + ME.R2} và ${ME.R2 + ME.R3} Ω); ngoài đường chéo là trừ đi điện trở dùng chung (${ME.R2} Ω). Giải ra được <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>, <i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>.</p>
      <p>Điện trở ${ME.R2} Ω dùng chung mang dòng <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A đi xuống, nên nút phía trên nó có điện áp ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V. Trong hình, dòng điện tích bên trong chuyển động nhanh gấp đôi dòng bên ngoài: ${g(M.MEI[0])} A so với ${g(M.MEI[1])} A.</p>
      <p>Phân tích vòng đòi hỏi mạch phẳng, tức là mạch có thể vẽ mà không có dây nào cắt nhau; phân tích nút dùng được cho mọi mạch.</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "Hai dòng điện vòng",
  },
  {
    kicker: '3.5', title: "Nguồn dòng và siêu vòng", sub: "khi một nguồn nằm giữa hai vòng",
    body: `
      <p class="lede">Một nguồn dòng nằm ở cạnh ngoài của một vòng thì cố định dòng điện vòng đó. Một nguồn dòng <b>dùng chung cho hai vòng</b> có điện áp chưa biết trên nó, nên KVL quanh riêng một vòng nào cũng có thêm một ẩn.</p>
      <p>Hình ảnh phản chiếu của siêu nút là <b>siêu vòng</b>: đi quanh cả hai vòng cùng lúc, bỏ qua nhánh dùng chung, và để nguồn cho phương trình còn lại.</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>Nguồn hướng lên, cùng chiều với <i>i</i><sub>2</sub> và ngược chiều với <i>i</i><sub>1</sub>, do đó là <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>. Thay <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>Khi đó các điện áp nút phía trên là ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V và ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V, còn điện áp trên chính nguồn dòng là ${g(M.SMV[0])} V.</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "Một siêu vòng",
  },
  {
    kicker: '3.6', title: "Chọn phương pháp", sub: "hãy đếm số phương trình trước",
    body: `
      <p class="lede">Cả hai phương pháp luôn cho cùng một đáp số. Hãy chọn phương pháp có ít phương trình hơn.</p>
      <ul class="rules">
        <li><b>Nút:</b> mỗi nút không phải nút tham chiếu một phương trình, trừ đi một cho mỗi nguồn áp (mỗi nguồn cố định một nút hoặc nối hai nút lại).</li>
        <li><b>Vòng:</b> mỗi vòng một phương trình, trừ đi một cho mỗi nguồn dòng.</li>
      </ul>
      <p>Mạch ở 3.4 có hai vòng nhưng chỉ có một nút chưa biết: lấy dây phía dưới làm đất, nguồn ${ME.V1} V cố định nút bên trái ở ${ME.V1} V và nguồn ${ME.V2} V (cực + ở phía dưới) cố định nút bên phải ở ${g(M.MEV3)} V. Vì vậy phân tích nút chỉ cần một phương trình, cho nút giữa <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>Kết quả khớp với phương pháp vòng: ${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V. Quy tắc kinh nghiệm: mạch có nhiều nguồn áp, hoặc nhiều nhánh song song, thích hợp với phương pháp nút; mạch có nhiều nguồn dòng nằm trên các đường nối tiếp, hoặc nhiều phần tử nối tiếp, thích hợp với phương pháp vòng. Khi câu hỏi yêu cầu điện áp nút, phương pháp nút đi thẳng đến đáp số; khi câu hỏi yêu cầu dòng điện nhánh, phương pháp vòng thường làm được điều đó.</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "Cùng một mạch, hai cách giải",
  },
];

export const PLATES = {
  opCircuit: { text: "Một nguồn 8 V và một nguồn 2 V, ba điện trở, hai ô.", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "Các dòng điện vòng chạy quanh từng ô.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "Nút duy nhất có điện áp không bị nguồn ấn định.", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "Hai nguồn dòng cấp cho hai nút được nối với nhau qua 4 Ω.", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "Điện áp của hai nút chưa biết, mỗi điện áp đo từ đất.", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["dòng từ 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "Nút tham chiếu. Mọi điện áp nút đều được đo từ nó.", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "Một nguồn 8 V giữa hai nút không phải nút tham chiếu.", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "Siêu nút: KCL cho vùng bên trong, nơi dòng điện của chính nguồn triệt tiêu.", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "Một nguồn 16 V, ba điện trở và một nguồn dòng được điều khiển bằng dòng.", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `Một CCCS: ${N3.beta} lần dòng điện i_x.`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "Dòng điện điều khiển, biểu diễn theo các điện áp nút.", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "Mạch hai vòng.", facts: () => [["dòng qua R₂", `${g(M.MER2)} A xuống`]] },
  meCircuitLoops: { text: "Các dòng điện vòng theo chiều kim đồng hồ. Điện trở 4 Ω dùng chung mang hiệu của chúng.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "Một nguồn 2 A nằm trong nhánh mà hai vòng dùng chung.", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "Các dòng điện vòng.", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "Siêu vòng: KVL quanh phía ngoài, bỏ qua nguồn dòng.", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "Góc nhìn nút: các nút ngoài cùng được các nguồn ấn định.", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "Ẩn duy nhất.", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "Góc nhìn vòng: hai ô.", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "Hai dòng điện vòng, hai phương trình.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
