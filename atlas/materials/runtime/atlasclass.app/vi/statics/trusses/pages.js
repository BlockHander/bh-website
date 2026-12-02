// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN (K)` : `${f(-v, 2)} kN (N)`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Giàn", sub: "những tam giác mang một cây cầu",
    body: `
      <p class="lede"><b>Giàn</b> là một khung gồm các thanh thẳng nối với nhau ở hai đầu. Được dựng từ các tam giác, nó không thể đổi hình dạng mà không có một thanh bị giãn hoặc co, nên nó nhẹ và rất cứng.</p>
      <p>Tĩnh học phân tích nó với hai giả thiết: các nút là chốt không ma sát, và tải chỉ tác dụng tại các nút. Khi đó mỗi thanh là thanh chịu hai lực (4.3): nó hoặc bị kéo, chịu <b>kéo</b> (đỏ), hoặc bị đẩy, chịu <b>nén</b> (xanh).</p>
      <p>Giàn Pratt này có nhịp ${M.SPAN} m gồm bốn khoang ${M.PANEL} m, cao ${M.DEPTH} m, và chịu ${M.CASE_A.L1} kN tại mỗi nút mặt cầu bên trong. Do đối xứng, mỗi gối chịu ${f(A.R0, 0)} kN.</p>
      <p>Nó có <i>m</i> = ${M.MEMBERS.length} thanh và <i>j</i> = ${Object.keys(M.JOINTS).length} nút. Mỗi nút cho hai phương trình, và <i>m</i> + 3 = 2<i>j</i> (${M.MEMBERS.length} + 3 = 16), nên lực các thanh và ba phản lực đều tìm được bằng tĩnh học: giàn là tĩnh định.</p>
      <p>Thanh cánh dưới chịu kéo, thanh cánh trên chịu nén: giàn hoạt động như một dầm cao (chương 6).</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "Một giàn Pratt chịu các tải mặt cầu",
  },
  {
    kicker: '5.1', title: "Phương pháp tách nút", sub: "từng chốt một",
    body: `
      <p class="lede">Tách một nút tự do. Các lực của nó gặp nhau tại chốt, nên nó là một chất điểm (chương 2): hai phương trình, vậy mỗi nút có tối đa hai thanh chưa biết. Bắt đầu ở nơi điều đó đúng.</p>
      <p>Tại L<sub>0</sub> gối đẩy lên ${f(M.J0.R, 0)} kN, và hai thanh gặp nhau: thanh đứng nghiêng 45° L<sub>0</sub>U<sub>1</sub> và thanh cánh dưới L<sub>0</sub>L<sub>1</sub>. Giả sử cả hai chịu kéo (kéo ra khỏi chốt):</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>Vậy <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN: âm, nên thanh đầu giàn chịu <b>nén</b>, ${f(-M.J0.L0U1, 2)} kN. Khi đó <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN, chịu <b>kéo</b>.</p>
      <p>Chuyển sang một nút chỉ còn hai ẩn số, và lặp lại. Tất cả các lực:</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "Nút L₀ và ba lực của nó",
  },
  {
    kicker: '5.2', title: "Thanh không chịu lực", sub: "nhận ra chúng trước khi tính",
    body: `
      <p class="lede">Một số thanh không chịu gì dưới một tải cho trước. Hai quy tắc tìm ra chúng bằng quan sát:</p>
      <p><b>1.</b> Tại một nút không tải chỉ có hai thanh không thẳng hàng, cả hai là thanh không chịu lực.</p>
      <p><b>2.</b> Tại một nút không tải có ba thanh, trong đó hai thanh thẳng hàng, thanh thứ ba là thanh không chịu lực.</p>
      <p>Đặt một tải ${M.CASE_B.L2} kN ở giữa nhịp. Tại L<sub>1</sub>, hai thanh cánh thẳng hàng và không có gì tác dụng, nên thanh đứng U<sub>1</sub>L<sub>1</sub> chịu không (quy tắc 2). Điều tương tự đúng tại L<sub>3</sub>, và tại U<sub>2</sub>, nơi hai thanh cánh trên thẳng hàng: ${M.ZEROS_B.map(nm).join(', ')} đều không chịu gì.</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>Chúng không vô dụng: chúng giằng các thanh cánh chống oằn, và chúng chịu tải ngay khi tải di chuyển. Dưới các tải mặt cầu ở trang đầu, U<sub>1</sub>L<sub>1</sub> chịu ${f(M.kN(A, 'U1L1'), 0)} kN.</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "Các thanh không chịu lực dưới một tải",
  },
  {
    kicker: '5.3', title: "Phương pháp mặt cắt", sub: "cắt qua, lấy mô-men",
    body: `
      <p class="lede">Để tìm lực của một thanh nằm sâu trong giàn, đừng đi từng nút một. Cắt giàn qua thanh đó (và tối đa hai thanh khác), và xem một trong hai phần là một vật rắn: ba phương trình (chương 4).</p>
      <p>Cắt qua khoang thứ hai. Phần bên trái chịu phản lực ${f(A.R0, 0)} kN và tải ${M.CASE_A.L1} kN tại L<sub>1</sub>. Chọn các điểm lấy mô-men nơi hai trong ba đường của ẩn số gặp nhau:</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>Mỗi phương trình cho một đáp số trực tiếp, cùng các giá trị mà phương pháp tách nút cho. Thanh chéo chịu <b>lực cắt</b> của khoang, 30 − 20 = 10 kN, nên nó cần 10/sin 45° = ${f(M.SEC.U1L2, 2)} kN.</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "Một giàn bị cắt qua một khoang",
  },
  {
    kicker: '5.4', title: "Khung và máy", sub: "các thanh chịu ba lực trở lên",
    body: `
      <p class="lede"><b>Khung</b> hoặc <b>máy</b> chứa ít nhất một thanh có lực tại ba điểm trở lên, hoặc có tải giữa hai đầu. Các thanh của nó không phải thanh chịu hai lực, nên hãy tháo rời nó và áp dụng cả ba phương trình cho từng phần.</p>
      <p>Khung đứng yên và chịu tải; máy chuyển động và biến một lực vào thành một lực ra khác. Kìm là một cái máy.</p>
      <p>Bóp mỗi tay cầm với ${PL.F} N, cách chốt <i>a</i> = ${PL.a * 1000} mm. Bu-lông nằm cách chốt <i>b</i> = ${PL.b * 1000} mm ở phía bên kia. Lấy riêng một nửa và mô-men của nó đối với chốt:</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>Vậy lực kẹp là ${f(PL.grip, 0)} N, lợi thế cơ học <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}. ΣF<sub>y</sub> = 0 trên cùng nửa đó cho thấy chốt chịu ${f(PL.pin, 0)} N, gồm lực của tay và lực của bu-lông cộng lại.</p>
      <p>Các lực giữa hai nửa, tại chốt và trên bu-lông, bằng nhau và ngược chiều trên mỗi nửa: hãy vẽ chúng như vậy trên cả hai biểu đồ vật thể tự do.</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "Chiếc kìm kẹp một bu-lông",
  },
];

export const PLATES = {
  truss: { text: "Mỗi thanh chịu một lực kéo (đỏ, chịu kéo) hoặc một lực đẩy (xanh, chịu nén) dọc theo chiều dài của nó.",
    facts: () => [["thanh cánh trên U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["thanh cánh dưới L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["thanh đầu giàn L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `${f(A.R0, 0)} kN mỗi tải`]] },
  joints: { text: "Một chốt và ba lực tác dụng lên nó: phản lực và lực của hai thanh, cân bằng nhau.",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "Dưới một tải ở giữa nhịp, ba thanh đứng không chịu gì.",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "Phần bên trái, được tách rời, cân bằng dưới phản lực, một tải và lực của ba thanh bị cắt.",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "Mỗi nửa là một đòn bẩy quanh chốt: một lực nhỏ trên tay cầm dài, một lực lớn tại hàm ngắn.",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
