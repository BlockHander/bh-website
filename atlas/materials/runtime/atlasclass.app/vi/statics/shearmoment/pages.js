// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nội lực", sub: "điều gì giữ dầm liền lại ở bên trong",
    body: `
      <p class="lede">Các phản lực liên kết giữ dầm tại chỗ. Để thiết kế nó, ta cần biết mỗi phần của dầm tác dụng lên phần kế tiếp thế nào: các <b>nội lực</b>.</p>
      <p>Cắt dầm tại một mặt cắt bất kỳ. Mỗi đoạn là một vật cân bằng, nên mặt cắt phải chịu những gì làm nó cân bằng: một <b>lực dọc</b> <i>N</i> dọc theo dầm, một <b>lực cắt</b> <i>V</i> vuông góc với dầm, và một <b>mô-men uốn</b> <i>M</i>. Trên mặt cắt kia chúng bằng nhau và ngược chiều (định luật III Newton).</p>
      <p>Đây là dầm của chương 4: ${PB.P} kN tại ${PB.a} m, nên <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN và <i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN. Cắt nó tại <i>x</i> ở bên trái tải, đoạn bên trái cho</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>Không có tải ngang, nên <i>N</i> = 0. <b>Quy ước dấu</b> thường dùng: trên mặt phải của đoạn bên trái, <i>V</i> dương hướng xuống và <i>M</i> dương quay ngược chiều kim đồng hồ. Mô-men dương làm dầm võng xuống, nén mặt trên và kéo giãn mặt dưới.</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "Một dầm bị cắt tại một mặt cắt di chuyển",
  },
  {
    kicker: '6.1', title: "Biểu đồ lực cắt và mô-men", sub: "V(x) và M(x), được vẽ ra",
    body: `
      <p class="lede">Lặp lại phép cắt tại mọi <i>x</i> và vẽ các đáp số. <b>Biểu đồ lực cắt</b> và <b>biểu đồ mô-men</b> cho thấy ngay nơi dầm làm việc nặng nhất.</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>Một tải tập trung làm lực cắt <b>nhảy</b> một lượng bằng tải: từ +${f(PB.Ay, 0)} đến ${f(PB.Ay - PB.P, 0)} kN. Mô-men tăng theo đường thẳng đến đỉnh, ${f(PB.Mmax, 0)} kN·m, ngay dưới tải, và giảm về không tại gối con lăn.</p>
      <p>Đỉnh nằm ở nơi lực cắt đổi dấu. Đó không phải may mắn; trang tiếp theo cho thấy vì sao.</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "Dầm phía trên các biểu đồ V và M của nó",
  },
  {
    kicker: '6.2', title: "Tải, lực cắt và mô-men", sub: "mỗi biểu đồ là độ dốc của biểu đồ kế tiếp",
    body: `
      <p class="lede">Cân bằng một lát mỏng d<i>x</i> của dầm dưới một tải phân bố <i>w</i> (dương hướng xuống) và hai hệ thức xuất hiện:</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>Độ dốc của biểu đồ lực cắt là trừ đi tải; độ dốc của biểu đồ mô-men là lực cắt. Lấy tích phân: độ thay đổi của <i>M</i> giữa hai điểm là diện tích dưới biểu đồ <i>V</i> giữa chúng.</p>
      <p>Một tải ${UB.w} kN/m trên dầm dài ${UB.L} m: mỗi gối chịu ${f(UB.R, 0)} kN, và</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>Lực cắt giảm theo đường thẳng và cắt qua không ở giữa nhịp, nên ở đó độ dốc của mô-men bằng không: đỉnh, <i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m. Kiểm tra bằng diện tích: tam giác <i>V</i> từ 0 đến 3 m là ½(12)(3) = 18. Tải đều cho biểu đồ mô-men parabol.</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "Một dầm chịu tải đều và các biểu đồ của nó",
  },
  {
    kicker: '6.3', title: "Dầm công-xôn", sub: "uốn âm, và một đầu ngàm",
    body: `
      <p class="lede"><b>Dầm công-xôn</b> chỉ được giữ ở một đầu, bằng một ngàm (4.1). Ván nhảy cầu, ban công và cánh máy bay là các dầm công-xôn.</p>
      <p>Cắt dầm công-xôn dài ${CB.L} m này tại <i>x</i> và giữ đoạn <i>bên phải</i>: khi đó các phản lực của tường không xuất hiện. Chỉ có tải ${CB.P} kN ở đầu mút tác dụng lên nó:</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>Mô-men âm suốt chiều dài: dầm <b>uốn âm</b>, kéo giãn mặt trên. Nó lớn nhất tại tường, ${f(-CB.MA, 0)} kN·m, đúng bằng mô-men mà tường phải cung cấp, và bằng không tại đầu tự do.</p>
      <p>Đó là lý do dầm công-xôn sâu nhất ở gốc, và vì sao cánh máy bay dày nhất ở chỗ nó gặp thân.</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "Một dầm công-xôn và các biểu đồ của nó",
  },
  {
    kicker: '6.4', title: "Dây cáp", sub: "chỉ chịu kéo, nên hình dạng mang tải",
    body: `
      <p class="lede">Một dây cáp không thể chịu lực cắt hay mô-men. Nó lấy hình dạng nào cho phép lực kéo thuần túy cân bằng với tải. Dưới một tải trải đều dọc theo nhịp, hình dạng đó là một <b>parabol</b>.</p>
      <p>Cắt dây cáp tại điểm thấp nhất: lực căng ở đó nằm ngang, <i>T</i><sub>0</sub>. Mô-men đối với một tháp cho nửa nhịp cho</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>Thành phần ngang của lực căng như nhau dọc theo dây cáp; thành phần đứng tăng về phía các tháp, nơi mỗi tháp chịu một nửa mặt cầu.</p>
      ${tbl(['', 'value'], [["nhịp <i>L</i>, độ võng <i>h</i>", `${CL.L} m, ${CL.h} m`], ["tải mặt cầu <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["thẳng đứng tại mỗi tháp, <i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>Giảm một nửa độ võng thì lực kéo ngang tăng gấp đôi: một dây cáp bị kéo gần thẳng cần lực căng rất lớn, như cái vòng ở chương 2 đã cho thấy.</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Một dây cáp treo mang một mặt cầu",
  },
];

export const PLATES = {
  cut: { text: "Hai đoạn và lực cắt cùng mô-men trên các mặt cắt của chúng: bằng nhau và ngược chiều.",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "Lực cắt nhảy tại tải tập trung; mô-men đạt đỉnh ở đó.",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> lớn nhất", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "Một đường lực cắt thẳng và mô-men parabol, đạt đỉnh nơi lực cắt bằng không.",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> lớn nhất", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "Lực cắt không đổi; mô-men tăng từ đầu mút đến tường.",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "Dây cáp chính, các dây treo và mặt cầu. Lực kéo ngang như nhau ở mọi nơi dọc theo dây cáp.",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["góc tại tháp", `${f(CL.ang)}°`]] },
};
