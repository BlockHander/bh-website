// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "Chương 5", title: "Nguyên tử", sub: "từ hạt nhân đến quỹ đạo lượng tử hóa rồi đến sóng vật chất",
    body: `
      <p class="lede">Năm 1900, chưa ai biết bên trong nguyên tử trông như thế nào. Trong ba mươi năm, năm thí nghiệm đã dựng nên bức tranh: một hạt nhân nhỏ xíu mà nặng; ánh sáng chỉ phát ra ở những bước sóng rõ nét; các mức năng lượng; electron chỉ mất năng lượng theo từng phần cố định; và electron nhiễu xạ như sóng.</p>
      <p>Hình này cho thấy mô hình Bohr năm 1913, chiếc cầu nối giữa chúng. Electron chỉ quay quanh proton trên một số quỹ đạo nhất định, với năng lượng <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>. Khi nhảy từ <i>n</i> = 3 xuống <i>n</i> = 2, nó phát ra một photon ${f(M.EX3_E, 2)} eV: vạch đỏ của hydrogen ở ${f(M.EX3_L, 0)} nm.</p>
      <p>Mô hình Bohr không phải lời cuối cùng, và cơ học lượng tử thay các quỹ đạo của nó bằng hàm sóng. Nhưng nó cho đúng chính xác các mức năng lượng của hydrogen, và nhờ nó mà các ý tưởng được kết nối với nhau.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "Một electron nhảy từ n = 3 xuống n = 2",
  },
  {
    kicker: '5.1', title: "Hạt nhân", sub: "Tán xạ Rutherford",
    body: `
      <p class="lede">J. J. Thomson hình dung nguyên tử là một quả cầu điện tích dương với các electron rải rác bên trong. Rồi năm 1909, Geiger và Marsden bắn các hạt alpha vào lá vàng dày vài trăm nguyên tử. Gần như tất cả đi thẳng qua, nhưng khoảng 1 trong 8000 hạt bật ngược lại với góc lớn hơn 90°.</p>
      <p>Điện tích phân bố rộng không thể làm được điều đó. Năm 1911, Rutherford chỉ ra rằng kết quả chỉ phù hợp nếu toàn bộ điện tích dương, và gần như toàn bộ khối lượng, nằm trong một <b>hạt nhân</b> nhỏ xíu. Một hạt alpha đi qua với tham số va chạm <i>b</i> bị đẩy theo một đường hyperbol và bị lệch một góc θ, với</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>trong đó <i>d</i> là khoảng cách tiến gần nhất khi đối đầu, tại đó toàn bộ động năng đã biến thành thế năng điện.</p>
      <p><b>Ví dụ.</b> Một hạt alpha ${M.RU.K} MeV (điện tích 2<i>e</i>) bay thẳng vào vàng (<i>Z</i> = ${M.RU.Z}). Với <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>Vậy hạt nhân có đường kính nhỏ hơn 30 fm (bán kính hạt nhân vàng khoảng ${f(M.RU.R, 0)} fm), so với nguyên tử rộng khoảng 0.14 nm: nhỏ hơn cỡ 20,000 lần. Một hạt alpha nhắm vào điểm cách tâm trong khoảng <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm sẽ bị lệch hơn 90°.</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "Hầu hết hạt alpha đi qua; một vài hạt bật ngược lại",
  },
  {
    kicker: '5.2', title: "Phổ vạch", sub: "công thức Rydberg",
    body: `
      <p class="lede">Chất khí nóng của một nguyên tố không phát sáng theo đường cong liên tục của Planck. Nó phát ra ánh sáng ở một vài bước sóng rõ nét, vân tay của nó, và hấp thụ đúng những bước sóng ấy từ ánh sáng đi qua nó. Các vạch nhìn thấy của hydrogen nằm ở ${BAL.map(l => f(l, 1)).join(', ')} nm.</p>
      <p>Năm 1885, Balmer tìm ra quy luật; Rydberg khái quát hóa nó. Mọi vạch của hydrogen đều phù hợp với</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>với các số nguyên <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>. Mỗi <i>n<sub>f</sub></i> cho một dãy: <i>n<sub>f</sub></i> = 1 là dãy Lyman trong vùng tử ngoại, 2 là dãy Balmer trong vùng nhìn thấy, 3 là dãy Paschen trong vùng hồng ngoại. Khi <i>n<sub>i</sub></i> tăng, các vạch dồn lại về một giới hạn.</p>
      <p><b>Ví dụ.</b> Vạch Balmer đầu tiên, <i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>Dãy Balmer kết thúc ở <i>n<sub>i</sub></i> → ∞: λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm. Những số nguyên trong công thức về ánh sáng là một gợi ý rằng có thứ gì đó trong nguyên tử được đếm.</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "Ba dãy, mỗi dãy dồn về một giới hạn",
  },
  {
    kicker: '5.3', title: "Mô hình Bohr", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">Một electron quay tròn thì có gia tốc, và theo vật lí cổ điển nó sẽ bức xạ, xoắn vào trong và rơi vào proton trong khoảng 10<sup>−11</sup> s. Bohr đơn giản là cấm điều đó. Các tiên đề của ông: electron chỉ chuyển động trên những quỹ đạo mà momen động lượng của nó là một số nguyên lần ħ = <i>h</i>/2π; ở đó nó không bức xạ; và nó chỉ phát hoặc hấp thụ một photon khi nhảy giữa các quỹ đạo, với <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>.</p>
      <p>Kết hợp <i>mvr</i> = <i>n</i>ħ với lực Coulomb <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>Trạng thái cơ bản có <i>n</i> = 1, thấp hơn một electron tự do đứng yên 13.6 eV: đó là năng lượng ion hóa của hydrogen. Ở đó electron chuyển động với tốc độ 2.19 × 10<sup>6</sup> m/s, khoảng <i>c</i>/137.</p>
      <p><b>Ví dụ.</b> Một bước nhảy từ <i>n</i> = 3 xuống <i>n</i> = 2:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>Công thức Bohr chính là công thức Rydberg, với <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> được suy ra thay vì khớp từ thực nghiệm. Nó không đúng với các nguyên tử có nhiều hơn một electron, và chính các quỹ đạo hóa ra là sai; các mức năng lượng vẫn đúng trong cơ học lượng tử.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "Quỹ đạo ở n²a₀, mức năng lượng ở −13.6/n²",
  },
  {
    kicker: '5.4', title: "Thí nghiệm Franck–Hertz", sub: "các mức năng lượng, qua va chạm",
    body: `
      <p class="lede">Phổ vạch cho thấy các mức năng lượng qua ánh sáng. Năm 1914, James Franck và Gustav Hertz tìm ra chúng bằng cách cho electron va vào nguyên tử.</p>
      <p>Các electron từ catot nóng được tăng tốc qua hơi thủy ngân về phía một lưới ở hiệu điện thế <i>V</i>. Sau lưới, một hiệu điện thế ngược nhỏ đẩy lùi mọi electron còn lại quá ít năng lượng, nên dòng điện ở bản cực đếm các electron đến nơi mà vẫn còn năng lượng dư.</p>
      <p>Khi <i>V</i> tăng, dòng điện tăng, cho đến khi <i>V</i> đạt ${M.FH.ex} V. Khi đó nó giảm mạnh: các electron có ${M.FH.ex} eV giờ có thể truyền đúng năng lượng ấy cho một nguyên tử thủy ngân, đưa nó lên trạng thái kích thích đầu tiên, và còn lại không có gì. Ở ${(2 * M.FH.ex).toFixed(1)} V chúng làm được điều đó hai lần, ở ${(3 * M.FH.ex).toFixed(1)} V ba lần. Các va chạm với năng lượng thấp hơn là va chạm đàn hồi: một nguyên tử thủy ngân hoặc nhận ${M.FH.ex} eV hoặc không nhận gì.</p>
      <p>Các nguyên tử bị kích thích sau đó rơi trở về và phát ra ánh sáng tử ngoại ở</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>đó là vạch mạnh 253.7 nm của thủy ngân. Cùng một khoảng cách năng lượng, được thấy qua va chạm và qua ánh sáng.</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "Sụt giảm sau mỗi 4.9 vôn",
  },
  {
    kicker: '5.5', title: "Sóng vật chất", sub: "λ = h/p",
    body: `
      <p class="lede">Nếu ánh sáng, một loại sóng, lại gồm các hạt, thì có lẽ các hạt cũng là sóng. Năm 1924, Louis de Broglie đề xuất rằng mọi hạt đều có một bước sóng</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Điều này giải thích quy tắc của Bohr: một quỹ đạo được phép khi một số nguyên lần bước sóng vừa khít quanh nó, 2π<i>r</i> = <i>n</i>λ, mà với λ = <i>h</i>/<i>mv</i> chính là <i>mvr</i> = <i>n</i>ħ. Trên bất kì quỹ đạo nào khác, sóng sẽ giao thoa với chính nó và triệt tiêu.</p>
      <p>Với một electron được tăng tốc qua <i>V</i> vôn, <i>p</i> = √(2<i>meV</i>) và λ = 1.226 nm/√<i>V</i>.</p>
      <p><b>Ví dụ.</b> Năm 1927, Davisson và Germer bắn các electron ${M.DG.V} eV vào một tinh thể nickel và thấy một phản xạ mạnh ở ${M.DG.th}°. Bước sóng dự đoán là</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>Coi các hàng nguyên tử trên bề mặt (<i>d</i> = ${M.DG.d} nm) như một cách tử, cực đại cần <i>d</i> sin θ = λ: (${M.DG.d})(sin ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm. Electron nhiễu xạ.</p>
      <p>Một quả bóng chày được ném (0.145 kg ở 40 m/s) có λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m: quá nhỏ để bất kì hiệu ứng sóng nào lộ ra. Sóng vật chất chỉ quan trọng ở quy mô nguyên tử, nơi chúng là đối tượng của cơ học lượng tử.</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "Electron như sóng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "Một hạt nhân vàng, vẽ phóng to rất nhiều: bán kính của nó khoảng 7 fm, và nó chứa 79 proton và 118 neutron.", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "Vòng tròn của khoảng cách tiến gần nhất khi đối đầu: nơi một hạt alpha 7.7 MeV dừng lại và quay ngược.", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "Các hạt alpha được bắn với những tham số va chạm khác nhau. Nhắm càng gần, góc lệch càng lớn.", facts: () => [["b cho 90°", `${f(M.EX1_B90, 1)} fm`], ["b cho 162°", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "Nguyên tử của Thomson trải đều điện tích, nên không hạt alpha nào bị lệch quá một phần nhỏ của một độ.", facts: () => [] },
  lyman: { text: "Dãy Lyman: các bước nhảy xuống n = 1, tất cả đều trong vùng tử ngoại.", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "Dãy Balmer: các bước nhảy xuống n = 2. Bốn vạch đầu của nó nhìn thấy được.", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "Dãy Paschen: các bước nhảy xuống n = 3, trong vùng hồng ngoại.", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "Các quỹ đạo Bohr n = 1, 2, 3, với bán kính a₀, 4a₀, 9a₀.", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "Proton, hạt nhân của hydrogen.", facts: () => [] },
  electron: { text: "Electron, ở trạng thái dừng: momen động lượng nħ, không bức xạ.", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "Photon từ bước nhảy 3 → 2: vạch Hα.", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "Các mức năng lượng của hydrogen, Eₙ = −13.6 eV / n². Số không là một electron tự do đứng yên.", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "Catot, hơi thủy ngân, lưới ở +V, và một bản cực giữ thấp hơn lưới một chút.", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "Một electron đi qua ống. Năng lượng của nó tăng theo quãng đường cho đến khi nó có thể kích thích một nguyên tử.", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "Các nguyên tử thủy ngân, bị va chạm tại nơi electron có đúng 4.9 eV.", facts: () => [["trạng thái kích thích đầu tiên", `${M.FH.ex} eV`]] },
  uv: { text: "Các photon tử ngoại mà các nguyên tử bị kích thích phát ra.", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "Dòng điện ở bản cực theo hiệu điện thế lưới: các đỉnh cách nhau 4.9 V, mỗi đỉnh theo sau là một lần sụt mạnh.", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "Một sóng de Broglie quanh một quỹ đạo, với n bước sóng nguyên. Chỉ những sóng này vừa khít mà không triệt tiêu.", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "Bề mặt của một tinh thể nickel.", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "Các electron được tăng tốc qua 54 V.", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "Cường độ tán xạ theo góc (vẽ dạng đồ thị cực): một đỉnh ở 50°, đúng như nhiễu xạ của sóng 0.167 nm dự đoán.", facts: () => [['θ', `${M.DG.th}°`], ["d sin θ", `${M.DG_LX.toFixed(3)} nm`]] },
};
