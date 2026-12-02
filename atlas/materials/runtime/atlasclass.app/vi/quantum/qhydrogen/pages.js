// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nguyên tử hiđrô", sub: "một proton, một electron, giải chính xác",
    body: `
      <p class="lede">Hiđrô là nguyên tử duy nhất mà cơ học lượng tử giải chính xác. Năm 1926, Erwin Schrödinger đưa lực hút Coulomb của proton vào phương trình mới của ông, và kết quả là các mức năng lượng của Bohr, không cần các quỹ đạo đặt ra tùy ý của Bohr, cùng với hình dạng của các trạng thái, tức các <b>obitan</b>.</p>
      <p>Hình cho thấy ba trong số đó dưới dạng các đám mây điểm: mỗi điểm là một nơi có thể tìm thấy electron, được vẽ ngẫu nhiên theo |ψ|<sup>2</sup>. Trạng thái cơ bản 1s là một quả cầu, 2p có hai thùy, và 3d<sub><i>z</i>²</sub> có hai thùy và một vòng. Mỗi trạng thái quay chậm quanh trục của nó, để nhắc rằng chúng là các vật ba chiều.</p>
      <p>Mỗi trạng thái được xác định bởi ba số nguyên: <i>n</i> (năng lượng và kích thước), ℓ (momen động lượng và hình dạng) và <i>m</i> (định hướng). Chương này tìm xem chúng đến từ đâu, và chúng giải thích điều gì: phổ của hiđrô và cách sắp xếp của bảng tuần hoàn.</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "Ba trạng thái của một electron",
  },
  {
    kicker: '6.1', title: "Một thế xuyên tâm", sub: "tách r khỏi các góc",
    body: `
      <p class="lede">Electron chịu lực hút Coulomb của proton, lực này chỉ phụ thuộc vào khoảng cách <i>r</i>:</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>Với mọi thế chỉ phụ thuộc vào <i>r</i>, phương trình Schrödinger trong tọa độ cầu tách biến được. Mỗi trạng thái dừng là một phần bán kính nhân với một phần góc:</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>Các phần góc, tức các <b>hàm điều hòa cầu</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, giống nhau với mọi thế xuyên tâm (6.2). Chỉ phương trình bán kính mới biết đến <i>V</i>. Với <i>u</i> = <i>rR</i>, nó trở thành một bài toán một chiều, như các bài ở chương 3, trong một <b>thế hiệu dụng</b>:</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>Số hạng thêm vào là một <b>hàng rào ly tâm</b>: momen động lượng càng lớn, nó càng đẩy electron ra xa hạt nhân. Giải phương trình cho ra trạng thái cơ bản và độ dài tự nhiên của nguyên tử, <b>bán kính Bohr</b>:</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>Nói chặt chẽ, proton cũng chuyển động. Dùng <b>khối lượng rút gọn</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) thay cho <i>m</i><sub>e</sub> làm mọi mức năng lượng giảm đi một hệ số ${M.MU_RED.toFixed(5)}. Hiệu chỉnh đó có trong mọi con số của chương này.</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "Trạng thái cơ bản, 1s",
  },
  {
    kicker: '6.2', title: "Mômen động lượng", sub: "L² và một thành phần, không bao giờ cả ba",
    body: `
      <p class="lede">Momen động lượng <b>L</b> = <b>r</b> × <b>p</b> trở thành ba toán tử không giao hoán: [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, và tương tự theo thứ tự hoán vị vòng quanh. Vì vậy không trạng thái nào có vectơ <b>L</b> xác định. Điều có thể xác định đồng thời là độ lớn của nó và một thành phần, theo quy ước là <i>L<sub>z</sub></i>:</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>với ℓ = 0, 1, 2, … và <i>m</i> = −ℓ, …, ℓ: 2ℓ + 1 giá trị. Hình vẽ ℓ = 2. Độ lớn là √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ, nhưng <i>L<sub>z</sub></i> chỉ có thể là 2ħ, ħ, 0, −ħ hoặc −2ħ. Vì thế <b>L</b> nằm trên một trong năm hình nón, tạo một góc xác định với <i>z</i>, còn các thành phần <i>x</i> và <i>y</i> của nó thì bất định (vẽ như <b>L</b> quay quanh hình nón).</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>Ngay cả <i>m</i> = ℓ cũng để <b>L</b> lệch trục ${M.CONES[0].deg.toFixed(1)}°: nếu nó nằm dọc theo <i>z</i>, thì <i>L<sub>x</sub></i> và <i>L<sub>y</sub></i> đều được biết là bằng không, điều mà giao hoán tử không cho phép. Các chữ s, p, d, f cho ℓ = 0, 1, 2, 3 bắt nguồn từ các mô tả vạch phổ ở thế kỷ 19: sharp, principal, diffuse, fundamental.</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "Năm hình nón cho ℓ = 2",
  },
  {
    kicker: '6.3', title: "Các mức năng lượng và phổ", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">Phương trình bán kính chỉ có nghiệm chuẩn hóa được tại</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>với ℓ = 0 đến <i>n</i> − 1. Năng lượng chỉ phụ thuộc vào <i>n</i>, nên mức <i>n</i> chứa <i>n</i><sup>2</sup> trạng thái (2<i>n</i><sup>2</sup> nếu tính cả spin). Với khối lượng rút gọn, <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV, đúng bằng năng lượng ion hóa đo được của hiđrô. Trong hình, các mức đứng thành từng cột theo ℓ.</p>
      <p>Một bước nhảy giữa các mức phát ra hoặc hấp thụ một photon mang hiệu năng lượng, cho ta <b>công thức Rydberg</b> (tìm ra từ các vạch phổ năm 1888):</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>Các bước nhảy xuống <i>n</i> = 1 là dãy <b>Lyman</b> thuộc tử ngoại, xuống <i>n</i> = 2 là dãy <b>Balmer</b> thuộc ánh sáng nhìn thấy (Hα ${nm(M.H_A)} nm, đỏ; Hβ ${nm(M.H_B)} nm), xuống <i>n</i> = 3 là dãy <b>Paschen</b> thuộc hồng ngoại. (Các bước sóng ở đây là trong chân không; trong không khí Hα là 656.3 nm.)</p>
      <p>Không phải bước nhảy nào cũng xảy ra. Một photon mang một đơn vị momen động lượng, nên trong các chuyển dời thông thường (lưỡng cực điện), ℓ đổi đúng một đơn vị: <b>Δℓ = ±1</b>. Hình theo dõi một electron: một photon tử ngoại ${nm(M.ABS_41)} nm nâng nó từ 1s lên 4p; nó rơi xuống 3d (${nm(M.PA_A)} nm, Paschen α), xuống 2p (${nm(M.H_A)} nm, Hα) và xuống 1s (${nm(M.LY_A)} nm, Lyman α). Trạng thái 2s không có trạng thái thấp hơn nào cách một đơn vị ℓ, nên nó sống khoảng 0.12 s, lâu hơn 2p (1.6 ns) cỡ 80 triệu lần.</p>
      <p>Các hiệu ứng tinh tế hơn làm các mức này tách nhẹ: thuyết tương đối và tương tác spin–quỹ đạo (<b>cấu trúc tinh tế</b>, cỡ α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> của năng lượng, với α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}), và từ tính của proton, có độ tách 5.9 × 10<sup>−6</sup> eV của 1s cho ra vạch vô tuyến 21 cm dùng để lập bản đồ hiđrô khắp thiên hà.</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "Lên bằng một photon, xuống bằng ba",
  },
  {
    kicker: '6.4', title: "Các hàm sóng bán kính", sub: "electron ở cách xa bao nhiêu",
    body: `
      <p class="lede">Xác suất tìm thấy electron giữa <i>r</i> và <i>r</i> + <i>dr</i>, theo mọi hướng, là mật độ xác suất bán kính, có tính đến diện tích của mỗi lớp vỏ cầu:</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>Với 1s, nó cực đại tại <i>r</i> = <i>a</i><sub>0</sub>, bán kính Bohr, nhưng giá trị trung bình của nó nằm xa hơn, do đuôi dài:</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>Vùng tô đậm là xác suất tìm thấy electron trong phạm vi <i>r</i>. Trong phạm vi một bán kính Bohr, nó là 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}: electron ở ngoài thường hơn ở trong.</p>
      <p>Mỗi <i>R</i><sub><i>n</i>ℓ</sub> có <i>n</i> − ℓ − 1 <b>nút bán kính</b>, các mặt cầu mà electron không bao giờ được tìm thấy: 2s có một nút, tại <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>. Các trạng thái có ℓ = <i>n</i> − 1 không có nút nào, và cực đại tại <i>n</i><sup>2</sup><i>a</i><sub>0</sub> (4<i>a</i><sub>0</sub> với 2p, 9<i>a</i><sub>0</sub> với 3d): các bán kính quỹ đạo của Bohr, với tư cách khoảng cách có khả năng nhất. Nguyên tử lớn lên theo <i>n</i><sup>2</sup>: ở các trạng thái <i>n</i> = 100, hiđrô rộng cỡ một micrômét.</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "Khả dĩ nhất tại a₀, trung bình 1.5 a₀",
  },
  {
    kicker: '6.5', title: "Obitan và các số lượng tử", sub: "n, ℓ, m: các hình dạng của hóa học",
    body: `
      <p class="lede">Một obitan là |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup> được vẽ trong không gian. Hình dạng của nó đến từ <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, kích thước từ <i>R</i><sub><i>n</i>ℓ</sub>.</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>Các trạng thái s có dạng cầu. 2p<sub><i>z</i></sub> triệt tiêu trên mặt phẳng θ = 90°: hai thùy dọc theo <i>z</i>. 3d<sub><i>z</i>²</sub> triệt tiêu trên hai hình nón tại θ = 54.7° và 125.3°, nơi 3 cos<sup>2</sup>θ = 1: hai thùy và một vòng. Mỗi obitan có ℓ nút góc (mặt phẳng hoặc hình nón) và <i>n</i> − ℓ − 1 nút bán kính, tổng cộng <i>n</i> − 1.</p>
      <p>Các đám mây trong hình mỗi đám có ${M.CLOUD_N} điểm, vẽ ngẫu nhiên theo các mật độ này, ở các tỉ lệ khác nhau (xem các thanh chia độ). Các trạng thái <i>m</i> = ±1 là các vòng quanh <i>z</i>; các nhà hóa học cộng chúng theo từng cặp để được các obitan p<sub><i>x</i></sub> và p<sub><i>y</i></sub> thực, là bản sao của p<sub><i>z</i></sub> dọc theo các trục khác.</p>
      <p>Trong các nguyên tử có nhiều electron hơn, các ký hiệu đó vẫn dùng được, dù năng lượng bây giờ cũng phụ thuộc vào ℓ. Thêm spin của electron (<i>m<sub>s</sub></i> = ±½, chương 7) và quy tắc rằng không có hai electron nào cùng chung cả bốn số, thì các lớp vỏ chứa 2, 8, 18, 32 electron: các hàng của bảng tuần hoàn.</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "Hai thùy và một vòng: 3d",
  },
];

export const PLATES = {
  nuclei: { text: "Proton, trục z và một thanh chia độ cho mỗi đám mây. Proton quá nhỏ để thấy được ở tỉ lệ này.", facts: () => [["bán kính proton", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "Trạng thái cơ bản 1s: một đám mây hình cầu, đậm đặc nhất ở proton.", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "Trạng thái 2p với m = 0 (2p_z): hai thùy dọc theo z, không có gì trên mặt phẳng ở giữa.", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "Trạng thái 3d với m = 0 (3d_z²): hai thùy dọc theo z và một vòng quanh giữa, bị chia ra bởi hai hình nón không.", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "Trục z: phương mà thành phần của L xác định rõ.", facts: () => [] },
  cones: { text: "Với ℓ = 2, L chỉ có thể nằm trên một trong năm hình nón, mỗi m một hình. Mọi hình nón có cùng độ dài đường sinh, √6 ħ.", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "Vectơ momen động lượng: độ lớn và thành phần z của nó xác định, các thành phần x và y thì không, vẽ như một vòng quay quanh hình nón.", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["góc so với z", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "Thành phần z Lz = mħ, một số nguyên lần ħ.", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "Các mức năng lượng, xếp thành cột theo ℓ (s, p, d, f). Trong hiđrô, năng lượng chỉ phụ thuộc vào n.", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0: trên mức này electron không còn bị liên kết.", facts: () => [["năng lượng ion hóa", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "Electron nhảy 1s → 4p → 3d → 2p → 1s: ℓ đổi một đơn vị ở mỗi bước.", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "Các photon: xanh được hấp thụ, đỏ được phát ra. Mỗi photon mang đúng năng lượng giữa hai mức, nên bước sóng của nó là λ = hc/ΔE.", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "P(r) của 1s: một đỉnh duy nhất tại a₀.", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "P(r) của 2s: một gò nhỏ phía trong, một nút tại 2a₀, rồi đỉnh chính.", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "P(r) của 2p: một đỉnh tại 4a₀, không có nút.", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "P(r) của 3d: một đỉnh tại 9a₀, không có nút.", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "Vùng tô đậm: xác suất tìm thấy một electron 1s ở gần hơn r.", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "Khoảng cách khả dĩ nhất (nét đứt, a₀) và giá trị trung bình (nét liền, 1.5a₀) với 1s.", facts: () => [["khả dĩ nhất", "1 a₀"], ['average', "1.5 a₀"]] },
};
