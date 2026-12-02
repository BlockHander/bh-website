// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Vectơ lực", sub: "lực là gì, và các lực cộng với nhau thế nào",
    body: `
      <p class="lede"><b>Tĩnh học</b> là môn nghiên cứu các vật không có gia tốc: cầu, cần cẩu, giá sách, xương. Mọi bài toán trong đó đều quy về một đòi hỏi: các lực tác dụng lên vật phải cân bằng.</p>
      <p>Vậy trước hết, lực là gì. Lực là một <b>vectơ</b>: nó có <b>độ lớn</b> (mạnh đến đâu, tính bằng niutơn), <b>hướng</b> (một góc, hoặc một đường mà nó tác dụng dọc theo) và <b>điểm đặt</b> (nơi nó tác dụng lên vật).</p>
      <p>Một đại lượng vô hướng, như khối lượng hay chiều dài, chỉ có độ lớn. Hai đại lượng vô hướng cộng như các con số; hai lực thì không. Một lực kéo 300 N và một lực kéo 400 N có thể cộng thành bất kỳ giá trị nào từ 100 N đến 700 N, tùy góc giữa chúng.</p>
      <p>Trong hình, một lực ${M.EYE.F} N kéo một bu-lông vòng trong khi hướng của nó quay từ ${M.EYE.a0}° đến ${M.EYE.a1}°, đo ngược chiều kim đồng hồ từ trục <i>x</i>. Độ lớn không bao giờ đổi; tác dụng lên bu-lông thì có.</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "Một lực lên một bu-lông vòng",
  },
  {
    kicker: '1.1', title: "Quy tắc hình bình hành", sub: "cộng hai lực",
    body: `
      <p class="lede">Hai lực tác dụng tại một điểm cộng lại thành đường chéo của hình bình hành mà chúng tạo nên. Đường chéo đó là <b>hợp lực</b> <b>F</b><sub>R</sub>.</p>
      <p>Nửa hình bình hành là một tam giác: trượt <b>F</b><sub>2</sub> sao cho đuôi của nó nằm trên đầu của <b>F</b><sub>1</sub> (đầu nối đuôi), và <b>F</b><sub>R</sub> chạy từ đuôi đầu tiên đến đầu cuối cùng. Khi đó hai định luật của tam giác cho đáp số:</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>trong đó φ là góc của tam giác giữa hai cạnh, ở đây là 180° − ${P.between}° = ${P.inner}°.</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>Định lý hàm sin đặt <b>F</b><sub>R</sub> lệch khỏi <b>F</b><sub>1</sub> một góc ${f(P.alpha)}°, tức ở ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°. Lưu ý ${f(P.R)} N nhỏ hơn ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N: các lực lập thành góc một phần triệt tiêu lẫn nhau.</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "Quy tắc hình bình hành",
  },
  {
    kicker: '1.2', title: "Các thành phần vuông góc", sub: "một lực thành hai",
    body: `
      <p class="lede">Mọi lực trong một mặt phẳng đều có thể thay bằng hai <b>thành phần</b> vuông góc cộng lại bằng nó: <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>.</p>
      <p>Với góc θ so với trục <i>x</i>, <i>F</i><sub>x</sub> = <i>F</i> cos θ và <i>F</i><sub>y</sub> = <i>F</i> sin θ. Bản vẽ thường cho một tam giác độ dốc thay vì một góc, và khi đó không cần lượng giác: mỗi thành phần bằng lực nhân với cạnh của nó chia cho cạnh huyền.</p>
      <p>Lực ${C.F} N này chạy theo một dốc ${C.rise}-${C.run}-${C.hyp}:</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>Kiểm tra: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N, và góc là tan⁻¹(3/4) = ${f(C.a, 2)}°.</p>
      <p>Dấu của một thành phần cho biết hướng của nó: một lực hướng sang trái có <i>F</i><sub>x</sub> âm. Hãy giữ dấu trong con số, đừng giữ trong một hình vẽ mà bạn sẽ quên.</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "Một lực 500 N và các thành phần của nó",
  },
  {
    kicker: '1.3', title: "Cộng nhiều lực", sub: "cộng các thành phần",
    body: `
      <p class="lede">Với ba lực trở lên, hình bình hành trở nên rườm rà. Hãy phân tích mỗi lực thành các thành phần, cộng các phần <i>x</i>, cộng các phần <i>y</i>, rồi dựng lại một hợp lực.</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>tổng</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> hướng xuống và sang phải theo dốc 12-5-13, nên các thành phần của nó là 260(12/13) = 240 N và −260(5/13) = −100 N.</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>Vậy <i>F</i><sub>R</sub> = ${f(M.SUMR)} N tại ${f(M.SUMA)}° phía trên trục <i>x</i>. Trong hình, các lực được trượt đầu nối đuôi và hợp lực màu đỏ khép kín đa giác: cùng một đáp số, được vẽ ra.</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "Ba lực cộng theo quy tắc đầu nối đuôi",
  },
  {
    kicker: '1.4', title: "Vectơ Descartes trong 3D", sub: "ba thành phần và ba góc",
    body: `
      <p class="lede">Trong không gian, một lực có ba thành phần, <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>, là các cạnh của một hình hộp có đường chéo là chính lực đó.</p>
      <p>Hướng của nó được cho bởi các <b>góc chỉ phương</b> α, β, γ mà nó tạo với các trục +<i>x</i>, +<i>y</i> và +<i>z</i>. Các cosin của chúng là các thành phần của vectơ đơn vị <b>u</b> = <b>F</b>/<i>F</i>, nên chúng liên hệ với nhau:</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>Lực ${CA.F} N này có α = ${CA.alpha}° và β = ${CA.beta}°. Khi đó cos²γ = 1 − 0.25 − 0.5 = 0.25, nên cos γ = ±0.5; nó hướng lên, nên γ = ${f(CA.gamma, 0)}°.</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>Tĩnh học vẽ trục <i>z</i> hướng lên, như ở đây. Cộng các lực 3D hoàn toàn như ở 1.3, thêm một cột thứ ba.</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "Một lực 900 N và hộp các thành phần của nó",
  },
  {
    kicker: '1.5', title: "Một lực dọc theo một đường", sub: "vectơ vị trí và F = F u",
    body: `
      <p class="lede">Dây cáp và thanh chống kéo dọc theo chiều dài của chính chúng. Khi bản vẽ cho hai điểm thay vì các góc, hãy viết lực bằng độ lớn nhân với vectơ đơn vị dọc theo đường đó.</p>
      <p>Một dây cáp néo chạy từ đỉnh một cột cao ${PL.A[2]} m, A (${PL.A.join(', ')}) m, đến một mố neo B (${PL.B.join(', ')}) m, và kéo với lực ${f(PL.F / 1000)} kN. <b>Vectơ vị trí</b> từ A đến B bằng đầu trừ đuôi:</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>Chia cho độ dài để có vectơ đơn vị, rồi nhân với lực:</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>Dây cáp kéo đỉnh cột về phía mố neo: ra ngoài, sang bên và xuống dưới. Thành phần hướng xuống ${f(-PL.Fv[2], 0)} N là lý do các cột có dây néo cần móng vững chắc.</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Một dây cáp néo từ cột đến mố neo",
  },
  {
    kicker: '1.6', title: "Tích vô hướng", sub: "bao nhiêu phần của một lực tác dụng dọc theo một đường",
    body: `
      <p class="lede"><b>Tích vô hướng</b> của hai vectơ, <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ, cho hai điều mà tĩnh học cần: góc giữa hai đường, và thành phần của một lực dọc theo một đường.</p>
      <p>Một lực <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N tác dụng lên một ống chạy theo (${D.u.join(', ')}), nên vectơ đơn vị của nó là <b>u</b> = (2/7, 3/7, 6/7). Thành phần dọc theo ống:</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>Độ lớn của lực là √(300² + 200² + 600²) = ${f(D.Fm, 0)} N, nên góc giữa lực và ống là cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°, và thành phần ngang qua ống là √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N.</p>
      <p>Thành phần dọc theo ống kéo nó theo chiều dài; thành phần ngang qua ống làm nó uốn. Chương 3 dùng cùng tích này để tìm mô-men quanh một trục.</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "Một lực được chiếu lên một ống",
  },
];

export const PLATES = {
  eyebolt: { text: `Một lực, ba điều cần biết: ${M.EYE.F} N, góc của nó so với trục <i>x</i>, và bu-lông vòng mà nó tác dụng lên. Ở đây chỉ có góc thay đổi.`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "Hai lực tại một điểm và hợp lực của chúng: đường chéo của hình bình hành mà chúng tạo nên, hoặc cạnh thứ ba của tam giác đầu nối đuôi.",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N tại ${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N tại ${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N tại ${f(P.aR)}°`]] },
  components: { text: "Lực và hai thành phần vuông góc cộng lại bằng nó. Trên dốc 3-4-5, chúng bằng 4/5 và 3/5 của lực.",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "Ba lực lên một tấm nút, trượt theo quy tắc đầu nối đuôi. Hợp lực khép kín đa giác; các thành phần của nó là tổng các thành phần của chúng.",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "Một lực trong không gian là đường chéo của hình hộp mà ba thành phần của nó tạo nên. Các cosin của góc chỉ phương là các thành phần của vectơ đơn vị.",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "Lực của dây cáp lên cột hướng từ A về B. Vectơ đơn vị của nó là r<sub>AB</sub> chia cho chiều dài dây cáp.",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "Lực tách thành một thành phần dọc theo ống (F · u) và một thành phần ngang qua ống. Hai thành phần vuông góc và cộng lại bằng F.",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["dọc theo ống", `${f(D.par)} N`], ["ngang qua ống", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
