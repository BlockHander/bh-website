// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Phân tích thứ nguyên và dòng chảy trong ống ", sub: "chảy tầng hay chảy rối ",
    body: `
      <p class="lede">Năm 1883, Osborne Reynolds cho nước chảy từ một bể qua một ống thủy tinh và đưa một vệt thuốc nhuộm mảnh vào đó. Ở tốc độ thấp, vệt thuốc chạy thẳng xuống ống như một sợi chỉ. Nhanh hơn, nó dao động. Nhanh hơn nữa, nó vỡ ra và cả ống chuyển sang màu thuốc nhuộm.</p>
      <p>Ông thấy rằng điều quyết định không chỉ là tốc độ mà là một nhóm không thứ nguyên, ngày nay gọi là <b>số Reynolds</b>:</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>tỉ số giữa lực quán tính và lực nhớt. Trong một ống tròn, dòng chảy thường là</p>
      <ul>
        <li><b>chảy tầng</b> dưới Re ≈ ${big(M.DYE.lam)}: các lớp êm trượt qua nhau;</li>
        <li><b>chuyển tiếp</b> từ ${big(M.DYE.lam)} đến ${big(M.DYE.turb)}: những đợt chảy rối đến rồi đi;</li>
        <li><b>chảy rối</b> trên Re ≈ ${big(M.DYE.turb)}: các xoáy hỗn loạn trộn lẫn mọi thứ.</li>
      </ul>
      <p>Với nước trong ống ${f(M.DYE.D * 100, 0)} cm này, Re = ${big(M.DYE.lam)} chỉ ở ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s. Hầu như mọi dòng nước và không khí trong kỹ thuật đều là chảy rối.</p> `,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "Thí nghiệm thuốc nhuộm của Reynolds ",
  },
  {
    kicker: '6.1', title: "Phân tích thứ nguyên ", sub: "định lý Pi Buckingham ",
    body: `
      <p class="lede">Độ giảm áp suất dọc theo một ống phụ thuộc vào sáu thứ: đường kính <i>D</i>, chiều dài ℓ, độ nhám thành ống ε, tốc độ trung bình <i>V</i>, và ρ và μ của chất lưu. Khảo sát Δ<i>p</i> theo cả sáu bằng thực nghiệm sẽ cần hàng triệu lần chạy.</p>
      <p><b>Định lý Pi Buckingham</b> rút gọn điều đó. Một phương trình giữa <i>k</i> biến được xây dựng từ <i>r</i> thứ nguyên cơ bản có thể được viết lại giữa <i>k</i> − <i>r</i> nhóm không thứ nguyên. Ở đây <i>k</i> = ${M.PI.vars} (Δ<i>p</i> và sáu biến kia) và <i>r</i> = ${M.PI.dims} (khối lượng, chiều dài, thời gian), nên có ${M.piGroups()} nhóm:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻² "], ["D, ℓ, ε ", 'L'], ['V', "L T⁻¹ "], ['ρ', "M L⁻³ "], ['μ', "M L⁻¹ T⁻¹ "]])}
      <p>Để tìm một nhóm, chọn <i>r</i> biến lặp lại (ở đây ρ, <i>V</i>, <i>D</i>) và nhân mỗi biến còn lại với các lũy thừa của chúng cho đến khi mọi thứ nguyên triệt tiêu. Δ<i>p</i> trở thành Δ<i>p</i>/ρ<i>V</i>², μ trở thành Re, và các chiều dài trở thành các tỉ số. Và vì Δ<i>p</i> phải tăng tỉ lệ với ℓ trong một ống dài, điều này rút về một hàm của hai nhóm: hệ số ma sát <i>f</i>(Re, ε/<i>D</i>), mà phần còn lại của chương sẽ tìm.</p> `,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "Một ống và những gì Δp phụ thuộc vào ",
  },
  {
    kicker: '6.2', title: "Mô hình và sự đồng dạng ", sub: "thử một con tàu trong bể ",
    body: `
      <p class="lede">Các nhóm không thứ nguyên là điều làm cho thử nghiệm mô hình khả thi. Nếu mọi nhóm Pi của mô hình bằng của nguyên mẫu, kết quả của nó phóng đại lên đúng: <b>đồng dạng</b>. Điều đó cần cùng hình dạng (đồng dạng hình học) và cùng các số không thứ nguyên.</p>
      <p>Với một con tàu, sóng nó tạo ra là quan trọng nhất, và chúng được chi phối bởi <b>số Froude</b>, tỉ số giữa quán tính và trọng lực:</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>Một con tàu ${S.L} m ở ${S.V} m/s có Fr = ${f(M.Fr(S.V, S.L), 3)}. Một mô hình tỉ lệ 1:${S.scale}, dài ${f(M.modelL(), 0)} m, khớp với nó ở <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s. Vẽ cùng kích thước, hai cái tạo cùng một hình sóng: các sóng dài ${f(M.waveL(S.V), 0)} m và ${f(M.waveL(M.modelVFr()), 1)} m, theo cùng một tỉ lệ, 1:${S.scale}.</p>
      <p>Nhưng các số Reynolds không khớp: ${sci(M.shipRe(), 1)} cho con tàu, ${sci(M.modelRe(), 1)} cho mô hình. Để khớp Re trong nước, mô hình cần chạy ở ${f(M.modelVRe(), 0)} m/s. Không thể thỏa cả hai cùng lúc, nên các kỹ sư đóng tàu khớp Fr và hiệu chỉnh lực cản ma sát riêng. Hầu hết các thử nghiệm mô hình chấp nhận một sự thỏa hiệp như vậy.</p> `,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "Một con tàu và mô hình của nó, vẽ cùng kích thước ",
  },
  {
    kicker: '6.3', title: "Vùng đầu vào ", sub: "cho đến khi dòng chảy phát triển đầy đủ ",
    body: `
      <p class="lede">Nước vào một ống từ một bể với tốc độ gần như đều trên toàn tiết diện. Ở thành ống nó phải dừng lại (không trượt), nên một <b>lớp biên</b> chất lưu bị chậm lại phát triển vào trong từ thành. Lõi chảy nhanh lên để giữ <i>Q</i> không đổi.</p>
      <p>Nơi các lớp biên gặp nhau ở giữa, profil thôi thay đổi: dòng chảy <b>phát triển đầy đủ</b>. Khoảng cách cần thiết, <b>chiều dài đầu vào</b>, phụ thuộc vào Re:</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re ", 'flow', "ℓ_e / D "], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>Một đầu vào chảy tầng có thể dài hơn một trăm lần đường kính. Một đầu vào chảy rối dài từ 20 đến 45 lần đường kính, và hầu như không tăng theo Re. Sau nó, trong một ống thẳng, profil và gradien áp suất giữ nguyên: trường hợp mà các trang sau giải.</p> `,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "Dòng chảy phát triển từ đầu vào của ống ",
  },
  {
    kicker: '6.4', title: "Dòng chảy tầng trong ống ", sub: "Hagen–Poiseuille ",
    body: `
      <p class="lede">Trong dòng chảy tầng phát triển đầy đủ, mỗi lớp trượt với tốc độ không đổi riêng của nó. Cân bằng áp suất lên một hình trụ chất lưu với ứng suất trượt trên mặt bên của nó, và profil là một parabol:</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>Tâm chuyển động với tốc độ gấp đôi tốc độ trung bình. Lấy tích phân cho lưu lượng, định luật <b>Hagen–Poiseuille</b>, và cùng với nó là hệ số ma sát:</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> tỉ lệ với <i>D</i>⁴: giảm đường kính ống đi một nửa và, với cùng độ giảm áp suất, lưu lượng chỉ còn một phần mười sáu. Đó là lý do động mạch bị hẹp quan trọng đến vậy.</p>
      <p>Dầu SAE 30 ở ${P.V} m/s qua một ống ${f(P.D * 100, 0)} cm dài ${P.L} m: Re = ${f(M.poiRe(), 1)}, chảy tầng. Khi đó <i>f</i> = 64/Re = ${f(M.poiF(), 3)} và Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa, hay tổn thất cột áp ${f(M.poiHL(), 1)} m dầu.</p> `,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "Dòng chảy tầng trong một ống ",
  },
  {
    kicker: '6.5', title: "Dòng chảy rối trong ống ", sub: "phương trình Darcy–Weisbach ",
    body: `
      <p class="lede">Trong dòng chảy rối, các xoáy mang chất lưu nhanh về phía thành và chất lưu chậm ra xa thành. Lấy trung bình theo thời gian, profil phẳng hơn nhiều so với một parabol, với một chỗ giảm dốc trong một lớp mỏng ở thành. Một mô hình xấp xỉ tốt là định luật lũy thừa một phần bảy, <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>, có tốc độ ở tâm chỉ bằng ${f(M.uTurb(0), 2)} <i>V</i>.</p>
      <p>Gradien dốc ở thành nghĩa là ứng suất trượt cao và tổn thất cao. Dù ở chế độ nào, tổn thất cột áp trong một ống thẳng được viết bằng <b>hệ số ma sát Darcy</b> <i>f</i>:</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>Nước ở ${T.V} m/s trong một ống thép thương phẩm ${f(T.D * 100, 0)} cm (ε = ${f(T.eps * 1000, 3)} mm): Re = ${big(M.turbRe(), 0)}, ε/<i>D</i> = ${sci(T.eps / T.D, 1)}, và phương trình Colebrook (trang sau) cho <i>f</i> = ${f(M.turbF(), 4)}. Trên ${T.L} m,</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>độ giảm áp suất ${f(M.turbDp() / 1000, 1)} kPa. Trong dòng chảy rối, <i>h<sub>L</sub></i> tăng gần như theo <i>V</i>²; trong dòng chảy tầng, chỉ theo <i>V</i>.</p> `,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "Dòng chảy rối trong một ống ",
  },
  {
    kicker: '6.6', title: "Biểu đồ Moody ", sub: "hệ số ma sát từ Re và độ nhám ",
    body: `
      <p class="lede">Với dòng chảy rối không có công thức chính xác cho <i>f</i>. Công thức khớp chuẩn với các thí nghiệm, của Colebrook (1939), là</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>Nó có <i>f</i> ở cả hai vế, nên được giải bằng lặp, hoặc đọc từ đồ thị của nó, <b>biểu đồ Moody</b> (1944). Công thức Haaland cho <i>f</i> trực tiếp, trong khoảng 2%: với ống thép ở 6.5 nó cho ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)} so với ${f(M.turbF(), 4)}.</p>
      <p>Biểu đồ cho thấy ba điều. Ở Re thấp, đường chảy tầng <i>f</i> = 64/Re. Trong dòng chảy rối, mọi đường cong giảm theo Re, trong khi các mấu nhám của thành bị chôn trong lớp nhớt mỏng. Ở Re cao lớp đó mỏng hơn các mấu nhám, và <i>f</i> ổn định ở một hằng số chỉ do ε/<i>D</i> quyết định: dòng chảy <b>nhám hoàn toàn</b>.</p>
      ${rows(['pipe', "ε (mm) "], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))} `,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "Biểu đồ Moody ",
  },
  {
    kicker: '6.7', title: "Tổn thất cục bộ ", sub: "cửa vào, chỗ uốn, van và cửa ra ",
    body: `
      <p class="lede">Mỗi phụ kiện khuấy động dòng chảy và làm hao một ít năng lượng, được viết bằng một <b>hệ số tổn thất</b> <i>K</i> nhân với cột áp vận tốc:</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>Cửa ra mất trọn một cột áp vận tốc: động năng của tia nước bị khuấy tan trong bể. Nước ở ${N.V} m/s (<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m) qua ${N.L} m ống thép ${f(N.D * 100, 0)} cm (<i>f</i> = ${f(M.minorF(), 4)}):</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>Các phụ kiện tốn ${f(M.minorMinor(), 2)} m, ${f(M.minorMinor() / M.minorTotal() * 100, 0)}% tổng. Tổn thất "cục bộ" chỉ nhỏ trong các ống dài; trong một đoạn ngắn đầy phụ kiện, như trong một tòa nhà, chúng có thể chiếm ưu thế. Để trọng lực đẩy được ${f(M.minorQ() * 1000, 1)} L/s ở đây, mặt nước của bể trên phải cao hơn bể dưới ${f(M.minorTotal(), 2)} m.</p> `,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "Một đường ống giữa hai bể ",
  },
];

export const PLATES = {
  glass: { text: "Thiết bị của Reynolds: nước từ một bể tĩnh vào một ống thủy tinh, tốc độ do một van phía hạ lưu đặt. ", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν (nước, 20 °C) ", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "Vệt thuốc nhuộm cho thấy chế độ chảy: một sợi thẳng khi chảy tầng, một sợi lượn sóng khi chuyển tiếp, một đám mây khi chảy rối. ", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re ", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "Mọi thứ mà độ giảm áp suất có thể phụ thuộc vào: D, ℓ và ε của ống; V của dòng chảy; ρ và μ của chất lưu. ", facts: () => [["các biến (kể cả Δp) ", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}: M, L, T `], ["Các nhóm Pi ", `${M.piGroups()}`]] },
  taps: { text: "Hai áp kế ống đo áp cách nhau ℓ: hiệu mực nước của chúng là cột áp mất đi giữa chúng. ", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D) "], ['h_L', "f (ℓ/D) V²/2g "]] },
  ship: { text: `Con tàu cỡ thật, vẽ theo tỉ lệ 1:${f(S.L / 2.4, 0)}. `, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr ", f(M.Fr(S.V, S.L), 3)], ["Re ", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "Mô hình, vẽ theo tỉ lệ 1:2 để khớp với hình vẽ con tàu. Cùng Fr, cùng sóng; nước của nó cũng chạy nhanh hơn √20 lần trong hình vẽ này, nên một đoạn phim về nó được làm chậm √20 lần cho trông đúng. ", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["tốc độ (khớp Fr) ", `${f(M.modelVFr(), 2)} m/s`], ["Re ", sci(M.modelRe(), 1)], ["tốc độ để Re bằng nhau ", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "Một ống được cấp từ một bể: dòng chảy vào với profil phẳng và phát triển dọc theo ống. ", facts: () => [["Re ", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "Mép của các lớp biên (đỏ): bên trong chúng lực cản của thành đã làm dòng chảy chậm lại. Chúng gặp nhau ở chiều dài đầu vào. ", facts: () => [["chảy tầng ℓ_e/D ", "0.06 Re "], ["chảy rối ℓ_e/D ", "4.4 Re^(1/6) "]] },
  profiles: { text: "Các profil vận tốc dọc theo ống (sơ đồ): phẳng ở cửa vào, rồi một lớp chậm lớn dần gần thành, rồi parabol. ", facts: () => [["ở cửa vào ", 'flat'], ["phát triển đầy đủ ", "u_max = 2V "]] },
  lpipe: { text: "Dầu SAE 30 trong một ống 2 cm: đủ nhớt để giữ chảy tầng. ", facts: () => [["Re ", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["Δp trên 10 m ", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "Parabol: bằng không ở thành, gấp đôi giá trị trung bình ở tâm. ", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "Một tấm thuốc nhuộm phẳng, được profil parabol mang đi: tâm lao lên trước, mép đứng yên. ", facts: () => [["f = 64/Re ", f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m dầu `]] },
  tpipe: { text: "Nước ở 2 m/s trong một ống thép thương phẩm 10 cm: chắc chắn là chảy rối. ", facts: () => [["Re ", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "Profil chảy rối trung bình theo thời gian (xanh), phẳng hơn parabol chảy tầng (xám) có cùng tốc độ trung bình. ", facts: () => [["u_max / V (định luật 1/7) ", f(M.uTurb(0), 3)], ["u_max / V (chảy tầng) ", '2']] },
  ghost: { text: "Parabol chảy tầng với cùng tốc độ trung bình, để so sánh. ", facts: () => [["u_max / V ", '2']] },
  tdye: { text: "Một tấm thuốc nhuộm trong dòng chảy rối: bị cuốn đi gần như phẳng, mép của nó bị xoáy xé rách và trộn khắp ống. ", facts: () => [["h_L trên 100 m ", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "f theo Re (thang log) cho ống nhẵn và cho ε/D từ 0.0001 đến 0.05, theo Colebrook; đường chảy tầng ở bên trái. ", facts: () => [["nhẵn, Re = 10⁵ ", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001, Re = 10⁶ ", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05, nhám hoàn toàn ", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "Một ống với ε/D = 0.001: lúc đầu chảy tầng, sau đó chảy rối, f giảm cho đến khi dòng chảy nhám hoàn toàn. ", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re ", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "Hiệu của hai mặt nước là tổng cột áp mất đi giữa chúng. ", facts: () => [["Δz ", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "Một cửa vào sắc cạnh (K = 0.5), hai cút (0.3 mỗi cái), một van cổng mở (0.15) và cửa ra (1.0). ", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["tổn thất cục bộ ", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "EGL hạ bậc tại mỗi phụ kiện và dốc xuống dọc theo ống do ma sát (vẽ ở tỉ lệ 0.6). ", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};
