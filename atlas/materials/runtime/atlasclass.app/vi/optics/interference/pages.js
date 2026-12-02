// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Nhiễu", sub: "hai sóng, vân giao thoa và màng mỏng",
    body: `
      <p class="lede">Chiếu một tia laser qua hai khe hẹp thì ánh sáng trên màn phía sau không phải là hai vạch sáng mà là một dãy vân sáng và vân tối. Nơi các sóng từ hai khe tới cùng pha thì chúng tăng cường nhau; nơi chúng tới lệch nhau nửa bước sóng thì chúng triệt tiêu nhau.</p>
      <p>Trong hình, các đỉnh sóng lan ra từ mỗi khe thành nửa vòng tròn, đỏ từ khe này và lam từ khe kia. Một điểm trượt dọc màn trong khi hai đường đi của nó được so sánh: sáng khi chúng chênh nhau một số nguyên lần bước sóng, tối ở giữa hai vị trí đó.</p>
      <p>Tia sáng không giải thích được điều này; cần coi ánh sáng là sóng. Chương này nêu khi nào các sóng cộng và triệt tiêu nhau, rồi theo quy tắc đó qua khe Young, màng mỏng và lớp phủ, giao thoa kế Michelson và các vòng Newton.</p>
`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "Hai khe",
  },
  {
    kicker: '5.1', title: "Sự chồng chất và tính kết hợp", sub: "sóng cộng lại; cường độ thì không nhất thiết",
    body: `
      <p class="lede">Nơi hai sóng ánh sáng chồng lên nhau, điện trường của chúng cộng lại. Đó là <b>nguyên lý chồng chất</b>, và nó đúng vì các phương trình Maxwell là tuyến tính.</p>
      <p>Hai sóng cùng biên độ <i>A</i> và cùng tần số, lệch pha nhau δ, cộng lại thành một sóng biên độ 2<i>A</i>|cos(δ/2)|. Cường độ tỉ lệ với bình phương biên độ, nên</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>trong đó <i>I</i><sub>0</sub> là cường độ của một sóng riêng lẻ. Khi cùng pha (δ = 0, 2π, …) cường độ là 4<i>I</i><sub>0</sub>, không phải 2<i>I</i><sub>0</sub>: giao thoa <b>tăng cường</b>. Khi lệch nửa chu kì (δ = π, 3π, …) cường độ bằng không: giao thoa <b>triệt tiêu</b>. Năng lượng không mất đi mà chỉ được chuyển chỗ: lấy trung bình theo δ thì cường độ là 2<i>I</i><sub>0</sub>. Trong hình, δ quay một vòng và tổng phình ra rồi biến mất.</p>
      <p>Hiệu đường đi Δ giữa hai sóng cho độ lệch pha</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>nên sáng cần Δ = <i>m</i>λ và tối cần Δ = (<i>m</i> + ½)λ. Điều này chỉ thấy được nếu pha giữa các sóng giữ ổn định: các sóng phải <b>kết hợp</b>. Hai bóng đèn riêng biệt thì không; pha của chúng thay đổi nhiều lần trong một nano giây và các vân bị xóa nhòa. Các thí nghiệm giao thoa chia một chùm thành hai. Ngay cả khi đó, hiệu đường đi vẫn phải nằm trong <b>độ dài kết hợp</b> của ánh sáng: khoảng một micrômét với ánh sáng trắng, đó là lý do màng xà phòng chỉ hiện màu khi mỏng, và lên đến hàng trăm mét với một laser ổn định.</p>
`,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "Hai sóng và tổng của chúng",
  },
  {
    kicker: '5.2', title: "Khe đôi Young", sub: "sáng ở nơi các đường đi chênh nhau số nguyên bước sóng",
    body: `
      <p class="lede">Thí nghiệm của Thomas Young, vào những năm đầu của 1800, là bằng chứng thuyết phục đầu tiên rằng ánh sáng là sóng. Ánh sáng từ một nguồn đi qua hai khe cách nhau một khoảng <i>d</i>; hai khe hoạt động như hai nguồn kết hợp.</p>
      <p>Đến một điểm trên màn xa ở góc θ, đường đi từ một khe dài hơn <i>d</i> sin θ. Vân sáng và vân tối nằm tại</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>Trên màn cách một khoảng <i>L</i>, ở các góc nhỏ (sin θ ≈ tan θ = <i>y</i>/<i>L</i>), các vân sáng cách đều nhau:</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>Một laser heli-neon (λ = ${Y.lam} nm) qua các khe cách nhau ${Y.d} mm lên màn cách ${Y.L.toFixed(2)} m cho các vân cách nhau ${M.Y_DY.toFixed(2)} mm; vân sáng đầu tiên chỉ lệch tâm ${M.Y_TH1.toFixed(3)}°. Đo Δ<i>y</i>, <i>L</i> và <i>d</i> là đo được λ, và đó là cách Young lần đầu tìm ra bước sóng của ánh sáng.</p>
      <p>Trong hình, vẽ theo bước sóng, các khe cách nhau ${M.YF.d}λ và màn cách ${M.YF.L}λ, nên các vân cách nhau khoảng ${M.YF_DY}λ. Đường cong bên cạnh màn là cường độ, cos²(πΔ/λ). (Các khe thực còn có bề rộng; Chương 6 cho thấy điều đó làm mờ các vân ngoài như thế nào.)</p>
`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "Khe đôi Young",
  },
  {
    kicker: '5.3', title: "Màng mỏng", sub: "bong bóng xà phòng và thấu kính tráng phủ",
    body: `
      <p class="lede">Một màng mỏng phản xạ ánh sáng từ cả hai mặt của nó. Hai tia phản xạ chồng lên nhau, và độ dày của màng quyết định hiệu đường đi giữa chúng.</p>
      <p>Tia phản xạ thứ hai đi thêm 2<i>t</i>, qua màng có chiết suất <i>n</i>, nên quang lộ thêm là 2<i>nt</i> (gần tới vuông góc). Thêm một quy tắc nữa: phản xạ trên môi trường có chiết suất <b>lớn hơn</b> làm đảo pha của sóng đi π (nửa bước sóng); phản xạ trên môi trường có chiết suất nhỏ hơn thì không.</p>
      <p>Một <b>lớp phủ chống phản xạ</b> MgF<sub>2</sub> (<i>n</i> = ${M.N_MGF2}) trên thủy tinh (<i>n</i> = ${M.N_GLASS}): cả hai tia phản xạ đều trên môi trường có chiết suất lớn hơn, nên cả hai đều đảo pha, và chỉ 2<i>nt</i> có ý nghĩa. Chúng triệt tiêu nhau khi 2<i>nt</i> = λ/2, tức một lớp phần tư bước sóng:</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>Thủy tinh trần phản xạ ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} ánh sáng ở mỗi mặt; lớp phủ này giảm con số đó xuống khoảng ${pct(M.R_COATED)} tại ${M.AR.lam} nm. Sự triệt tiêu không hoàn toàn vì hai tia phản xạ không bằng nhau, và nó yếu dần về hai đầu của quang phổ, đó là lý do thấu kính tráng phủ trông hơi tím. Trong hình, lớp phủ dày lên từ ${M.FILM.lo} đến ${M.FILM.hi} nm và chỗ lõm của độ phản xạ trượt ngang qua quang phổ, nằm tại λ = 4<i>nt</i>.</p>
      <p>Một <b>màng xà phòng</b> trong không khí chỉ có một lần đảo pha (ở mặt trước), nên nó phản xạ mạnh nhất một bước sóng khi 2<i>nt</i> = (<i>m</i> + ½)λ. Màng mỏng nhất phản xạ mạnh ${M.AR.lam} nm dày ${M.SOAP_T.toFixed(0)} nm. Khi màng chảy xuống mỏng hơn khoảng một phần tư bước sóng nhìn thấy ngắn nhất, mọi màu đều triệt tiêu và màng chuyển đen ngay trước khi vỡ.</p>
`,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "Lớp phủ chống phản xạ",
  },
  {
    kicker: '5.4', title: "Giao thoa kế Michelson", sub: "đo bằng bước sóng",
    body: `
      <p class="lede">Giao thoa kế của Albert Michelson (1881) chia một chùm thành hai bằng một gương bán mạ, gửi hai nửa theo hai nhánh tới các gương, rồi đưa chúng trở lại gặp nhau trên một máy dò.</p>
      <p>Dịch một gương đi một đoạn <i>d</i> làm chuyến đi về của chùm đó dài thêm 2<i>d</i>. Mỗi lần 2<i>d</i> tăng thêm một bước sóng, máy dò trải qua một chu kì sáng-tối, một vân:</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>Đếm được ${M.MICH.N} vân của ánh sáng heli-neon (${M.MICH.lam} nm) nghĩa là gương đã dịch</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>Trong hình, gương đi ${M.MF.hi} bước sóng (vẽ phóng đại nhiều) rồi quay lại, và độ sáng của máy dò lên xuống ${2 * M.MF.hi} lần mỗi chiều.</p>
      <p>Michelson và Morley dùng nó năm 1887 để tìm chuyển động của Trái Đất qua ether truyền ánh sáng, và không thấy gì. Cùng bố trí đó, với các nhánh dài ${M.LIGO.arm} km, là LIGO, nơi lần đầu phát hiện sóng hấp dẫn năm 2015: một sóng biến dạng đi qua cỡ 10<sup>−21</sup> làm chiều dài một nhánh đổi khoảng ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m, khoảng 1/400 bề rộng của một proton.</p>
`,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "Một giao thoa kế Michelson",
  },
  {
    kicker: '5.5', title: "Các vòng Newton", sub: "kiểm tra thấu kính bằng chính các tia phản xạ của nó",
    body: `
      <p class="lede">Đặt một thấu kính cong nhẹ lên một tấm thủy tinh phẳng. Giữa chúng là một cái nêm không khí, dày bằng không ở tâm và dày dần ra ngoài theo <i>t</i> = <i>r</i>²/2<i>R</i> với mặt thấu kính có bán kính <i>R</i>.</p>
      <p>Ánh sáng phản xạ từ mặt dưới của thấu kính và mặt trên của tấm kính. Tia phản xạ thứ hai (trên thủy tinh, từ không khí tới) bị đảo pha; tia thứ nhất thì không. Vì vậy hai tia triệt tiêu nhau ở nơi đoạn đường thêm 2<i>t</i> bằng số nguyên lần bước sóng, kể cả ở tâm, là chỗ tối. Các vòng tối nằm tại</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>Với ánh sáng natri (${M.NR.lam} nm) và <i>R</i> = ${M.NR.R.toFixed(2)} m, ba vòng tối đầu tiên có bán kính ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm. Chúng dồn lại gần nhau khi ra ngoài, vì <i>r</i> chỉ tăng theo √<i>m</i>, và chúng tăng theo √λ: trong hình, bước sóng quét từ ${M.NR.lo} đến ${M.NR.hi} nm và các vòng thở theo.</p>
      <p>Newton mô tả các vòng này trong cuốn <i>Opticks</i> (1704) mà không chấp nhận ánh sáng là sóng. Các thợ quang học vẫn dùng hiệu ứng này: một thấu kính đặt trên một mặt chuẩn có hình dạng đúng cho thấy vài vòng đều, hoặc không có vòng nào, khi nó tốt, và các vòng méo lệch ở nơi nó không tốt.</p>
`,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "Các vòng Newton",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "Một sóng, biên độ 1.", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "Một sóng thứ hai cùng tần số và biên độ, lệch pha δ.", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "Hai sóng cộng lại từng điểm. Biên độ của nó là 2|cos(δ/2)|, cường độ của nó là 4 cos²(δ/2) lần của một sóng.", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "Một vật cản có hai khe hẹp. Ánh sáng từ một nguồn qua cả hai, nên hai khe hoạt động như các nguồn kết hợp.", facts: () => [["d (vẽ)", `${M.YF.d} λ`]] },
  screen: { text: "Màn, với cường độ vẽ bên cạnh: sáng ở nơi hai đường đi chênh nhau số nguyên bước sóng.", facts: () => [["L (vẽ)", `${M.YF.L} λ`], ["khoảng vân ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "Các đỉnh sóng, cách nhau một bước sóng: sóng phẳng tới từ bên trái, nửa vòng tròn lan ra từ mỗi khe. Nơi đỉnh gặp đỉnh thì ánh sáng sáng.", facts: () => [] },
  paths: { text: "Hai đường đi tới một điểm trên màn. Hiệu của chúng Δ, tính theo bước sóng, quyết định điểm đó sáng thế nào.", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `Thủy tinh, chiết suất ${M.N_GLASS}. Khi trần, nó phản xạ ${pct(M.R_BARE)} ánh sáng ở tới vuông góc.`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `Một lớp magie florua, chiết suất ${M.N_MGF2}, giữa không khí và thủy tinh.`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["phần tư bước sóng tại 550 nm", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "Ánh sáng tới gần như thẳng xuống (vẽ nghiêng để phân biệt được các tia phản xạ).", facts: () => [] },
  coatRefl: { text: "Tia phản xạ từ mặt trên của lớp phủ (đỏ) và tia từ thủy tinh bên dưới (lam). Cả hai đều đảo pha; tia lam đi thêm 2nt.", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["triệt tiêu tốt nhất tại", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "Độ phản xạ của mặt tráng phủ trên toàn quang phổ nhìn thấy, so với thủy tinh trần (đường xám).", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["nhỏ nhất tại", `${lm.toFixed(0)} nm`], ["R tại 550 nm", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "Một gương bán mạ đặt nghiêng 45°: nó cho một nửa ánh sáng đi qua và phản xạ một nửa.", facts: () => [] },
  mirror1: { text: "Gương cố định, ở cuối một nhánh.", facts: () => [] },
  mirror2: { text: "Gương di động. Mỗi λ/2 nó dịch làm chuyến đi về dài thêm λ và cho một vân đi qua máy dò.", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["vân đã đi qua", (2 * d).toFixed(2)]]; }) },
  laser: { text: `Một laser heli-neon, ${M.MICH.lam} nm: kết hợp xa hơn nhiều so với hiệu chiều dài của các nhánh.`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "Máy dò, nơi hai chùm hợp lại. Độ sáng của nó là cos²(2πd/λ).", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "Chùm laser, chia thành hai nhánh rồi hợp lại.", facts: () => [] },
  ringsTop: { text: "Các vòng nhìn từ trên xuống, trong ánh sáng phản xạ. Tối ở tâm, nơi thấu kính chạm tấm kính.", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "Độ sáng phản xạ theo một đường kính: sin²(2πt/λ), bằng không ở bất cứ chỗ nào khe hở là bội của λ/2.", facts: () => [] },
  gapPlot: { text: `Độ dày của khe không khí dưới một mặt thấu kính bán kính ${M.NR.R.toFixed(2)} m: t = r²/2R, vài trăm nanômét tại các vòng.`, facts: () => [["t tại r = 1 mm", `${M.gap(1).toFixed(0)} nm`]] },
};
