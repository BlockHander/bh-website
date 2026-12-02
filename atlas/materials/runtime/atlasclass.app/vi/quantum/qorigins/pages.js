// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Ý tưởng lượng tử", sub: "năng lượng theo từng phần rời rạc, hạt như sóng",
    body: `
      <p class="lede">Bắn các electron vào hai khe, từng hạt một. Mỗi hạt rơi vào một điểm duy nhất, đúng như một hạt phải thế. Nhưng sau hàng nghìn hạt, các điểm chồng lên nhau thành các vạch: hình giao thoa của một sóng đã đi qua cả hai khe cùng lúc.</p>
      <p>Không bức tranh nào trong đời sống thường ngày khớp với điều đó. Vật lý cổ điển chia thế giới thành các hạt, có vị trí, và các sóng, lan ra và giao thoa. Từ năm 1900 đến 1927, một loạt thí nghiệm cho thấy ánh sáng và vật chất đều là cả hai, và cũng không phải cái nào: chúng truyền đi như sóng và được phát hiện như hạt.</p>
      <p>Chương này theo dõi loạt thí nghiệm đó: các phần năng lượng của Planck, các photon của Einstein, sóng vật chất của de Broglie, hai khe buộc ta phải cộng các <i>biên độ</i> chứ không phải các xác suất, và nguyên lý bất định đi kèm khi mô tả một hạt bằng một sóng.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Các electron, từng hạt một, tạo nên các vạch",
  },
  {
    kicker: '1.1', title: "Lượng tử của Planck", sub: "phổ vật đen và E = nhf",
    body: `
      <p class="lede">Một vật nóng phát sáng với một phổ chỉ phụ thuộc vào nhiệt độ của nó. Khoảng năm 1900, vật lý cổ điển không thể tạo ra đường cong đó.</p>
      <p>Coi bức xạ trong một hốc nóng là các sóng dừng, hay các mode. Số mode trên một đơn vị bước sóng tăng theo 1/λ<sup>4</sup>, và thống kê cổ điển cho mỗi mode một năng lượng trung bình <i>kT</i>. Gộp lại chúng cho <b>định luật Rayleigh–Jeans</b>, khớp ở bước sóng dài và tăng đến vô cùng ở bước sóng ngắn, gọi là “thảm họa tử ngoại” (màu xanh trong hình).</p>
      <p>Năm 1900, Max Planck tìm ra đường cong khớp (màu đỏ) bằng cách giả sử một mode tần số <i>f</i> chỉ có thể chứa năng lượng theo từng phần nguyên:</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>Gán cho mỗi <i>n</i> trọng số là thừa số Boltzmann <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup>, năng lượng trung bình của mode trở thành</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>Với <i>f</i> thấp, các phần năng lượng nhỏ so với <i>kT</i> và ⟨<i>E</i>⟩ → <i>kT</i>, đáp số cổ điển. Với <i>f</i> cao, một phần năng lượng tốn nhiều hơn mức nhiệt thường cung cấp được, nên mode gần như trống và đường cong đi xuống.</p>
      <p><b>Ví dụ.</b> Bề mặt Mặt Trời ở khoảng ${M.SUN.T} K. Lấy mode ở ${M.SUN.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>Vật lý cổ điển sẽ cho mode đó ${M.SUN_KT.toFixed(2)} eV, quá nhiều khoảng ${f(M.SUN_RATIO, 0)} lần. Đỉnh nằm ở λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm (định luật Wien, <i>b</i> = ${sci(M.WIEN, 3)} m·K), ở giữa dải nhìn thấy.</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s là <b>hằng số Planck</b>. Từ năm 2019 nó là giá trị chính xác theo định nghĩa: kilôgam nay được định nghĩa từ nó.</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "Đường cong Planck, và đường cổ điển",
  },
  {
    kicker: '1.2', title: "Các photon", sub: "ánh sáng bị hấp thụ từng lượng tử một",
    body: `
      <p class="lede">Năm 1905, Einstein đi xa hơn Planck: chính ánh sáng cũng đến theo từng lượng tử, về sau gọi là <b>photon</b>, mỗi photon có</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p><b>Hiệu ứng quang điện</b> cho thấy điều đó. Ánh sáng chỉ giải phóng electron khỏi kim loại khi trên một tần số ngưỡng, dù sáng đến đâu; trên ngưỡng, năng lượng của các electron nhanh nhất tăng theo tần số chứ không theo độ sáng. Một photon đưa toàn bộ năng lượng của nó cho một electron, electron này cần <b>công thoát</b> φ để thoát ra:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Ví dụ.</b> Một kim loại có φ = ${eV(M.PE.phi)} trong ánh sáng ${M.PE.lam} nm: <i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}, nên <i>K</i><sub>max</sub> = ${eV(M.PE_K)} và các electron nhanh nhất bay ra với ${sci(M.PE_V)} m/s. Ngưỡng là <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz, hay λ = ${f(M.PE_LAM0, 0)} nm. Các phép đo của Millikan (1916) xác nhận độ dốc của đường thẳng là <i>h</i>, với mọi kim loại.</p>
      <p>Photon cũng mang động lượng. Compton (1923) cho tia X tán xạ trên các electron và thấy bước sóng tán xạ dài hơn một lượng</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>đúng bằng điều mà một va chạm giữa các viên bi-a cho ra khi photon mang <i>p</i> = <i>h</i>/λ. Tại θ = ${M.CO.th}° độ dịch là ${M.CO_SHIFT.toFixed(2)} pm: lớn với tia X 0.07 nm, không đáng kể với ánh sáng 500 nm.</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Dưới tần số giới hạn thì không có electron nào",
  },
  {
    kicker: '1.3', title: "Sóng vật chất", sub: "λ = h/p cũng đúng với electron",
    body: `
      <p class="lede">Năm 1924, Louis de Broglie đề xuất điều ngược lại: nếu sóng ánh sáng mang động lượng <i>p</i> = <i>h</i>/λ, thì một hạt có động lượng <i>p</i> có bước sóng</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Một electron được tăng tốc từ trạng thái nghỉ qua hiệu điện thế <i>V</i> có <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>), nên λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm (<i>V</i> tính bằng vôn).</p>
      <p>Năm 1927, Clinton Davisson và Lester Germer, ở Bell Labs, bắn các electron ${M.DG.V} eV vào một tinh thể niken và đếm chúng ở từng góc. Số đếm cực đại ở ${M.DG.th}°. Các hàng nguyên tử niken trên bề mặt cách nhau ${M.DG.d} nm, và một cách tử có khoảng cách <i>d</i> cho cực đại bậc nhất tại <i>d</i> sin θ = λ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>Chúng khớp nhau đến ${f(100 * M.DG_ERR, 1)}%. Cùng năm đó, G. P. Thomson cho các electron đi qua các màng kim loại mỏng và thấy các vòng nhiễu xạ. Davisson và Thomson cùng nhận giải Nobel năm 1937.</p>
      <p>Tại sao ta không thấy điều đó trong đời sống hằng ngày? Một quả bóng chày ${M.BALL.m} kg ở ${M.BALL.v} m/s có λ = ${sci(M.BALL_LAM)} m, nhỏ hơn một proton cỡ 10<sup>19</sup> lần. Hiệu ứng sóng chỉ quan trọng khi λ so sánh được với kích thước các vật xung quanh: với electron trong nguyên tử, chúng là tất cả.</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "Các electron nhiễu xạ trên một tinh thể",
  },
  {
    kicker: '1.4', title: "Hai khe, một electron", sub: "cộng các biên độ, rồi bình phương",
    body: `
      <p class="lede">Bắn các electron vào hai khe chậm đến mức trong thiết bị chỉ có một electron tại mỗi thời điểm. Mỗi electron rơi vào một điểm. Vậy mà các điểm tạo thành các vân sáng và tối. Claus Jönsson lần đầu làm điều này với electron qua các khe thật năm 1961; năm 1989, một nhóm của Hitachi do Akira Tonomura dẫn đầu đã ghi lại các vân hình thành từng electron một.</p>
      <p>Nếu mỗi electron đi qua khe này hoặc khe kia, hình sẽ là tổng của hai hình một khe, |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>, không có vân tối (màu xanh). Thay vào đó, cơ học lượng tử gán cho mỗi đường đi một <b>biên độ</b>, một số phức, cộng các biên độ, và chỉ sau đó mới bình phương:</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>Số hạng cuối là sự giao thoa: ở nơi hai biên độ đến lệch pha, nó triệt tiêu các số hạng kia, và không electron nào rơi vào đó.</p>
      <p><b>Ví dụ.</b> Các electron ${M.SL.V} eV có λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm. Với các khe cách nhau ${f(M.SL.d * 1e6, 1)} μm và màn cách ${f(M.SL.D, 1)} m, các vân sáng cách nhau</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>Đặt một máy dò ở các khe để biết mỗi electron đi theo đường nào, và các vân biến mất: hình trở thành |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>. Biết đường đi loại một biên độ ra khỏi tổng.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Biên độ thì cộng; xác suất thì không",
  },
  {
    kicker: '1.5', title: "Nguyên lý bất định", sub: "một bó sóng hẹp cần nhiều bước sóng",
    body: `
      <p class="lede">Một sóng đơn với số sóng <i>k</i> có động lượng chính xác <i>p</i> = ħ<i>k</i> (ħ = <i>h</i>/2π) và trải ra khắp không gian. Để tạo một hạt ở một nơi nào đó, cộng các sóng có <i>k</i> khác nhau: chúng tăng cường nhau ở một vùng và triệt tiêu ở nơi khác, tạo thành một <b>bó sóng</b>.</p>
      <p>Bó sóng càng hẹp thì khoảng <i>k</i> nó cần càng rộng (hình ép và thả lỏng một bó sóng). Với bó sóng Gauss, tích của hai độ rộng (độ lệch chuẩn) bằng đúng ½: σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½. Mọi dạng khác đều cho kết quả tệ hơn. Vì <i>p</i> = ħ<i>k</i>, đây là <b>nguyên lý bất định</b> của Heisenberg (1927; Kennard chứng minh đúng dạng này cùng năm):</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>Đó không phải là giới hạn của các dụng cụ của chúng ta. Một hạt có vị trí xác định và động lượng xác định không tồn tại, cũng như một sóng không thể có một bước sóng duy nhất và ở một nơi.</p>
      <p><b>Ví dụ.</b> Một electron bị giữ trong σ<sub><i>x</i></sub> = ${M.UN.dx} nm, cỡ kích thước một nguyên tử:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Riêng việc giam giữ đã tốn cỡ một electron-vôn động năng: thang của hóa học. Đây là lý do electron không thể rơi vào hạt nhân. Ép nó lại gần hơn làm động năng của nó tăng nhanh hơn mức thế năng giảm.</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "Hẹp theo x, rộng theo k",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `Một súng electron: các electron được tăng tốc qua ${M.SL.V} V, bắn chậm đến mức chỉ có một hạt đang trên đường đi.`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "Hai khe. Mỗi khe cho electron một đường đến màn, và mỗi đường có biên độ riêng.", facts: () => [["khoảng cách d", `${f(M.SL.d * 1e6, 1)} μm`], ["khoảng vân", `${M.SL_DY.toFixed(1)} μm tại ${M.SL.D.toFixed(1)} m`]] },
  screen: { text: "Màn, nhìn thẳng. Mỗi electron rơi vào một điểm; nơi nó rơi là ngẫu nhiên, với xác suất |ψ₁ + ψ₂|².", facts: s => [["số electron đến nay", `${M.dualN(s.c)}`]] },
  pattern: { text: "Đỏ: |ψ₁ + ψ₂|², hình mà các electron tạo nên, với vân tối ở nơi các biên độ triệt tiêu. Xanh: |ψ₁|² + |ψ₂|², điều mà các hạt đi qua khe này hoặc khe kia sẽ cho.", facts: () => [["số hạng giao thoa", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "Dải nhìn thấy, 400 đến 700 nm. Dưới khoảng 4000 K, phần lớn ánh sáng của vật đen là hồng ngoại.", facts: () => [] },
  planck: { text: "Định luật Planck: mỗi mode chứa các lượng tử nguyên hf. Các mode tần số cao tốn nhiều hơn mức nhiệt cung cấp được, nên đường cong đi xuống. Xám: tương tự ở 4000 K.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmax = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "Định luật Rayleigh–Jeans: mỗi mode nhận kT và số mode tăng theo 1/λ⁴, nên nó dự đoán công suất vô hạn ở bước sóng ngắn.", facts: () => [["trung bình mỗi mode", 'kT'], ["tại 500 nm, 5800 K", `${M.SUN_RATIO.toFixed(0)} × Planck`]] },
  peak: { text: "Đỉnh, tại λmax = b/T: nó dịch về bước sóng ngắn hơn khi nhiệt độ tăng.", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `Một kim loại sạch có công thoát φ = ${M.PE.phi.toFixed(2)} eV, năng lượng nhỏ nhất giải phóng được một electron của nó.`, facts: () => [["tần số giới hạn f₀", `${sci(M.PE_F0)} Hz`], ["λ dài nhất", nm(M.PE_LAM0)]] },
  light: { text: "Ánh sáng đến dưới dạng các photon, mỗi photon có năng lượng hf. Chùm sáng hơn mang nhiều photon hơn, chứ không phải photon lớn hơn.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Các electron được giải phóng mỗi photon một hạt, với động năng tối đa hf − φ. Dưới ngưỡng, không có hạt nào.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "không electron nào được giải phóng"]]; } },
  kgraph: { text: "K_max theo tần số: một đường thẳng có độ dốc h, như nhau với mọi kim loại. Nó cắt trục tại f₀ và, khi kéo dài, gặp trục K tại −φ.", facts: () => [["độ dốc h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `Một tinh thể niken. Các hàng nguyên tử trên bề mặt, cách nhau ${M.DG.d} nm, đóng vai trò cách tử cho các sóng có bước sóng cỡ đó.`, facts: () => [["khoảng cách hàng d", `${M.DG.d} nm`]] },
  beam: { text: `Các electron được tăng tốc qua ${M.DG.V} V, đập thẳng vào tinh thể.`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "Có bao nhiêu electron bật ra ở mỗi góc (sơ đồ; khoảng cách từ điểm va chạm là số đếm). Một đỉnh tại 50°, nơi sóng từ các hàng lân cận đến cùng pha.", facts: () => [["đỉnh tại", `${M.DG.th}°`], ["d sin θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["λ de Broglie", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "Máy dò, được xoay từ góc này sang góc khác để đếm các electron tán xạ.", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "Bó sóng: phần thực của ψ (đỏ) bên trong đường bao |ψ| (xám). Nó là tổng của các sóng bên dưới.", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "Các sóng tạo nên bó sóng, mỗi sóng một cột: biên độ của nó theo số sóng k = p/ħ.", facts: s => [["tâm k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "Độ rộng của bó sóng theo vị trí và theo số sóng. Ép cái này thì cái kia rộng ra: tích của chúng vẫn là ½.", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};
