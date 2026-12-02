// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Chương 5", title: "Hình thức luận", sub: "trạng thái là vectơ, đại lượng quan sát được là toán tử",
    body: `
      <p class="lede">Các hàm sóng cộng được, nhân với một số được và có tích chồng chập, giống hệt các mũi tên. Cơ học lượng tử hiểu điều đó theo nghĩa đen: một trạng thái là một vectơ có độ dài 1 trong không gian các trạng thái có thể có, một đại lượng đo được là một toán tử tác dụng lên các vectơ đó, và mọi xác suất đều là bình phương của một hình chiếu.</p>
      <p>Hình cho thấy một trạng thái trong không gian có ba trạng thái cơ sở. Các thành phần của nó dọc theo ba trục là các biên độ; bình phương của chúng, tức các cột, là xác suất tìm thấy hệ ở từng trạng thái, và chúng luôn cộng lại bằng 1.</p>
      <p>Đây là ngôn ngữ của mọi hệ lượng tử, từ spin của electron (hai chiều) đến một hạt trên một đường thẳng (vô hạn chiều). Chương này nêu các quy tắc của nó: ký hiệu Dirac, các toán tử Hermit, định đề đo lường, giao hoán tử và nguyên lý bất định tổng quát, cùng sự tiến triển theo thời gian.</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "Một trạng thái là một vectơ đơn vị",
  },
  {
    kicker: '5.1', title: "Trạng thái là vectơ", sub: "ket, bra và tích trong",
    body: `
      <p class="lede">Ký hiệu của Paul Dirac viết một trạng thái là một <b>ket</b> |ψ⟩. Các ket nằm trong một không gian vectơ phức có tích trong, gọi là <b>không gian Hilbert</b>. Với các hàm sóng, tích trong là một tích phân:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| là một <b>bra</b>: nửa bên trái của dấu ngoặc. Một trạng thái được chuẩn hóa khi ⟨ψ|ψ⟩ = 1. Với một cơ sở trực chuẩn |<i>n</i>⟩ (⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>), mọi trạng thái đều là tổng của các ket cơ sở, với các thành phần tìm được bằng phép chiếu:</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>Các φ<sub><i>n</i></sub> của giếng thế ở chương 3 là một cơ sở như vậy, và các <i>c</i><sub><i>n</i></sub> ở đó chính là các thành phần này.</p>
      <p><b>Ví dụ.</b> Trong ba chiều, |ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14. Các xác suất của nó là</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>Với |φ⟩ = (|1⟩ + |2⟩)/√2, tích chồng chập là ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}, và |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} là xác suất để một hệ ở trạng thái |ψ⟩ được tìm thấy ở trạng thái |φ⟩.</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "Các thành phần là hình chiếu",
  },
  {
    kicker: '5.2', title: "Đại lượng quan sát được", sub: "toán tử Hermit, trị riêng thực",
    body: `
      <p class="lede">Mọi đại lượng đo được, một <b>đại lượng quan sát được</b>, là một toán tử tuyến tính <i>Â</i>. Giá trị kỳ vọng của nó trong |ψ⟩ là ⟨ψ|<i>Â</i>|ψ⟩, và vì giá trị trung bình đo được phải thực với mọi trạng thái, <i>Â</i> phải là <b>Hermit</b>, bằng chính chuyển vị liên hợp của nó:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>Các trạng thái đặc biệt của một toán tử là các <b>vectơ riêng</b> của nó: <i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩. Với một toán tử Hermit, các trị riêng <i>a</i> là thực, các vectơ riêng ứng với các trị riêng khác nhau thì trực giao, và chúng tạo thành một cơ sở đầy đủ. Hình áp dụng</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>cho mọi vectơ đơn vị. Hầu hết kết quả vừa bị quay vừa bị kéo giãn. Chỉ có hai phương chỉ bị kéo giãn: (1, 1)/√2 giãn ${M.EIG[0].val} lần, và (1, −1)/√2 giãn ${M.EIG[1].val} lần. Đó là các vectơ riêng, và chúng vuông góc với nhau.</p>
      <p>Các toán tử quen thuộc: <i>x̂</i> nhân với <i>x</i>, <i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>, và hamiltonian <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>), có các vectơ riêng là các trạng thái dừng của chương 3. Vị trí và động lượng có phổ liên tục: các “hàm riêng” δ(<i>x</i> − <i>x</i><sub>0</sub>) và <i>e</i><sup><i>ipx</i>/ħ</sup> của chúng không chuẩn hóa được, và được dùng qua các tích phân thay vì các tổng.</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "Các vectơ riêng giữ nguyên phương",
  },
  {
    kicker: '5.3', title: "Phép đo", sub: "một trị riêng, rồi một trạng thái mới",
    body: `
      <p class="lede">Định đề đo lường gồm ba phần:</p>
      <p>1. Một phép đo <i>A</i> cho ra một trong các trị riêng <i>a</i><sub><i>n</i></sub> của <i>Â</i>, và không gì khác.<br>2. Nó cho ra <i>a</i><sub><i>n</i></sub> với xác suất |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup> (quy tắc Born).<br>3. Ngay sau đó trạng thái là |<i>a</i><sub><i>n</i></sub>⟩: đo lại ngay lập tức cho cùng kết quả.</p>
      <p>Bước 3, sự <b>suy sụp</b> (của hàm sóng), không do phương trình Schrödinger sinh ra, và ý nghĩa vật lý của nó vẫn còn đang được tranh luận (Copenhagen, đa thế giới, mất kết hợp). Còn các quy tắc để tính điều sẽ quan sát được thì không có gì nghi ngờ.</p>
      <p><b>Ví dụ.</b> Lấy toán tử <i>A</i> của trang trước, với các trị riêng 3 và 1, và trạng thái</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(hình vẽ nó lệch ${M.MS.th}° so với |<i>a</i><sub>1</sub>⟩). Mỗi phép đo cho ra 3 với xác suất ${M.P1.toFixed(2)} hoặc 1 với xác suất ${M.P2.toFixed(2)}, và mũi tên bật vào trục đó. Trên nhiều bản sao:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>Không có phép đo đơn lẻ nào cho ra 2.5. Nếu |ψ⟩ là một vectơ riêng thì σ<sub><i>A</i></sub> sẽ bằng không: kết quả là chắc chắn.</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "Sau khi đo: trạng thái bật vào một trục",
  },
  {
    kicker: '5.4', title: "Giao hoán tử và bất định", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">Các toán tử không nhất thiết giao hoán: <i>ÂB̂</i> có thể khác <i>B̂Â</i>. Các phép quay cho thấy điều đó (hình quay một cuốn sách 90° quanh <i>x</i> rồi <i>z</i>, và <i>z</i> rồi <i>x</i>; kết quả cuối khác nhau). <b>Giao hoán tử</b> đo sự khác biệt đó:</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>Hệ thức thứ hai suy ra bằng cách tác dụng lên một <i>f</i> bất kỳ: <i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>. Với hai đại lượng quan sát được bất kỳ, bất đẳng thức Robertson (1929) đúng:</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>Với <i>x</i> và <i>p</i>, đó là σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2 của Heisenberg. Các đại lượng quan sát được giao hoán với nhau là <b>tương thích</b>: chúng có chung một cơ sở vectơ riêng và có thể cùng được biết chính xác, như <i>Ĥ</i>, <i>L̂</i><sup>2</sup> và <i>L̂<sub>z</sub></i> của hiđrô (chương 6). Các đại lượng không tương thích thì không: ba thành phần của momen động lượng thỏa mãn [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, cùng quy tắc với các phép quay mà chúng sinh ra.</p>
      <p>Thời gian không phải là một toán tử, nhưng có một hệ thức <b>năng lượng–thời gian</b> theo nghĩa rằng một trạng thái tồn tại trong τ có độ bất định năng lượng cỡ ħ/τ. Trạng thái 2p của hiđrô sống τ = ${M.TAU2P * 1e9} ns, nên vạch phổ của nó có độ rộng tự nhiên ħ/τ = ${sci(M.WIDTH_EV)} eV, hay 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz.</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "Hai phép quay, hai thứ tự, hai kết quả",
  },
  {
    kicker: '5.5', title: "Sự tiến triển theo thời gian", sub: "Ehrenfest: các giá trị trung bình chuyển động theo cổ điển",
    body: `
      <p class="lede">Phương trình Schrödinger <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ được giải, với <i>Ĥ</i> không phụ thuộc thời gian, bằng <b>toán tử tiến triển theo thời gian</b>:</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>Nó là unita: nó quay vectơ trạng thái mà không đổi độ dài của nó, nên xác suất được bảo toàn. Mọi giá trị kỳ vọng biến đổi theo</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>nên một đại lượng quan sát được giao hoán với <i>Ĥ</i> thì được <b>bảo toàn</b>. Với <i>x</i> và <i>p</i> nó cho <b>định lý Ehrenfest</b> (1927):</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>Các giá trị trung bình tuân theo các định luật Newton, với lực được lấy trung bình trên bó sóng. Ở nơi lực hầu như không đổi trên bó sóng, như với mọi vật lớn, tâm chuyển động đúng như một hạt cổ điển. Với dao động tử điều hòa, lực tuyến tính theo <i>x</i>, nên điều đó đúng chính xác ở mọi kích thước: một đường Gauss của trạng thái cơ bản bị dịch chuyển (một <b>trạng thái kết hợp</b>, trong hình) đung đưa qua lại với ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>, giữ nguyên hình dạng. Ánh sáng laser ở các trạng thái kết hợp thuộc loại này.</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "Bó sóng đung đưa cùng quả bóng",
  },
];

export const PLATES = {
  basis: { text: "Ba trạng thái cơ sở trực chuẩn: mỗi trạng thái có độ dài 1, và vuông góc với các trạng thái kia.", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "Trạng thái |ψ⟩: một vectơ có độ dài 1. Hướng của nó là vật lý; pha toàn phần của nó thì không.", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "Các thành phần cₙ = ⟨n|ψ⟩: |ψ⟩ vươn tới đâu dọc theo mỗi trạng thái cơ sở.", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "Các xác suất |cₙ|² tìm thấy từng trạng thái cơ sở. Chúng cộng lại bằng 1 vì |ψ⟩ có độ dài 1.", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "Mọi vectơ đơn vị trong mặt phẳng.", facts: () => [] },
  ellipse: { text: "Toán tử A tác dụng lên từng vectơ đó thế nào: đường tròn thành một elip có các trục là các vectơ riêng.", facts: () => [['semi-axes', "3 và 1"]] },
  eigen: { text: "Các vectơ riêng của A, vuông góc với nhau. Dọc theo chúng A chỉ kéo giãn, theo trị riêng.", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "Một vectơ thử v (xanh) và Av (đỏ), cùng quay. Chúng chỉ cùng hướng khi v là một vectơ riêng.", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "Các vectơ riêng của A: những trạng thái duy nhất mà một phép đo A có thể để lại.", facts: () => [['|a₁⟩', "giá trị 3"], ['|a₂⟩', "giá trị 1"]] },
  mstate: { text: "Mỗi lần thử: một bản sao mới được chuẩn bị lệch 30° so với |a₁⟩, rồi được đo. Nó bật về |a₁⟩ ba lần trong bốn.", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["lượt thử này", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "Tỉ lệ của mỗi kết quả cho đến nay, so với 3/4 và 1/4 dự đoán (các đường đen).", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["ra 3", `${t.n1}`]]; } },
  xthenz: { text: "Một cuốn sách quay 90° quanh x, rồi 90° quanh z.", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "Cũng hai phép quay đó theo thứ tự ngược lại: 90° quanh z, rồi 90° quanh x. Cuốn sách kết thúc khác đi, vì các phép quay không giao hoán.", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "Các trục của các phép quay: x sang phải, z hướng về phía bạn.", facts: () => [] },
  well5: { text: "Một thế điều hòa, V = ½mω²x².", facts: () => [] },
  cohere: { text: "Một trạng thái kết hợp: đường Gauss của trạng thái cơ bản, bị dịch chuyển, đung đưa qua lại mà không lan rộng. Tâm của nó là ⟨x⟩.", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "Một quả bóng cổ điển thả từ cùng chỗ. Định lý Ehrenfest giữ ⟨x⟩ trùng với nó chính xác, vì lực tuyến tính theo x.", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
