// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Chương 4", title: "Xung lượng và động lượng", sub: "lực tác dụng trong một khoảng thời gian",
    body: `
      <p class="lede">Chương 3 đã tích phân định luật Newton dọc theo quỹ đạo và tìm ra công và năng lượng. Tích phân nó theo thời gian thì cho một quy tắc bảo toàn lớn khác của cơ học: <b>xung lượng</b> của một lực làm thay đổi <b>động lượng</b> của vật chịu lực.</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>Đây là công cụ tự nhiên khi lực rất lớn và rất ngắn, ngắn đến mức không ai đo được từng thời điểm. Một cây gậy gặp quả bóng chày ${M.BAT.m} kg bay tới với vận tốc ${M.BAT.u} m/s và đánh nó quay lại với vận tốc ${M.BAT.v} m/s. Lấy chiều ra ngoài là chiều dương, xung lượng là</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>Trong khoảng ${M.BAT.tau * 1000} ms tiếp xúc, đó là một lực trung bình ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)}, gần bằng trọng lượng của một chiếc ô tô nhỏ. Lực thực tế tăng rồi giảm: ở đây được vẽ thành một xung trơn có cùng diện tích, với đỉnh gần ${n(M.F_PK / 1000, 1)} kN. Quả bóng chỉ quan tâm đến diện tích.</p>
    `,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "Diện tích dưới xung lực",
  },
  {
    kicker: '4.1', title: "Xung lượng và động lượng thẳng", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede"><b>Động lượng thẳng</b> của một chất điểm là ${tex.inline(String.raw`\mathbf L = m\mathbf v`)}, một vectơ cùng hướng với vận tốc, đo bằng kg·m/s (cũng là N·s). Viết ΣF = <i>m</i> d<b>v</b>/d<i>t</i> và tích phân:</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>Đây là phương trình vectơ, nên nó đúng theo từng phương riêng biệt. Đó là công cụ phù hợp khi lực cho dưới dạng hàm của <b>thời gian</b>, cũng như công và năng lượng phù hợp khi lực cho dưới dạng hàm của vị trí.</p>
      <p>Một thùng hàng ${M.CR.m} kg nằm trên sàn với μ = ${M.CR.mu}. Một lực đẩy ${tex.inline(String.raw`P = ${M.CR.k}t`)} N tác dụng trong ${M.CR.T} s. Ma sát có thể giữ được tối đa ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)}, nên thùng chỉ bắt đầu trượt tại ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)}. Từ đó trở đi, theo phương ngang:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>Riêng lực đẩy truyền một xung lượng ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)}, nhưng phần trước <i>t</i><sub>0</sub> chỉ chống lại ma sát nghỉ, và sau đó ma sát lấy đi phần của nó. Trên đồ thị, động lượng của thùng hàng là diện tích giữa lực đẩy và ma sát.</p>
    `,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "Động lượng là diện tích giữa P và f",
  },
  {
    kicker: '4.2', title: "Bảo toàn động lượng thẳng", sub: "khi xung của ngoại lực bằng không",
    body: `
      <p class="lede">Khi hai vật đẩy nhau, các lực bằng nhau và ngược chiều và tác dụng trong cùng một thời gian, nên các xung lượng của chúng triệt tiêu nhau. Nếu không có gì bên ngoài cặp vật này cho xung lượng theo một phương nào đó, thì tổng động lượng theo phương đó không đổi:</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>Trọng lượng và phản lực pháp tuyến trên mặt đất nằm ngang có phương thẳng đứng, nên động lượng được bảo toàn theo phương ngang. Các lực nhỏ chỉ tác dụng trong một va chạm ngắn (ở đây là lực cản lăn) cũng cho xung lượng không đáng kể.</p>
      <p>Một toa tàu ${M.CPL.m1} kg lăn với vận tốc ${M.CPL.u1} m/s đâm vào một toa ${M.CPL.m2} kg đang đứng yên, và chúng móc vào nhau:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>Động lượng được bảo toàn, nhưng năng lượng thì không: động năng giảm từ ${g(M.KE1 / 1000, 1)} kJ xuống ${g(M.KE2 / 1000, 2)} kJ, và ${g(M.KE_LOST, 0)} J (${g(M.KE_LOST / M.KE1 * 100, 0)}%) chuyển thành năng lượng ở các khớp nối, tiếng ồn và nhiệt. Công và năng lượng thậm chí không cho ra đáp án ở đây, vì không ai biết công của lực ở khớp nối; còn động lượng thì không cần đến nó.</p>
    `,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "Tổng được giữ nguyên",
  },
  {
    kicker: '4.3', title: "Va chạm", sub: "hệ số phục hồi",
    body: `
      <p class="lede">Trong <b>va chạm xuyên tâm</b>, hai vật chuyển động dọc theo đường nối khối tâm của chúng. Động lượng được bảo toàn trong va chạm, nhưng đó chỉ là một phương trình cho hai vận tốc cuối chưa biết. Phương trình thứ hai đến từ độ nảy của chỗ tiếp xúc.</p>
      <p><b>Hệ số phục hồi</b> so sánh vận tốc tách ra với vận tốc tiến lại gần:</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>Nó phụ thuộc vào vật liệu và vận tốc va chạm, và chạy từ 1 (hoàn toàn <b>đàn hồi</b>: không mất năng lượng) đến 0 (hoàn toàn <b>dẻo</b>: chúng dính vào nhau, như các toa tàu).</p>
      <p>Quả cầu A, ${M.CI.mA} kg với vận tốc ${M.CI.uA} m/s, va vào quả cầu B, ${M.CI.mB} kg đang đứng yên, với e = ${M.CI.e}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>vậy ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)} và ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}: A dừng hẳn. Động năng giảm từ ${g(M.CI_KE[0])} J xuống ${g(M.CI_KE[1])} J. Với e = 1, A sẽ nảy ngược lại với vận tốc ${g(-M.CI_EL.v1)} m/s và B bay đi với ${g(M.CI_EL.v2)}; với e = 0 cả hai sẽ cùng chuyển động với ${g(M.CI_PL.v1)}. Đồ thị cho thấy mọi trường hợp ở giữa.</p>
    `,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "Nảy lại, do e quyết định",
  },
  {
    kicker: '4.4', title: "Va chạm xiên", sub: "dọc theo đường va chạm và vuông góc với nó",
    body: `
      <p class="lede">Khi các vận tốc không nằm dọc theo đường nối các tâm, hãy tách mỗi vận tốc thành thành phần dọc theo <b>đường va chạm</b> <i>n</i> (đi qua cả hai tâm tại điểm tiếp xúc) và thành phần vuông góc với nó, <i>t</i>.</p>
      <ul>
        <li><b>Dọc theo n</b>, va chạm tác dụng: động lượng của cặp vật được bảo toàn, và quy tắc phục hồi đúng, giống như trong va chạm xuyên tâm.</li>
        <li><b>Dọc theo t</b>, các bề mặt nhẵn chỉ đẩy dọc theo <i>n</i>, nên động lượng riêng của mỗi vật, và vận tốc của nó, không đổi.</li>
      </ul>
      <p>Hai đĩa nhẵn giống nhau: A chuyển động với vận tốc ${M.OB.u} m/s và va vào B đang đứng yên, với đường va chạm lệch ${M.OB.deg}° so với quỹ đạo của A và e = ${M.OB.e}. Vận tốc của A có ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)} dọc theo <i>n</i> và ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)} vuông góc với nó. Dọc theo <i>n</i>, với khối lượng bằng nhau:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B bay ra dọc theo <i>n</i> với vận tốc ${g(M.VB_OB, 2)} m/s. A giữ nguyên ${n(M.UT, 2)} m/s theo phương vuông góc với đường va chạm, nên nó bay ra với ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)}, lệch ra xa B. (Với e = 1, hai đĩa sẽ bay ra đúng vuông góc nhau, như người chơi bi-a vẫn biết.)</p>
    `,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "Hai thành phần, hai quy tắc",
  },
  {
    kicker: '4.5', title: "Mômen động lượng", sub: "mômen của động lượng",
    body: `
      <p class="lede"><b>Mômen động lượng</b> của một chất điểm đối với điểm O là mômen của động lượng thẳng của nó đối với O:</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>Trong mặt phẳng, độ lớn của nó là <i>m v d</i>, với <i>d</i> là khoảng cách vuông góc từ O đến đường tác dụng của vận tốc, tính bằng kg·m²/s. Lấy tích phân theo thời gian, xung của các mômen lực làm nó thay đổi. Vì vậy nếu các lực <b>không có mômen đối với O</b>, thì H<sub>O</sub> được bảo toàn.</p>
      <p>Một quả bóng ${M.ST.m} kg trượt theo vòng tròn bán kính ${M.ST.r1} m với vận tốc ${M.ST.v1} m/s trên mặt bàn nhẵn, được giữ bởi một sợi dây luồn qua một lỗ. Sau đó dây được kéo xuống cho đến khi bán kính còn ${M.ST.r2} m. Lực kéo của nó luôn hướng vào lỗ, nên nó không có mômen đối với lỗ:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>Bán kính giảm một nửa thì vận tốc tăng gấp đôi, và thời gian mỗi vòng giảm bốn lần. Năng lượng không bảo toàn: bàn tay kéo dây thực hiện công ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)}. Các hành tinh giữ nguyên mômen động lượng đối với Mặt Trời theo cách đó, và đó là định luật thứ hai của Kepler.</p>
    `,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "Co lại thì quay nhanh hơn",
  },
  {
    kicker: '4.6', title: "Khối lượng biến thiên", sub: "phương trình tên lửa",
    body: `
      <p class="lede">Tên lửa đẩy khí thải và khí thải đẩy ngược lại. Trong một khoảng thời gian ngắn d<i>t</i>, nó phóng ra khối lượng d<i>m</i> với vận tốc <i>u</i> so với chính nó. Động lượng của tên lửa cộng khí thải, khi không có ngoại lực, cho</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>trong đó ${tex.inline(String.raw`\dot m_e`)} là tốc độ khí thải thoát ra. Vế phải là <b>lực đẩy</b>: nó tác dụng như một lực, dù không có gì bên ngoài tên lửa cung cấp nó. Vì ${tex.inline(String.raw`\dot m_e = -dm/dt`)}, tách biến và tích phân từ khối lượng đầy đủ <i>m</i><sub>0</sub> đến khối lượng lúc cháy hết <i>m</i><sub>f</sub>:</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>Với khí thải ở ${M.RK.u} m/s và ba phần tư khối lượng ban đầu là nhiên liệu (tỉ số khối lượng ${M.RK.ratio}), ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)}, trong không gian trống không có trọng lực hay lực cản. Logarit là phần khó của du hành vũ trụ: mỗi lần tăng thêm một <i>u</i> vận tốc cần tỉ số khối lượng nhân thêm <i>e</i> ≈ 2.72, đó là lí do tên lửa vứt bỏ các tầng rỗng. Tên lửa có thể đi nhanh hơn khí thải của chính nó: ở đây nó vượt ${M.RK.u} m/s khi ${g((1 - Math.exp(-1)) * 100, 0)}% khối lượng ban đầu đã mất.</p>
    `,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "Vận tốc từ một logarit",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "Cây gậy, ở đây được giữ yên: quả bóng mới là vật có chuyển động bị xung lượng làm thay đổi.", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `Một quả bóng chày ${M.BAT.m} kg.`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "Lực của gậy tác dụng lên quả bóng theo thời gian. Diện tích dưới đường này là xung lượng.", facts: s => [["F lúc này", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["diện tích tính đến lúc này", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "Vận tốc của quả bóng, tăng thêm J/m khi diện tích tăng dần.", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `Thùng hàng ${M.CR.m} kg trên sàn với μ = ${M.CR.mu}.`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "Lực đẩy tăng 100 N mỗi giây.", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "Ma sát: bằng lực đẩy cho đến khi đạt μmg, rồi giữ ổn định ở μmg khi thùng trượt.", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["trượt từ", `${g(M.T0, 3)} s`]] },
  kImp: { text: "Diện tích giữa lực đẩy và ma sát: xung lượng tổng hợp, bằng động lượng của thùng hàng.", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `Một toa tàu ${M.CPL.m1} kg.`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `Một toa tàu ${M.CPL.m2} kg, đứng yên cho đến khi bị tông.`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "Động lượng của mỗi toa và tổng. Khớp nối chuyển động lượng từ toa này sang toa kia và giữ nguyên tổng.", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "Động năng trước và sau: không bảo toàn khi móc nối.", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `Quả cầu A, ${M.CI.mA} kg.`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `Quả cầu B, ${M.CI.mB} kg.`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "Cả hai vận tốc sau va chạm, với mọi e từ 0 (dẻo) đến 1 (đàn hồi). Các chấm đánh dấu e = 0.5.", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "Đường va chạm, n: đi qua cả hai tâm tại điểm tiếp xúc. Lực tiếp xúc chỉ tác dụng dọc theo nó.", facts: () => [["góc so với quỹ đạo của A", `${M.OB.deg}°`]] },
  qA: { text: "Đĩa A: thành phần t của nó không đổi; thành phần n giảm do va chạm.", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "Đĩa B bay ra dọc theo n: nó chỉ chịu lực dọc theo n.", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "Vận tốc của A, tách thành thành phần dọc và vuông góc với đường va chạm.", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "Lỗ, O. Sợi dây kéo về phía nó, nên dây không có mômen đối với nó.", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `Một quả bóng ${M.ST.m} kg trượt trên mặt bàn nhẵn.`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "Vận tốc, ở đây luôn vuông góc với sợi dây. r v không đổi, nên v tăng khi r giảm.", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "Lực căng của sợi dây, mv²/r hướng về lỗ. Nó sinh công khi dây được kéo vào.", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `Một tên lửa có khí thải thoát ra với vận tốc ${M.RK.u} m/s so với nó. Ba phần tư khối lượng ban đầu là nhiên liệu.`, facts: s => [["khối lượng còn lại", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "Lực đẩy: tốc độ khí thải thoát ra nhân với vận tốc tương đối của nó.", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "Vận tốc theo nhiên liệu đã đốt: v = u ln(m₀/m). Nó tăng nhanh hơn khi tên lửa nhẹ đi.", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["lúc cháy hết", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
