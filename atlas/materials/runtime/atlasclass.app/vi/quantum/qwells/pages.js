// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Trạng thái liên kết", sub: "giếng thế, các mức năng lượng và dao động tử điều hòa",
    body: `
      <p class="lede">Giữ một hạt trong một vùng, bằng các thành chắn, một lò xo hay một lực hút, thì năng lượng của nó không còn nhận giá trị tùy ý. Chỉ một số sóng dừng nhất định phù hợp, và mỗi sóng có năng lượng riêng. Đây là nguồn gốc của chữ “lượng tử” trong cơ học lượng tử.</p>
      <p>Hình cho thấy trường hợp đơn giản nhất: một hạt bị giam giữa hai thành không xuyên qua được. Các năng lượng cho phép của nó tăng theo 1, 4, 9, 16…, và mỗi trạng thái cho phép là một sóng dừng có thêm một bụng so với trạng thái trước.</p>
      <p>Chương này giải phương trình Schrödinger không phụ thuộc thời gian <i>Ĥ</i>ψ = <i>E</i>ψ cho ba thế: giếng thế vuông vô hạn, giếng hữu hạn và dao động tử điều hòa, và chỉ ra cách mọi trạng thái được xây dựng từ các trạng thái năng lượng này.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "Một hạt trong hộp: các mức theo n²",
  },
  {
    kicker: '3.1', title: "Giếng thế vuông vô hạn", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">Cho <i>V</i> = 0 với 0 &lt; <i>x</i> &lt; <i>L</i> và <i>V</i> = ∞ ở ngoài. Hạt không thể ở trong thành, nên ψ = 0 ở đó, và vì ψ liên tục nên ψ(0) = ψ(<i>L</i>) = 0. Bên trong, phương trình là −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ, có nghiệm sin <i>kx</i> với <i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>.</p>
      <p>Triệt tiêu tại <i>x</i> = <i>L</i> đòi hỏi <i>kL</i> = <i>n</i>π: một số nguyên lần nửa bước sóng nằm gọn trong hộp. Vậy</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>Không có <i>n</i> = 0: ψ sẽ triệt tiêu ở mọi nơi. Năng lượng thấp nhất không bằng không, đúng như nguyên lý bất định đòi hỏi với một hạt bị giam.</p>
      <p><b>Ví dụ.</b> Một electron trong hộp rộng ${M.L} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>nên <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV và <i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV. Hạ từ mức 2 xuống 1 phát ra ${(M.E[1] - M.E[0]).toFixed(3)} eV, một photon hồng ngoại ${f(M.LAM21, 0)} nm. Giảm một nửa hộp thì mọi mức tăng gấp bốn lần: đó là lý do các chấm lượng tử nhỏ hơn phát ra ánh sáng xanh hơn.</p>
      <p>Một proton bị giữ trong hộp cỡ hạt nhân, ${M.NUC.L} fm, có <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV: khối lượng lớn hơn và hộp nhỏ hơn rất nhiều đưa thang năng lượng từ eV lên MeV, năng lượng của vật lý hạt nhân.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "Các mức ở 1, 4, 9, 16 lần E₁",
  },
  {
    kicker: '3.2', title: "Chồng chất và tính đầy đủ", sub: "mọi trạng thái là một tổng của các φₙ",
    body: `
      <p class="lede">Các trạng thái của giếng là <b>trực chuẩn</b>, ∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub> (bằng 1 nếu <i>m</i> = <i>n</i>, còn lại bằng 0), và <b>đầy đủ</b>: mọi hàm cho phép trong hộp là một tổng của chúng (một chuỗi Fourier sin),</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>Mỗi số hạng tiến triển với pha riêng <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup>, đó là cách phương trình được giải với mọi trạng thái ban đầu. Và các hệ số có ý nghĩa: một phép đo năng lượng cho <i>E</i><sub><i>n</i></sub> với xác suất |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>, nên</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>Hình xây dựng, từng số hạng một, một hạt trải đều trên nửa trái của hộp. Các hệ số |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> (xanh) là xác suất của từng mức năng lượng, và chúng cộng dần về 1.</p>
      <p><b>Ví dụ.</b> Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) có <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup> với <i>n</i> lẻ và 0 với <i>n</i> chẵn (trạng thái đối xứng qua điểm giữa, nên các trạng thái phản đối xứng vắng mặt). Khi đó</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>Parabol gần như đúng bằng trạng thái cơ bản, và năng lượng trung bình của nó chỉ cao hơn một chút so với <i>E</i><sub>1</sub>. Nó không bao giờ thấp hơn được: không trạng thái nào có ⟨<i>H</i>⟩ dưới mức thấp nhất, ý tưởng đằng sau phương pháp biến phân.</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "Xây dựng một trạng thái từ các φₙ",
  },
  {
    kicker: '3.3', title: "Giếng thế vuông hữu hạn", sub: "các đuôi sóng trong vùng cấm",
    body: `
      <p class="lede">Cho các thành hữu hạn: <i>V</i> = 0 bên trong một giếng rộng <i>L</i>, <i>V</i> = <i>V</i><sub>0</sub> ở ngoài. Với một trạng thái liên kết (<i>E</i> &lt; <i>V</i><sub>0</sub>), bên trong ψ dao động như trước. Bên ngoài, nơi một hạt cổ điển không bao giờ có mặt, phương trình trở thành ψ″ = κ<sup>2</sup>ψ với</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>Sóng rò vào thành và tắt dần trên một <b>độ sâu xuyên thấu</b> 1/κ. Khớp ψ và ψ′ tại các thành cho một điều kiện mà chỉ một số năng lượng nhất định thỏa mãn. Với <i>z</i> = <i>kL</i>/2 và <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ, các trạng thái chẵn thỏa mãn <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), các trạng thái lẻ thỏa mãn −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), giải bằng số.</p>
      <p><b>Ví dụ.</b> Một electron trong giếng sâu ${M.FW.V0.toFixed(2)} eV và rộng ${M.FW.L.toFixed(2)} nm: <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}, cho phép ${M.FIN_N} trạng thái liên kết (mỗi π/2 mà <i>z</i><sub>0</sub> vượt qua cho một trạng thái, làm tròn lên):</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>giếng vô hạn</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Mọi mức đều nằm dưới mức của giếng vô hạn: việc rò ra ngoài làm sóng rộng hơn hiệu dụng, nên bước sóng của nó dài hơn. Trạng thái trên cùng, gần miệng giếng nhất, rò xa nhất. Một giếng một chiều, dù nông đến đâu, cũng luôn chứa ít nhất một trạng thái liên kết.</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "Ba trạng thái liên kết, rò vào các thành",
  },
  {
    kicker: '3.4', title: "Dao động tử điều hòa", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">Gần đáy của bất kỳ thung lũng trơn nào, thế năng là một parabol, <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>. Vì vậy dao động tử điều hòa lượng tử mô tả các dao động phân tử, các nguyên tử trong chất rắn và, như Planck đã đoán, mỗi mode của ánh sáng.</p>
      <p>Các mức của nó cách đều nhau:</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>Trạng thái cơ bản là một hàm Gauss với <b>năng lượng điểm không</b> ½ħω: dao động tử không bao giờ đứng yên hoàn toàn. Mỗi φ<sub><i>n</i></sub> là một đa thức Hermite bậc <i>n</i> nhân với hàm Gauss đó, có <i>n</i> nút.</p>
      <p>Một dao động tử cổ điển có năng lượng <i>E</i> quay đầu ở nơi <i>V</i> = <i>E</i>. Dao động tử lượng tử lại được tìm thấy bên ngoài các <b>điểm quay đầu</b> đó: ở trạng thái cơ bản, ${(100 * M.HO_OUTSIDE).toFixed(1)}% thời gian (1 − erf 1, các đuôi đỏ).</p>
      <p><b>Ví dụ.</b> Cacbon monoxit hấp thụ ánh sáng hồng ngoại ở ${M.CO.nu} cm<sup>−1</sup>, bước nhảy từ <i>n</i> = 0 lên 1. Coi liên kết như một lò xo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>với μ = ${(M.CO_MU / M.U).toFixed(3)} u là khối lượng rút gọn của C và O. Ngay cả ở độ không tuyệt đối, hai nguyên tử vẫn dao động khoảng ${M.CO_X0.toFixed(0)} pm, so với liên kết dài 113 pm.</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "Các mức cách đều nhau trong một parabol",
  },
  {
    kicker: '3.5', title: "Các toán tử bậc thang", sub: "a⁺ và a⁻ leo lên các mức",
    body: `
      <p class="lede">Dirac tìm ra các mức của dao động tử mà không phải giải một phương trình vi phân. Định nghĩa</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>Từ [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ (chương 5) suy ra</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>và do đó <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ): <i>â</i><sub>+</sub> biến một trạng thái có năng lượng <i>E</i> thành một trạng thái có năng lượng <i>E</i> + ħω, và <i>â</i><sub>−</sub> biến thành trạng thái có <i>E</i> − ħω. Chúng là các <b>toán tử nâng và hạ</b>. Với các trạng thái chuẩn hóa |<i>n</i>⟩,</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>Bậc thang phải có một nấc thấp nhất, vì năng lượng không thể xuống dưới đáy của thế: <i>â</i><sub>−</sub>|0⟩ = 0. Phương trình bậc nhất đó cho ngay trạng thái cơ bản dạng Gauss, và <i>Ĥ</i>|0⟩ = ½ħω|0⟩. Mọi trạng thái khác là |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!.</p>
      <p>Cùng một đại số này chạy suốt vật lý. Trong lý thuyết lượng tử của ánh sáng, <i>â</i><sub>+</sub> tạo ra một photon trong một mode và <i>â</i><sub>−</sub> hủy một photon: các phần năng lượng <i>nhf</i> của Planck là các nấc của bậc thang này.</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "Lên bằng a⁺, xuống bằng a⁻",
  },
];

export const PLATES = {
  walls: { text: "Các thành cao vô hạn: hạt không bao giờ ở trong chúng, nên hàm sóng của nó bằng không ở cả hai đầu.", facts: () => [["bề rộng L", `${M.L} nm (electron)`]] },
  wlevels: { text: "Các năng lượng cho phép, Eₙ = n²E₁, vẽ đúng tỉ lệ: 1, 4, 9, 16 lần mức thấp nhất.", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "Các trạng thái dừng, mỗi trạng thái vẽ trên mức của nó: một số nguyên lần nửa bước sóng nằm gọn trong hộp. Mỗi trạng thái “thở” với tần số riêng Eₙ/ħ.", facts: () => [['φₙ', "√(2/L) sin(nπx/L)"], ["nút bên trong", "n − 1"]] },
  target: { text: "Trạng thái cần xây dựng: hạt trải đều trên nửa trái của hộp, ψ = √(2/L) ở đó và 0 ở nơi khác.", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "Tổng của N số hạng đầu cₙφₙ. Mỗi số hạng mới làm bậc nhọn hơn; phần vọt lố tại chỗ nhảy không bao giờ mất hẳn (hiện tượng Gibbs).", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "Mỗi |cₙ|²: xác suất để một phép đo năng lượng cho Eₙ. Cứ bốn số hạng thì có một số hạng bằng không.", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`Σ đến n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `Một giếng hữu hạn: V = 0 bên trong, ${M.FW.V0.toFixed(2)} eV bên ngoài.`, facts: () => [["độ sâu V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "Ở nơi E < V, một hạt cổ điển không bao giờ có mặt. Hạt lượng tử lại được tìm thấy ở đó, sóng của nó tắt dần theo e^(−κ|x|).", facts: () => S.map((s, j) => [`1/κ, mức ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "Các mức liên kết, ba mức: các năng lượng mà tại đó một đuôi sóng tắt dần ở mỗi bên có thể khớp với sóng bên trong.", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "Các mức của dao động tử, (n + ½)ħω: cách đều nhau, bắt đầu cao hơn đáy nửa bậc.", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "Các trạng thái dừng φₙ, mỗi trạng thái trên mức của nó: n nút, rộng ra khi n tăng, mỗi trạng thái “thở” với (n + ½)ω.", facts: () => [['φ₀', "một hàm Gauss"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "Hai mức đầu của một giếng sâu vô hạn cùng bề rộng, để so sánh: các mức của giếng hữu hạn nằm thấp hơn.", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "Các trạng thái liên kết, mỗi trạng thái vẽ trên mức của nó: cosin hoặc sin bên trong, hàm mũ tắt dần bên ngoài.", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "Một thế parabol, V = ½mω²x²: một vật nặng gắn lò xo, hoặc đáy của bất kỳ thung lũng trơn nào.", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "Xác suất của trạng thái cơ bản vượt ngoài các điểm quay đầu cổ điển (ξ = ±1), nơi V > E.", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "Toán tử nâng a⁺ đưa một trạng thái lên một nấc, cao hơn ħω; toán tử hạ a⁻ đưa nó xuống. Dưới |0⟩ không có gì: a⁻|0⟩ = 0.", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
