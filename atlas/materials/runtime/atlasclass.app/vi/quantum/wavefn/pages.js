// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Chương 2", title: "Hàm sóng", sub: "quy tắc Born và phương trình Schrödinger",
    body: `
      <p class="lede">Trong cơ học lượng tử, mọi điều có thể biết về một hạt đều nằm trong một hàm giá trị phức, <b>hàm sóng</b> Ψ(<i>x</i>, <i>t</i>) của nó. Nó không phải là sóng trong một môi trường nào, và không thể đo trực tiếp. Nó cho các xác suất.</p>
      <p>Hình vẽ một sóng phức như một đường xoắn ốc: phần thực của nó hướng lên trên trang, phần ảo hướng về phía bạn. Mỗi điểm có một độ lớn và một pha, và khi thời gian trôi, pha quay.</p>
      <p>Chương này nêu các quy tắc: Ψ có nghĩa là gì (quy tắc Born), cách lấy các giá trị trung bình từ nó (giá trị kỳ vọng), động lượng vào bằng cách nào (như một toán tử), Ψ thay đổi theo thời gian ra sao (phương trình Schrödinger), và các trạng thái đặc biệt có xác suất không bao giờ đổi (trạng thái dừng).</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Một sóng phức, vẽ như một đường xoắn ốc",
  },
  {
    kicker: '2.1', title: "Quy tắc Born", sub: "|Ψ|² là mật độ xác suất",
    body: `
      <p class="lede">Cách diễn giải của Max Born (1926): xác suất tìm thấy hạt giữa <i>a</i> và <i>b</i> tại thời điểm <i>t</i> là diện tích dưới |Ψ|<sup>2</sup> ở đó,</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>Vì vậy |Ψ|<sup>2</sup> là xác suất <i>trên một đơn vị độ dài</i>, và Ψ có đơn vị 1/√độ dài. Vì hạt ở đâu đó, tổng phải bằng 1. Một hàm sóng thỏa mãn điều này được <b>chuẩn hóa</b>:</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>Chuẩn hóa.</b> Lấy Ψ = <i>A x</i>(<i>L</i> − <i>x</i>) bên trong một hộp từ 0 đến <i>L</i>, bằng không ở ngoài. Khi đó ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}, nên <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>).</p>
      <p><b>Ví dụ.</b> Trạng thái trong hình là một hạt ở mức thấp nhất của một hộp rộng <i>L</i>, ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>). Xác suất tìm thấy nó trong một phần tư đầu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>Nhỏ hơn một phần tư, vì |ψ|<sup>2</sup> nhỏ gần thành hộp. Một phép đo cho một vị trí xác định; quy tắc Born cho biết mỗi vị trí xuất hiện thường xuyên đến đâu trên nhiều hạt được chuẩn bị giống hệt nhau.</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "Diện tích dưới |ψ|² là một xác suất",
  },
  {
    kicker: '2.2', title: "Giá trị kỳ vọng", sub: "trung bình của nhiều phép đo",
    body: `
      <p class="lede">Đo <i>x</i> trên nhiều hạt, tất cả được chuẩn bị ở cùng trạng thái Ψ. Các kết quả phân tán, và biểu đồ cột của chúng lấp dần |Ψ|<sup>2</sup>. Giá trị trung bình của chúng là <b>giá trị kỳ vọng</b>:</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>và độ phân tán của chúng là độ lệch chuẩn</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ không phải là điều mà một phép đo riêng lẻ nào được kỳ vọng cho ra; nó thậm chí có thể là một nơi hạt không bao giờ được tìm thấy (một nút).</p>
      <p><b>Ví dụ.</b> Trạng thái cơ bản của hộp, |ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>Với một electron trong hộp rộng ${M.L} nm, σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm. Hình vẽ ${M.EXP.n} phép đo: giá trị trung bình và độ phân tán của chúng ổn định dần về các giá trị này khi số lần đo tăng.</p>
      <p>Cùng công thức này dùng được cho mọi hàm của <i>x</i>: chẳng hạn ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>.</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "Các phép đo lấp dần |ψ|²",
  },
  {
    kicker: '2.3', title: "Động lượng như một toán tử", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">Một sóng có số sóng xác định, Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, có động lượng de Broglie <i>p</i> = ħ<i>k</i>. Lấy đạo hàm nó làm <i>k</i> đó xuống phía trước:</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>Vì vậy trong cơ học lượng tử, động lượng trở thành một <b>toán tử</b>, một chỉ thị tác dụng lên Ψ:</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>Sóng phẳng là một <b>hàm riêng</b> của <i>p̂</i>: tác dụng lên nó cho lại chính hàm đó nhân với một số, động lượng của nó. Lưu ý |Ψ|<sup>2</sup> = 1 ở mọi nơi: động lượng xác định nghĩa là vị trí hoàn toàn không biết, đúng như nguyên lý bất định đòi hỏi.</p>
      <p><b>Ví dụ.</b> Một electron có λ = ${M.PW.lam} nm có <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>, nên</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Một hàm sóng thực, như sóng dừng trong hộp, có ⟨<i>p</i>⟩ = 0: khi đó tích phân ở trên hoàn toàn là số ảo, mà giá trị kỳ vọng phải là số thực, nên nó triệt tiêu. Nó gồm hai phần bằng nhau <i>e</i><sup><i>ikx</i></sup> và <i>e</i><sup>−<i>ikx</i></sup>, chuyển động sang trái và sang phải.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Một động lượng xác định: e^(ikx)",
  },
  {
    kicker: '2.4', title: "Phương trình Schrödinger", sub: "Ψ thay đổi theo thời gian như thế nào",
    body: `
      <p class="lede">Phương trình của Erwin Schrödinger (1926) đối với cơ học lượng tử cũng như <i>F</i> = <i>ma</i> đối với cơ học: biết Ψ lúc này và thế năng <i>V</i>(<i>x</i>), nó xác định Ψ ở mọi thời điểm sau đó.</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>Vế phải là <b>hamiltonian</b>, toán tử năng lượng toàn phần <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>, tác dụng lên Ψ.</p>
      <p>Với một hạt tự do (<i>V</i> = 0), một sóng phẳng là nghiệm nếu ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, tức <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>. Vì ω tăng theo <i>k</i><sup>2</sup>, tăng gấp đôi số sóng làm pha quay nhanh gấp bốn lần (hai đường xoắn ốc trong hình). Các đỉnh sóng chuyển động với <b>vận tốc pha</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>, bằng một nửa tốc độ của hạt. Với electron ${M.PW.lam} nm: <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s, các đỉnh sóng ở ${sci(M.PW_VPH)} m/s. (Chương 4 chỉ ra rằng một bó sóng, chính là hạt, chuyển động với tốc độ đầy đủ.)</p>
      <p>Phương trình là tuyến tính: nếu Ψ<sub>1</sub> và Ψ<sub>2</sub> là nghiệm thì mọi <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub> cũng là nghiệm. Đó là <b>nguyên lý chồng chất</b> đằng sau hai khe. Và nó giữ tổng xác suất bằng 1 mọi lúc, nên một hàm sóng đã chuẩn hóa một lần thì mãi mãi được chuẩn hóa.</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "k gấp đôi, ω gấp bốn",
  },
  {
    kicker: '2.5', title: "Các trạng thái dừng", sub: "tách biến",
    body: `
      <p class="lede">Khi <i>V</i> không phụ thuộc thời gian, thử Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>). Phương trình tách làm hai: φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>, và ψ phải thỏa mãn <b>phương trình Schrödinger không phụ thuộc thời gian</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>Các nghiệm của nó là những trạng thái có năng lượng xác định. Trong mỗi trạng thái, chỉ có pha quay, nên |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> không bao giờ đổi: một <b>trạng thái dừng</b> (phần trên của hình). Mọi giá trị kỳ vọng trong đó đều không đổi.</p>
      <p>Mọi thứ chuyển động là một chồng chất của các trạng thái dừng có năng lượng khác nhau. Với hai trạng thái,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>dập dềnh qua lại với chu kỳ <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) (phần dưới).</p>
      <p><b>Ví dụ.</b> Một electron trong hộp ${M.L} nm có <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV và <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV (chương 3). Trong (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ dao động ${M.XAMP.toFixed(3)}<i>L</i> về hai phía của điểm giữa. Một phép đo năng lượng cho ${M.E1.toFixed(3)} eV hoặc ${M.E2.toFixed(3)} eV, mỗi giá trị một nửa số lần, không bao giờ cho giá trị trung bình ${M.E_MEAN.toFixed(3)} eV.</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "Một trạng thái dừng, và hai trạng thái dập dềnh",
  },
];

export const PLATES = {
  wave1: { text: "Một sóng phẳng e^(i(kx − ωt)), vẽ như một đường xoắn ốc: phần thực hướng lên, phần ảo hướng về phía bạn. Mũi tên ở đầu bên trái là ψ tại x = 0 như một điểm trong mặt phẳng phức, quay với tốc độ ω.", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "bằng 1 ở mọi nơi"]] },
  wave2: { text: "Một sóng có số sóng gấp đôi: động lượng gấp đôi, năng lượng gấp bốn, nên pha của nó quay nhanh gấp bốn lần.", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "Mật độ xác suất của một sóng phẳng: như nhau tại mọi x. Một động lượng xác định để vị trí hoàn toàn không biết.", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "Các thành của một giếng thế vuông vô hạn: hạt không thể ở ngoài chúng, nên ψ bằng không ở đó.", facts: () => [['width', 'L']] },
  psi: { text: "Chính hàm sóng. Giá trị của nó không phải là xác suất; nó có thể âm, hoặc phức.", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "Mật độ xác suất |ψ|²: xác suất trên một đơn vị độ dài. Tổng diện tích của nó là 1.", facts: () => [['peak', "2/L tại x = L/2"], ['area', '1']] },
  area: { text: "Xác suất tìm thấy hạt giữa 0 và b: diện tích dưới |ψ|² đến b.", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "Một biểu đồ cột các vị trí đo được, mỗi vị trí từ một hạt mới ở cùng trạng thái, chia tỉ lệ để diện tích bằng 1.", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|², đường cong mà biểu đồ cột tiến gần tới khi các phép đo chồng chất.", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "Giá trị trung bình chạy của các phép đo, tiến gần đến ⟨x⟩ = ∫x|ψ|² dx = L/2.", facts: s => { const n = M.expN(s.c); return [["trung bình đến nay", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "Một độ lệch chuẩn về mỗi phía của giá trị trung bình, tiến gần đến σx.", facts: s => { const n = M.expN(s.c); return [["độ phân tán đến nay", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "Trạng thái cơ bản Ψ₁ = φ₁(x)e^(−iE₁t/ħ). Hình dạng của nó không bao giờ đổi; chỉ có pha quay.", facts: () => [["E₁ (1 nm, electron)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²: pha triệt tiêu, nên mật độ xác suất như nhau ở mọi thời điểm.", facts: () => [["thay đổi theo thời gian", 'no']] },
  super: { text: "|Ψ|² cho (φ₁ + φ₂)/√2. Số hạng chéo quay với tốc độ (E₂ − E₁)/ħ, nên xác suất dập dềnh từ bên này sang bên kia.", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["⟨x⟩ hiện tại", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt, dao động quanh điểm giữa của giếng.", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
