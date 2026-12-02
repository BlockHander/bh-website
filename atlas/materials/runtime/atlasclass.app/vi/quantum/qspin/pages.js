// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "Chương 7", title: "Spin và rối lượng tử", sub: "momen động lượng không có sự quay, và các tương quan không có tín hiệu",
    body: `
      <p class="lede">Năm 1922, Otto Stern và Walther Gerlach cho các nguyên tử bạc đi qua một nam châm có từ trường tăng từ dưới lên trên. Những kim la bàn nhỏ xíu ở mọi góc nghiêng lẽ ra phải trải thành một vệt. Các nguyên tử lại rơi vào hai điểm, và không ở đâu giữa chúng.</p>
      <p>Hai điểm đó là <b>spin</b> của electron: một momen động lượng không phải là thứ gì đang quay, dọc theo bất kỳ trục nào cũng chỉ có thể là +ħ/2 hoặc −ħ/2. Nó được mô tả chỉ bằng hai số, nên là hệ lượng tử đơn giản nhất có thể có, và là một <b>qubit</b>.</p>
      <p>Chương này theo dõi spin từ thí nghiệm Stern–Gerlach đến toán học của nó (spinơ, ma trận Pauli, mặt cầu Bloch), đến điều nó làm trong từ trường, đến điều xảy ra khi các hạt giống hệt nhau (nguyên lý loại trừ), và cuối cùng là hai spin chung một trạng thái: <b>rối lượng tử</b>, và chứng minh của Bell rằng không lý thuyết định xứ nào có thể sao chép được nó.</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "Hai điểm, không phải một vệt nhòe",
  },
  {
    kicker: '7.1', title: "Thí nghiệm Stern–Gerlach", sub: "một momen từ chỉ có thể hướng lên hoặc xuống",
    body: `
      <p class="lede">Một momen từ μ trong từ trường thay đổi theo độ cao chịu một lực dọc theo gradient:</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>Một nguyên tử bạc có 47 electron; 46 electron ghép đôi, và electron cuối ở trạng thái s (ℓ = 0), nên momen của nguyên tử là momen spin của electron đó, μ<sub><i>z</i></sub> = ±μ<sub>B</sub>, trong đó μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T là <b>magneton Bohr</b>.</p>
      <p><b>Ví dụ.</b> Lấy gradient 10 T/cm (${M.AG.G} T/m), các nguyên tử ở ${M.AG.v} m/s và nam châm dài ${M.AG.L * 100} cm. Lực là μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N. Một nguyên tử bạc (108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg) có gia tốc ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> trong <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs:</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>về mỗi phía: hai điểm cách nhau cỡ một phần tư milimét, đó là lý do thí nghiệm rất khó làm. (Hình vẽ phóng đại độ tách.)</p>
      <p>Stern và Gerlach coi kết quả là bằng chứng cho “sự lượng tử hóa không gian” của các quỹ đạo theo Bohr. Cách hiểu đúng đến vào năm 1925, khi Samuel Goudsmit và George Uhlenbeck đề xuất rằng chính electron mang momen động lượng ħ/2: <b>spin</b>, với số lượng tử <i>s</i> = ½, nên <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ với <i>m<sub>s</sub></i> = ±½ và |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ.</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "Lên hoặc xuống, không bao giờ ở giữa",
  },
  {
    kicker: '7.2', title: "Spinơ và ma trận Pauli", sub: "hai số cho một spin",
    body: `
      <p class="lede">Một trạng thái spin-½ là một <b>spinơ</b>: hai biên độ phức, cho lên và xuống dọc theo <i>z</i>.</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>Các thành phần spin là <b>S</b> = (ħ/2)<b>σ</b>, với các ma trận của Wolfgang Pauli (1927):</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>Mỗi ma trận có các trị riêng ±1, nên mỗi thành phần đo được ±ħ/2. Chúng không giao hoán ([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>), nên không spin nào có <i>S<sub>x</sub></i> và <i>S<sub>z</sub></i> xác định cùng lúc. Các trạng thái riêng của <i>S<sub>x</sub></i> là</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>Hình nối ba nam châm. Nam châm thứ nhất chỉ giữ spin lên dọc theo <i>z</i> (một nửa số nguyên tử). Nam châm thứ hai, dọc theo <i>x</i>, tách chúng 50/50 và giữ +<i>x</i> (một phần tư). Nếu các nguyên tử vẫn “nhớ” là hướng lên dọc theo <i>z</i>, nam châm thứ ba sẽ đưa tất cả lên. Nó lại tách chúng đều, mỗi bên một phần tám: phép đo <i>S<sub>x</sub></i> đã xóa giá trị của <i>S<sub>z</sub></i>, đúng như giao hoán tử nói.</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "Đo x xóa z",
  },
  {
    kicker: '7.3', title: "Spin trong từ trường", sub: "mặt cầu Bloch và tiến động Larmor",
    body: `
      <p class="lede">Chỉ sai khác một pha toàn phần, mọi spinơ có thể viết bằng hai góc:</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>nên mỗi trạng thái là một điểm trên một mặt cầu, <b>mặt cầu Bloch</b>, và là spin lên dọc theo hướng (θ, φ). Lên và xuống dọc theo <i>z</i> là hai cực đối nhau; ±<i>x</i> nằm trên xích đạo. Spin trong hình nghiêng θ = ${M.BLOCH.th}°, nên một phép đo dọc theo <i>z</i> cho lên với xác suất cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}.</p>
      <p>Trong từ trường <b>B</b> dọc theo <i>z</i>, năng lượng là <i>H</i> = −γ<b>B</b>·<b>S</b>, và spin <b>tiến động</b>: φ quay đều trong khi θ giữ nguyên, với tần số Larmor</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>cho electron và cho proton (về độ lớn; electron quay theo chiều ngược lại). Xác suất lên và xuống không bao giờ đổi; chỉ có pha giữa chúng đổi. Đây là cộng hưởng từ: một máy MRI ở bệnh viện với 1.5 T kích thích các proton trong nước ở ${(M.MRI[0] / 1e6).toFixed(1)} MHz, và với 3 T ở ${(M.MRI[1] / 1e6).toFixed(1)} MHz.</p>
      <p>Một vòng quay đầy đủ 360° đưa χ thành −χ: một spinơ cần 720° để trở về chính nó. Dấu này không thấy được với một spin, nhưng nó hiện ra trong giao thoa, và đã được đo bằng nơtron năm 1975.</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "Một spin tiến động quanh B",
  },
  {
    kicker: '7.4', title: "Hai spin và các hạt giống hệt nhau", sub: "trạng thái đơn, trạng thái ba và nguyên lý loại trừ",
    body: `
      <p class="lede">Hai hạt spin-½ có bốn trạng thái. Kết hợp lại, chúng tạo thành một <b>trạng thái ba</b> có spin toàn phần <i>S</i> = 1, đối xứng khi hoán đổi hai hạt, và một <b>trạng thái đơn</b> <i>S</i> = 0, phản đối xứng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>Các hạt giống hệt nhau không thể phân biệt được, kể cả về nguyên tắc, nên hoán đổi chúng chỉ có thể làm đổi dấu của trạng thái. Các hạt có spin nguyên (photon, nguyên tử heli-4) là <b>boson</b>: đối xứng. Các hạt có spin bán nguyên (electron, proton, nơtron) là <b>fermion</b>: phản đối xứng. Với hai hạt trong một hộp, một hạt ở trạng thái 1 và một hạt ở trạng thái 2:</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>Hàm phản đối xứng triệt tiêu ở mọi nơi <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> (đường chéo trong hình): các fermion không bao giờ được tìm thấy cùng một chỗ trong cùng một trạng thái spin, và nếu cả hai ở cùng một trạng thái thì ψ triệt tiêu hoàn toàn. Đó là <b>nguyên lý loại trừ Pauli</b> (1925), xây dựng nên bảng tuần hoàn và giữ cho vật chất không sụp đổ. Các boson làm điều ngược lại, và chồng chất lên nhau.</p>
      <p><b>Ví dụ.</b> Xác suất cả hai ở nửa trái của hộp là ¼ với các hạt phân biệt được. Với tích phân chồng chập ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}, nó là ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)} với boson và ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)} với fermion cùng spin: một lực hút và lực đẩy hiệu dụng, mà không có lực nào cả.</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "Các fermion tránh đường chéo",
  },
  {
    kicker: '7.5', title: "Rối lượng tử và định lý Bell", sub: "các tương quan mà không lý thuyết định xứ nào khớp được",
    body: `
      <p class="lede">Gửi hai spin của một trạng thái đơn đi theo hai hướng ngược nhau. Không spin nào có hướng spin riêng; chỉ cặp mới có một trạng thái. Khi đo dọc theo cùng một trục, hai spin luôn khác nhau. Khi đo ở hai trục lệch nhau góc θ:</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>Mỗi người riêng lẻ thấy một dãy ngẫu nhiên 50/50 dù người kia làm gì, nên không thể gửi tin nhắn. Nhưng các bản ghi, khi so sánh sau đó, có tương quan. Einstein, Podolsky và Rosen (1935) lập luận rằng các kết quả vì thế phải được ấn định từ trước bởi những “biến ẩn” mà lý thuyết bỏ sót.</p>
      <p>John Bell (1964) chỉ ra rằng điều này có thể kiểm chứng. Mọi lý thuyết biến ẩn định xứ đều tuân theo <b>bất đẳng thức CHSH</b> (1969), với hai cách đặt cho mỗi bên:</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>Cơ học lượng tử, với <i>a</i> = 0°, <i>a</i>′ = 90°, <i>b</i> = 45°, <i>b</i>′ = 135°, cho bốn tương quan có độ lớn 1/√2 và</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>Trong hình, đường cong đỏ cong ra khỏi kết quả tốt nhất mà một mô hình định xứ đơn giản đạt được (xanh, một đường thẳng) ở mọi nơi trừ 0°, 90° và 180°. Các thí nghiệm đứng về phía cơ học lượng tử: Freedman và Clauser (1972), nhóm của Alain Aspect (1982), đổi các cách đặt trong khi các photon đang bay, và năm 2015 có ba thí nghiệm không còn kẽ hở (Delft, Vienna, NIST). Aspect, John Clauser và Anton Zeilinger cùng nhận giải Nobel năm 2022. (Với photon các góc giảm một nửa: các kính phân cực lệch nhau 22.5° đóng vai trò của 45°.)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "Lượng tử thắng mọi mô hình định xứ",
  },
];

export const PLATES = {
  oven: { text: "Một lò bạc nóng, và một khe tạo cho các nguyên tử thành một chùm mảnh.", facts: () => [['atom', "bạc, 108 u"]] },
  magnet: { text: "Một cực nhọn phía trên một cực có rãnh: từ trường mạnh hơn nhiều gần cạnh nhọn, nên nó thay đổi theo độ cao.", facts: () => [["gradient (ví dụ)", "10 T/cm"]] },
  screen: { text: "Tấm kính nơi các nguyên tử rơi xuống.", facts: () => [] },
  classical: { text: "Điều vật lý cổ điển dự đoán: các momen ở mọi góc nghiêng, bị lệch mọi lượng từ trên xuống dưới.", facts: () => [] },
  atoms: { text: "Các nguyên tử bạc đang bay. Mỗi nguyên tử bị đẩy lên hoặc xuống cùng một lượng như nhau, một cách ngẫu nhiên.", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "Nơi chúng rơi xuống: hai điểm, spin lên và spin xuống, mỗi điểm một nửa số nguyên tử.", facts: () => [["Sz", '±ħ/2'], ["độ tách (ví dụ)", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "Ba nam châm Stern–Gerlach: dọc theo z, dọc theo x, và lại dọc theo z.", facts: () => [] },
  blocks: { text: "Các vật chặn chùm: chùm xuống của nam châm thứ nhất và chùm −x của nam châm thứ hai bị bỏ đi.", facts: () => [] },
  detectors: { text: "Các bộ đếm sau nam châm cuối: lên và xuống dọc theo z, bằng nhau.", facts: () => [['each', "⅛ số nguyên tử"]] },
  beams: { text: "Các chùm, mỏng dần khi các nguyên tử bị bỏ đi: 1, ½, ¼, rồi ⅛ và ⅛.", facts: () => [["sau z", '½'], ["sau x", '¼'], ["sau z", '⅛ + ⅛']] },
  seqatoms: { text: "Các nguyên tử. Những nguyên tử đã lên dọc theo z rồi +x ra khỏi nam châm cuối lên hoặc xuống dọc theo z một cách ngẫu nhiên.", facts: () => [["P(lên) ở cuối", '0.5']] },
  sphere: { text: "Mặt cầu Bloch: mỗi điểm là trạng thái “spin lên dọc theo hướng đó”. Các điểm đối nhau là các spin ngược nhau.", facts: () => [] },
  bfield: { text: "Một từ trường dọc theo z.", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "Đường đi của spin: một đường tròn ở góc nghiêng cố định. Xác suất lên và xuống giữ nguyên khi nó quay.", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "Hướng của spin trên mặt cầu, tiến động quanh B với tần số Larmor.", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "Xác suất tìm thấy hai hạt tại x₁ và x₂, với trạng thái đối xứng: cao nhất dọc theo đường chéo, nơi chúng ở cùng nhau.", facts: () => [["cả hai ở nửa trái", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "Tương tự với trạng thái phản đối xứng: bằng không suốt dọc đường chéo. Các fermion giống hệt có cùng spin không bao giờ ở cùng một chỗ.", facts: () => [["cả hai ở nửa trái", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "Đường x₁ = x₂, và một điểm trượt dọc theo nó trên mỗi mặt.", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "Một nguồn các cặp spin ở trạng thái đơn: spin toàn phần bằng không, nên dọc theo bất kỳ trục chung nào chúng đều ngược nhau.", facts: () => [] },
  alice: { text: "Máy phân tích của Alice, cố định dọc theo z. Riêng kết quả của cô là một dãy ngẫu nhiên 50/50.", facts: () => [['a', '0°']] },
  bob: { text: "Máy phân tích của Bob, xoay từ 0° đến 180° rồi quay lại. Riêng kết quả của anh cũng là 50/50.", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "Mỗi lần một cặp. Mỗi kết quả (+ đỏ, − xanh) là ngẫu nhiên; khi so sánh, chúng trùng nhau với xác suất sin²(θ/2).", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "Tương quan lượng tử E(θ) = −cos θ, với góc hiện tại được đánh dấu.", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "Một mô hình định xứ đơn giản, trong đó mỗi hạt mang sẵn các chỉ thị: một đường thẳng. Định lý Bell nói không mô hình định xứ nào đạt tới 2√2.", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["giới hạn CHSH", '2']] } },
};
