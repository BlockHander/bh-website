// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Cân bằng của vật rắn", sub: "lực và mô-men đều cân bằng",
    body: `
      <p class="lede">Một chất điểm chỉ cần các lực của nó cân bằng. Một vật thật còn có thể quay, nên nó cần thêm một điều kiện: các mô-men cũng phải cân bằng.</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>Trong mặt phẳng, đó là ba phương trình: Σ<i>F</i><sub>x</sub> = 0, Σ<i>F</i><sub>y</sub> = 0 và Σ<i>M</i><sub>O</sub> = 0 đối với một điểm O tùy ý.</p>
      <p>Một tải ${M.BM.P} kN nằm trên một dầm dài ${M.BM.L} m với gối bản lề tại A và gối con lăn tại B. Lấy mô-men đối với A, nên các ẩn số của chính A biến mất:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>Với tải cách A ${M.A_TEXT} m, <i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN và Σ<i>F</i><sub>y</sub> = 0 cho <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN. Lăn tải dọc theo, như trong hình, thì gối nào gần nó hơn luôn chịu nhiều hơn.</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "Một tải lăn dọc theo dầm",
  },
  {
    kicker: '4.1', title: "Liên kết và phản lực", sub: "một gối đỡ đẩy ngược lại theo những cách mà nó ngăn chuyển động",
    body: `
      <p class="lede">Một gối đỡ tác dụng một lực theo mỗi hướng mà nó ngăn vật chuyển động, và một mô-men nếu nó ngăn sự quay. Đó là các <b>phản lực</b>, những ẩn số của biểu đồ vật thể tự do.</p>
      ${tbl(['support', 'unknowns', "nó có thể tác dụng gì"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p><b>Gối con lăn</b> chỉ ngăn chuyển động vào bề mặt của nó, nên nó cho một lực vuông góc với bề mặt. <b>Gối bản lề</b> ngăn sự trượt theo mọi hướng nhưng cho phép thanh quay: hai thành phần lực. <b>Ngàm</b> ngăn cả sự quay, nên nó thêm một mô-men. <b>Dây cáp</b> hoặc thanh nối có khớp ở hai đầu kéo dọc theo giá của chính nó.</p>
      <p>Hướng bạn vẽ một ẩn số không quan trọng: đáp số âm chỉ có nghĩa là nó tác dụng theo hướng ngược lại. Điều quan trọng là vẽ mọi phản lực mà gối đỡ có thể cho, và không vẽ phản lực nào mà nó không thể.</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "Bốn loại gối đỡ và các phản lực của chúng",
  },
  {
    kicker: '4.2', title: "Giải trong hai chiều", sub: "vật thể tự do, rồi ba phương trình",
    body: `
      <p class="lede">Công thức: tách vật tự do, thay mỗi gối đỡ bằng các phản lực của nó, phân tích mọi tải, rồi viết ba phương trình, chọn điểm lấy mô-men sao cho khử được càng nhiều ẩn số càng tốt.</p>
      <p>Dầm này chịu một tải ${SB.P} kN theo dốc 3-4-5 tại ${SB.xP} m (<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN, <i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN) và ${SB.w} kN/m trên 3 m cuối của nó, tương đương ${f(SB.W, 0)} kN tại ${SB.xW} m (3.6).</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN hướng lên`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN hướng lên`], ["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN sang phải`]])}
      <p>Kiểm tra bằng phương trình thứ tư, mô-men đối với B: −11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0. Nó cân bằng.</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "Một dầm được tách rời và các phản lực của nó",
  },
  {
    kicker: '4.3', title: "Thanh chịu hai lực", sub: "bằng nhau, ngược chiều, dọc theo thanh",
    body: `
      <p class="lede">Một thanh chỉ chịu tải tại hai điểm, không có tải giữa chúng, là <b>thanh chịu hai lực</b>. Để nó cân bằng, hai lực phải bằng nhau, ngược chiều và nằm dọc theo đường thẳng qua hai điểm.</p>
      <p>Vậy hướng của nó biết được mà không cần tính toán, và chỉ còn một ẩn số: độ lớn. Thanh chống, thanh nối và thanh giàn là các thanh chịu hai lực.</p>
      <p>Thanh chống CD chống đỡ một dầm giá đỡ dài ${BR.L} m chịu ${BR.P} kN ở đầu mút. Thanh chống chạy ở 45°, nên nó đẩy dầm tại D dọc theo đường đó. Mô-men đối với chốt A trên dầm:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>cho <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN, chịu nén. Thanh chống chịu hơn gấp đôi tải vì nó gắn gần tường hơn so với tải.</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "Một giá đỡ được chống bằng một thanh chịu hai lực",
  },
  {
    kicker: '4.4', title: "Thanh chịu ba lực", sub: "ba lực gặp nhau tại một điểm",
    body: `
      <p class="lede">Nếu một vật cân bằng dưới đúng ba lực, các giá của chúng phải cùng đi qua một điểm (hoặc cùng song song). Nếu không, lực thứ ba sẽ có mô-men đối với điểm gặp nhau của hai lực kia.</p>
      <p>Dầm giá đỡ AB là một thanh chịu ba lực: tải ${BR.P} kN, lực của thanh chống tại D, và lực của chốt tại A. Giá của tải (<i>x</i> = 3 m) và giá của thanh chống (<i>y</i> = <i>x</i> − 2) gặp nhau tại K (${BR.K.map(v => f(v, 0)).join(', ')}) m. Vậy lực của chốt tại A phải hướng dọc theo AK, độ dốc 1 trên 3.</p>
      <p>Các phương trình cũng cho kết quả như vậy: trên dầm, Σ<i>F</i><sub>x</sub> = 0 cho <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN và Σ<i>F</i><sub>y</sub> = 0 cho <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN. Đó là ${f(BR.A, 2)} kN, kéo A vào trong và xuống dưới, dọc theo đường 3 trên 1 qua K.</p>
      <p>Chốt kéo xuống vì thanh chống đẩy lên mạnh hơn tải đẩy xuống.</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "Ba giá của lực gặp nhau tại K",
  },
  {
    kicker: '4.5', title: "Cân bằng trong ba chiều", sub: "sáu phương trình",
    body: `
      <p class="lede">Trong không gian, ΣF = 0 và ΣM = 0 mỗi cái là ba phương trình: tất cả sáu. Một vật được đỡ bởi các liên kết tổng quát hơn (khớp cầu, ổ trục, bản lề) có thể cần cả sáu.</p>
      <p>Một tấm bản ${PT.a} m × ${PT.b} m đặt trên các cột tại A (0, 0), B (${PT.a}, 0) và C (0, ${PT.b}) m, và chịu ${PT.P} kN tại (${PT.x}, ${PT.y}) m. Mọi lực đều thẳng đứng, nên chỉ có ba phương trình hữu ích: Σ<i>F</i><sub>z</sub>, và mô-men đối với các trục <i>x</i> và <i>y</i> đi qua A.</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>Dời tải qua đường BC thì <i>A</i><sub>z</sub> sẽ ra âm: cột A sẽ phải kéo tấm bản xuống, và một cột chỉ đẩy được sẽ để nó lật.</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "Một tấm bản trên ba cột",
  },
  {
    kicker: '4.6', title: "Liên kết và tính xác định tĩnh", sub: "đủ gối đỡ, và đúng loại",
    body: `
      <p class="lede">Ba phương trình tìm được ba ẩn số. Có thể tìm các phản lực chỉ bằng tĩnh học hay không phụ thuộc vào số lượng của chúng, và cách chúng được bố trí.</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>Siêu tĩnh</b>: nhiều phản lực hơn số phương trình. Các gối đỡ thừa là <b>liên kết thừa</b>; tìm phần của chúng cần đến độ cứng của dầm (sức bền vật liệu), không phải tĩnh học.</p>
      <p><b>Liên kết không hợp lý</b>: đủ phản lực, nhưng tất cả song song (hoặc cùng đi qua một điểm), nên chúng không chống lại được mọi chuyển động. Ba gối con lăn trên một mặt phẳng cho ba lực thẳng đứng và không có gì ngăn dầm lăn sang bên, như cú đẩy nhẹ trong hình cho thấy.</p>
      <p>Trước khi giải, hãy đếm các ẩn số và kiểm tra các giá của chúng có thể chống lại sự trượt theo cả hai hướng và sự quay.</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "Ba dầm, ba kiểu gối đỡ",
  },
];

export const PLATES = {
  beam: { text: "Dầm được tách rời: tải và hai phản lực liên kết. Lực và mô-men của chúng đều cân bằng.",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["tải tại", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "Gối con lăn, gối bản lề, ngàm và dây cáp, mỗi loại với các phản lực mà nó có thể cho.",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "Các gối đỡ được thay bằng phản lực của chúng: ba ẩn số, ba phương trình.",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "Thanh chống được rút ra: một lực tại mỗi chốt, bằng nhau và ngược chiều, dọc theo CD.",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN (chịu nén)`], ['angle', '45°']] },
  threeforce: { text: "Ba lực của dầm: tải, lực đẩy của thanh chống và lực kéo của chốt đều đi qua K.",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "Một tấm bản với một tải và ba phản lực của cột, tất cả thẳng đứng.",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "Ba dầm: ba phản lực bố trí tốt, năm phản lực, và ba phản lực đều song song.",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
