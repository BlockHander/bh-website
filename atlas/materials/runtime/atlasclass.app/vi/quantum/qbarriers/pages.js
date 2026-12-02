// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "Chương 4", title: "Tán xạ và hiệu ứng đường hầm", sub: "bó sóng tự do, bậc thế và hàng rào thế",
    body: `
      <p class="lede">Lăn một quả bóng lên một ngọn đồi quá cao so với nó thì lần nào bóng cũng lăn ngược lại. Bắn một electron vào hàng rào năng lượng quá cao so với nó thì đôi khi vẫn tìm thấy electron ở phía bên kia. Không có gì đẩy nó qua; sóng của nó chưa bao giờ dừng lại ở bức tường.</p>
      <p>Hình cho thấy sóng đó: đến từ bên trái, phần lớn bị phản xạ, tắt dần theo hàm mũ bên trong hàng rào, rồi đi ra bên phải nhỏ hơn nhưng vẫn nguyên vẹn. Xác suất vượt qua là tỉ số các biên độ bình phương, gọi là <b>hệ số truyền qua</b> <i>T</i>.</p>
      <p>Chương này xét các hạt không liên kết: bó sóng chuyển động và lan rộng thế nào, một bậc thế làm gì, hàng rào thế bị xuyên qua ra sao, và hai điều mà hiệu ứng đường hầm giải thích: kính hiển vi nhìn thấy từng nguyên tử và sự phân rã của các hạt nhân nặng.</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "Một sóng đi qua bức tường",
  },
  {
    kicker: '4.1', title: "Hạt tự do", sub: "bó sóng, vận tốc nhóm và sự lan rộng",
    body: `
      <p class="lede">Với <i>V</i> = 0, các trạng thái dừng là sóng phẳng <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>. Không sóng nào chuẩn hóa được, nên không sóng nào là một hạt thực. Một hạt là một <b>bó sóng</b>, tức chồng chất trên một khoảng giá trị của <i>k</i>:</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>Cả bó sóng chuyển động với <b>vận tốc nhóm</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>, đúng bằng tốc độ cổ điển. Các đỉnh sóng của nó đi với vận tốc pha ω/<i>k</i>, bằng một nửa, nên chúng trôi lùi qua bó sóng (chấm xanh so với chấm đỏ).</p>
      <p>Vì mỗi <i>k</i> chuyển động với tốc độ riêng, bó sóng lan rộng ra. Một hàm Gauss có bề rộng ban đầu σ rộng ra theo</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>và bề rộng tăng gấp đôi sau thời gian 2<i>m</i>σ<sup>2</sup>√3/ħ. Ban đầu càng hẹp thì phân bố động lượng càng rộng và bó sóng lan càng nhanh: nguyên lý bất định đang chuyển động.</p>
      <p><b>Ví dụ.</b> Một electron định vị trong khoảng σ = ${M.EL.s} nm: 2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s, chỉ bằng một phần của femto giây. Một hạt cườm ${M.BALL.m * 1000} g định vị trong 1 μm: ${sci(M.BALL_TSTAR)} s, khoảng ${sci(M.BALL_TSTAR / M.YEAR, 0)} năm, nên các vật thường ngày vẫn đứng yên.</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "Một bó sóng chuyển động và lan rộng",
  },
  {
    kicker: '4.2', title: "Một bậc thế", sub: "phản xạ ở nơi quả bóng sẽ đi qua",
    body: `
      <p class="lede">Một hạt gặp một bậc thế: <i>V</i> = 0 với <i>x</i> &lt; 0, <i>V</i> = <i>V</i><sub>0</sub> với <i>x</i> &gt; 0. Viết trạng thái dừng thành một sóng tới, một sóng phản xạ và một sóng truyền qua, rồi khớp ψ và ψ′ tại bậc thế.</p>
      <p><b>Phía trên bậc thế</b> (<i>E</i> &gt; <i>V</i><sub>0</sub>), số sóng giảm từ <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ xuống <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ, và một phần sóng bị phản xạ:</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>Một hạt cổ điển có thừa năng lượng thì luôn đi qua. Với <i>E</i> = 2<i>V</i><sub>0</sub>, <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2 và <i>R</i> = ${M.STEP_R.toFixed(4)}: khoảng 3% bị bật ngược lại. Ở nơi sóng phản xạ chồng lên sóng tới, |ψ|<sup>2</sup> gợn sóng.</p>
      <p><b>Phía dưới bậc thế</b> (<i>E</i> &lt; <i>V</i><sub>0</sub>), toàn bộ bị phản xạ, <i>R</i> = 1, nhưng sóng vẫn đi vào bậc thế dưới dạng <i>e</i><sup>−κ<i>x</i></sup> với κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ. Với một electron thấp hơn đỉnh 1 eV, độ sâu xuyên thấu là 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm. Phía trước bậc thế, sóng tới và sóng phản xạ tạo thành sóng dừng.</p>
      <p>Ở đây <i>T</i> không phải là |<i>t</i>|<sup>2</sup>: nó là tỉ số của các dòng xác suất, có chứa các tốc độ, nên <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>. Khi phía bên kia có cùng thế năng, như với hàng rào thế, các tốc độ bằng nhau và <i>T</i> = |<i>t</i>|<sup>2</sup>.</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "Phía trên bậc thế và phía dưới nó",
  },
  {
    kicker: '4.3', title: "Hiệu ứng đường hầm", sub: "xuyên qua hàng rào quá cao để trèo qua",
    body: `
      <p class="lede">Bây giờ xét một hàng rào thế cao <i>V</i><sub>0</sub> và rộng <i>a</i>, với <i>E</i> &lt; <i>V</i><sub>0</sub>. Bên trong nó ψ là tổ hợp của <i>e</i><sup>κ<i>x</i></sup> và <i>e</i><sup>−κ<i>x</i></sup>, và phần đến được bức tường phía xa sinh ra một sóng truyền qua. Khớp tại cả hai bức tường cho kết quả chính xác</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>và xấp xỉ này đúng khi κ<i>a</i> ≫ 1. Hàm mũ quyết định tất cả: <i>T</i> giảm đi <i>e</i><sup>−2</sup> mỗi khi hàng rào dày thêm một độ sâu xuyên thấu (đường cong bên dưới hình).</p>
      <p><b>Ví dụ.</b> Một electron có ${M.EB.E} eV gặp hàng rào ${M.EB.V0} eV: κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>.</p>
      <table class="data">
        <tr><th>bề rộng</th><th><i>T</i> chính xác</th><th>xấp xỉ</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>Tăng gấp đôi bề rộng làm <i>T</i> giảm khoảng ${f(M.EB_T05 / M.EB_T10, 0)} lần. Một proton ở cùng chỗ đó có κ lớn hơn √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43 lần, và <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup> với 0.5 nm: hiệu ứng đường hầm dành cho các hạt nhẹ và hàng rào mỏng.</p>
      <p>Năng lượng được bảo toàn xuyên suốt: sóng truyền qua có cùng năng lượng với sóng tới, chỉ là đến được ít hơn. Hiệu ứng đường hầm đơn giản là điều mà sóng làm tại một hàng rào.</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "Hàng rào càng dày, càng ít sóng xuyên qua, theo hàm mũ",
  },
  {
    kicker: '4.4', title: "Kính hiển vi quét chui hầm", sub: "nhìn thấy nguyên tử bằng dòng chui hầm",
    body: `
      <p class="lede">Năm 1981, Gerd Binnig và Heinrich Rohrer, ở IBM tại Zürich, giữ một đầu kim loại nhọn cách bề mặt dẫn điện vài phần mười nanômét và đặt vào một hiệu điện thế nhỏ. Các electron chui hầm qua khe chân không, một hàng rào cao cỡ một công thoát, và dòng điện biến thiên theo <i>e</i><sup>−2κ<i>d</i></sup> với khe hở <i>d</i>.</p>
      <p>Với công thoát φ ≈ ${M.STM.phi} eV, κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>, nên</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>Đưa đầu kim lại gần thêm 0.1 nm, khoảng một phần ba bề rộng của một nguyên tử, dòng điện tăng gần chín lần. Độ nhạy đó chính là mấu chốt. Một vòng hồi tiếp nâng và hạ đầu kim để giữ dòng điện không đổi khi quét, và độ cao của đầu kim, ghi theo từng dòng, là bản đồ bề mặt từng nguyên tử một (đường màu đỏ).</p>
      <p>Vì gần như toàn bộ dòng điện chạy qua một nguyên tử duy nhất ở tận cùng đầu kim, độ phân giải mịn hơn nhiều so với chính đầu kim. Binnig và Rohrer cùng nhận giải Nobel Vật lý năm 1986 nhờ phát minh này. Đầu kim còn có thể đẩy từng nguyên tử: năm 1989 một nhóm ở IBM đã xếp thành chữ “IBM” bằng 35 nguyên tử xenon.</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "Một đầu kim cảm nhận được nguyên tử",
  },
  {
    kicker: '4.5', title: "Phân rã alpha", sub: "Lời giải thích của Gamow",
    body: `
      <p class="lede">Một hạt alpha (hai proton và hai nơtron) bên trong hạt nhân nặng bị giữ bởi lực mạnh, như trong một giếng rộng vài femtômét. Bên ngoài, phần hạt nhân còn lại đẩy nó bằng lực Coulomb, tạo thành một hàng rào cao hơn năng lượng của hạt alpha nhiều MeV.</p>
      <p>Theo cổ điển thì hạt alpha không bao giờ thoát ra được. Năm 1928, George Gamow, và độc lập với ông là Ronald Gurney và Edward Condon, coi nó là một sóng dội qua lại trong hạt nhân, mỗi lần dội có một xác suất rất nhỏ chui hầm ra ngoài. Xác suất đó là <i>e</i><sup>−2γ</sup> với γ = ∫κ <i>dr</i> qua hàng rào, và κ phụ thuộc vào việc năng lượng thấp hơn đỉnh hàng rào bao nhiêu.</p>
      <p>Một thay đổi nhỏ về năng lượng làm đổi độ dày của hàng rào, và hàm mũ biến điều đó thành sự thay đổi khổng lồ về thời gian sống:</p>
      <table class="data">
        <tr><th>hạt nhân</th><th>năng lượng alpha</th><th>chu kỳ bán rã</th></tr>
        <tr><td>poloni-212</td><td>${M.PO.E} MeV</td><td>khoảng ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>urani-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} năm</td></tr>
      </table>
      <p>Năng lượng gấp đôi, và chu kỳ bán rã ngắn hơn khoảng ${sci(M.ALPHA_RATIO, 0)} lần. Quy tắc Geiger–Nuttall, tìm ra từ số liệu năm 1911 (logarit của chu kỳ bán rã giảm mạnh khi năng lượng alpha tăng), đã chờ 17 năm để có lời giải thích này.</p>
      <p>Chính hiệu ứng đường hầm đó, chạy theo chiều ngược lại, là cách Mặt Trời tỏa sáng: các proton trong lõi của nó không đủ năng lượng để trèo qua hàng rào Coulomb của nhau, và chỉ hợp hạch được nhờ chui hầm qua nó.</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "Một hạt alpha rò qua hàng rào Coulomb",
  },
];

export const PLATES = {
  dens: { text: "Mật độ xác suất của một bó sóng tự do: nó đi với tốc độ cổ điển và lan rộng dần khi đi.", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "Phần thực của ψ: các đỉnh sóng bên trong bó sóng. Chúng ngắn hơn ở phía trước, nơi các thành phần nhanh hơn tụ lại.", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "Đỏ: tâm của bó sóng, chuyển động với vận tốc nhóm ħk/m. Xanh: một đỉnh sóng, chuyển động với vận tốc pha ħk/2m, nên nó trượt lùi qua bó sóng.", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "Bề rộng của bó sóng, tăng theo σ√(1 + (ħt/2mσ²)²).", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["σ tại t = 0", `${M.FREE.s}`]] },
  above: { text: "Một sóng có năng lượng gấp đôi chiều cao của bậc thế. Phần lớn đi tiếp, chậm hơn (bước sóng dài hơn); khoảng 3% bị phản xạ, và sự chồng chập làm |ψ|² gợn sóng.", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "Một sóng có năng lượng bằng một nửa chiều cao của bậc thế. Toàn bộ bị phản xạ, tạo thành sóng dừng, nhưng ψ vẫn thấm vào bậc thế thành một đuôi tắt dần.", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "Một hàng rào thế chữ nhật cao gấp đôi năng lượng của hạt, với bề rộng thay đổi.", facts: s => [["bề rộng a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "Trạng thái tán xạ dừng, phần thực của nó quay theo thời gian: sóng tới cộng sóng phản xạ ở bên trái, một tổ hợp tắt dần ở bên trong, một sóng truyền qua nhỏ hơn ở bên phải.", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²: gợn sóng ở bên trái nơi sóng tới và sóng phản xạ giao thoa, giảm dần qua hàng rào, phẳng ở bên phải nơi chỉ có một sóng truyền đi.", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "Hệ số truyền qua chính xác theo bề rộng hàng rào, với E = V₀/2. Mỗi đơn vị bề rộng thêm vào làm nó giảm khoảng e^(−2κ) lần.", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "Một bề mặt dẫn điện: một hàng nguyên tử, mỗi nguyên tử là một chỗ gồ lên trong mật độ electron.", facts: () => [["công thoát", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "Một đầu kim loại nhọn, tận cùng bằng một nguyên tử duy nhất, giữ cách bề mặt vài phần mười nanômét.", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "Các electron chui hầm qua khe chân không. Dòng điện giảm theo e^(−2κd): gần chín lần cho mỗi 0.1 nm.", facts: () => [["mỗi 0.1 nm", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "Độ cao của đầu kim khi mạch hồi tiếp giữ dòng điện không đổi: một mặt cắt của các nguyên tử.", facts: s => [["đầu kim ở", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "Thế năng của hạt alpha: một giếng sâu bên trong hạt nhân (lực mạnh) và, bên ngoài, một hàng rào Coulomb giảm theo 1/r.", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "Năng lượng của hạt alpha: thấp hơn đỉnh hàng rào, nên theo cổ điển nó bị giam.", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "Sóng của hạt alpha, vẽ theo sơ đồ: dao động bên trong, tắt dần qua hàng rào, đi ra thành một sóng nhỏ.", facts: () => [["thoát ra mỗi lần dội", "e^(−2∫κ dr)"]] },
};
