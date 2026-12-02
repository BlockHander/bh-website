// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Sự phân cực", sub: "phương ánh sáng dao động",
    body: `
      <p class="lede">Ánh sáng là sóng ngang: điện trường của nó dao động vuông góc với hướng truyền. Nó dao động theo hướng nào chính là sự phân cực của nó, mắt không thấy được và có mặt khắp nơi trong công nghệ, từ kính râm đến mọi màn hình LCD.</p>
      <p>Trong hình, ánh sáng không phân cực, dao động theo mọi hướng, gặp hai kính phân cực. Kính thứ nhất cho một nửa đi qua, bây giờ chỉ dao động theo một hướng. Kính thứ hai, quay một góc θ, cho qua một phần cos² θ của nó; ở 90° không có gì đi qua.</p>
      <p>Chương này gọi tên các trạng thái phân cực, rồi theo dõi ánh sáng trở nên phân cực như thế nào: qua một kính phân cực, nhờ phản xạ ở góc Brewster, trong một tinh thể làm chậm một phương, và nhờ tán xạ trên bầu trời.</p>
`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "Ánh sáng qua hai kính phân cực",
  },
  {
    kicker: '7.1', title: "Các trạng thái phân cực", sub: "thẳng, tròn, elip",
    body: `
      <p class="lede">Mọi trường cắt ngang chùm sáng đều là một phần <i>y</i> cộng một phần <i>z</i>. Mỗi phần dao động theo tần số của ánh sáng; điều quan trọng là phần này chậm sau phần kia bao nhiêu, tức pha φ.</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 hoặc π:</b> các phần cùng lên cùng xuống, và trường dao động qua lại dọc theo một đường: phân cực <b>thẳng</b>, ở đây tại ±45°.</li>
        <li><b>φ = ±π/2</b> với hai phần bằng nhau: khi một phần ở đỉnh thì phần kia bằng không, và trường quay với độ dài không đổi: phân cực <b>tròn</b>, đầu mút vạch thành một đường xoắn dọc theo chùm.</li>
        <li>Mọi trường hợp khác: <b>elip</b>, trường hợp tổng quát.</li>
      </ul>
      <p>Trong hình, φ quay một vòng và hình nhìn thẳng ở bên phải lần lượt đi qua cả ba. Ánh sáng từ Mặt Trời hay bóng đèn là <b>không phân cực</b>: hướng của nó đổi ngẫu nhiên quá nhanh để theo dõi, nên trung bình nó không có hướng ưu tiên.</p>
`,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "Trường dọc theo chùm sáng",
  },
  {
    kicker: '7.2', title: "Kính phân cực và định luật Malus", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">Một kính phân cực cho qua phần của trường dọc theo trục truyền qua của nó và hấp thụ phần còn lại. Các tấm phân cực bằng nhựa của Edwin Land (từ 1929) làm điều đó bằng những phân tử dài xếp theo một hướng.</p>
      <p>Ánh sáng phân cực thẳng ở góc θ so với trục giữ lại phần <i>E</i> cos θ, và cường độ tỉ lệ với bình phương của trường, nên</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>Đây là định luật Malus (Étienne-Louis Malus, 1809). Ánh sáng không phân cực, lấy trung bình theo mọi hướng, mất đúng một nửa ở kính phân cực thứ nhất, vì trung bình của cos² θ là ½.</p>
      <p>Hai kính phân cực ở 90° không cho gì đi qua. Chèn một kính thứ ba vào giữa ở 45° thì ánh sáng lại đi qua: ½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}, một phần tám ban đầu. Mỗi kính phân cực không chỉ chặn; nó đặt một hướng mới. Màn hình LCD hoạt động như vậy: một tinh thể lỏng giữa hai kính phân cực vuông góc xoay hướng của ánh sáng, hoặc không, từng điểm ảnh một.</p>
`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "Định luật Malus",
  },
  {
    kicker: '7.3', title: "Phân cực do phản xạ", sub: "Góc Brewster",
    body: `
      <p class="lede">Ánh sáng phản xạ từ thủy tinh hay nước phản xạ khác nhau với hai phần của nó: <b>s</b>, trường vuông góc với mặt phẳng tới, và <b>p</b>, trường nằm trong nó.</p>
      <p>Ở một góc, phần p không phản xạ chút nào, và ánh sáng phản xạ hoàn toàn phân cực s. David Brewster tìm ra nó năm 1815:</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>Với thủy tinh (<i>n</i> = ${M.BR.n2.toFixed(2)}) θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°, với nước ${M.TH_B_WATER.toFixed(1)}°. Ở góc đó, tia phản xạ và tia khúc xạ vuông góc đúng 90° với nhau: trường p trong thủy tinh sẽ phải bức xạ thẳng dọc theo phương phản xạ, điều mà một điện tích dao động không thể làm.</p>
      <p>Trong hình, góc quét từ ${M.BR.lo}° đến ${M.BR.hi}°. Khi tới vuông góc, cả hai phần phản xạ ${(M.R0 * 100).toFixed(0)}%; tại θ<sub>B</sub> p rơi về 0 trong khi s là ${(f.Rs * 100).toFixed(1)}%. Ánh chói từ mặt đường hay mặt hồ phần lớn phân cực nằm ngang vì lý do này, nên kính râm phân cực có trục truyền qua thẳng đứng.</p>
`,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "Góc Brewster",
  },
  {
    kicker: '7.4', title: "Lưỡng chiết và bản sóng", sub: "một phương chậm hơn phương kia",
    body: `
      <p class="lede">Trong một số tinh thể, ánh sáng phân cực dọc theo một trục truyền chậm hơn dọc theo trục kia: tinh thể có hai chiết suất. Của canxit là ${M.CC.no.toFixed(3)} và ${M.CC.ne.toFixed(3)}, khác nhau đến mức một khối canxit cho thấy hai ảnh của bất cứ thứ gì nhìn qua nó.</p>
      <p>Một bản mỏng cắt với cả hai trục nằm ngang chùm làm phần chậm bị trễ một pha</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>Gửi vào ánh sáng phân cực ở 45° so với các trục, để hai phần bằng nhau. Một <b>bản phần tư sóng</b> (Γ = π/2) biến nó thành tròn; một <b>bản nửa sóng</b> (Γ = π) biến nó lại thành thẳng, lật sang đường chéo kia. Hình quét Γ từ 0 đến π rồi quay lại.</p>
      <p>Thạch anh chỉ chênh Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}, nên bản phần tư sóng cho ánh sáng natri (${M.QZ.lam} nm) dày ${M.QUARTER.toFixed(1)} µm; bằng canxit nó sẽ dày ${M.QUARTER_CALCITE.toFixed(2)} µm, quá mỏng để chế tạo. Phân cực tròn là cách nhiều kính xem phim 3D gửi một hình khác nhau đến mỗi mắt.</p>
`,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "Một bản sóng",
  },
  {
    kicker: '7.5', title: "Phân cực do tán xạ", sub: "bầu trời xanh, hoàng hôn đỏ",
    body: `
      <p class="lede">Ánh sáng Mặt Trời làm các êlectron trong mỗi phân tử không khí dao động dọc theo trường của nó. Một điện tích dao động bức xạ theo mọi hướng trừ dọc theo đường chuyển động của chính nó.</p>
      <p>Các phân tử nhỏ hơn nhiều so với bước sóng, nên chúng tán xạ tỉ lệ với 1/λ⁴ (Lord Rayleigh, 1871). Ánh sáng lam 450 nm tán xạ mạnh gấp ${M.BLUE_RED.toFixed(2)} lần ánh sáng đỏ 700 nm, và bầu trời có màu xanh lam. (Ánh sáng Mặt Trời có ít tím hơn, và mắt ta kém nhạy với nó, nên bầu trời không có màu tím.) Lúc hoàng hôn, ánh sáng đi qua nhiều không khí đến mức phần lớn ánh sáng lam bị tán xạ ra ngoài trên đường đi, để lại màu đỏ.</p>
      <p>Nhìn bầu trời ở 90° so với Mặt Trời: ánh sáng đến mắt bạn chỉ có thể đến từ dao động vuông góc với tầm nhìn của bạn, nên nó phân cực mạnh. Trong hình, ánh sáng tán xạ thẳng lên chỉ dao động dọc theo <i>z</i>. Xoay kính râm phân cực trong khi nhìn vào đó thì bầu trời tối đi; ong mật đọc mô hình này để định hướng.</p>
`,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "Tán xạ Rayleigh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "Phần y của điện trường, một sóng cosin dọc theo chùm sáng.", facts: () => [] },
  eZ: { text: "Phần z, cùng sóng đó nhưng trễ đi một pha φ.", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "Trường tổng tại mỗi điểm dọc theo chùm: phần y và phần z cộng lại như các mũi tên.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "Chùm sáng nhìn thẳng đầu: đường mà đầu mút của trường vạch ra trong một chu kì. Một đường thẳng, một đường tròn hoặc một elip.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "Ánh sáng không phân cực, trường của nó dao động theo các hướng thay đổi ngẫu nhiên.", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "Kính phân cực thứ nhất, trục truyền qua thẳng đứng. Nó cho một nửa ánh sáng không phân cực đi qua.", facts: () => [['passes', "½ I₀"]] },
  between: { text: "Ánh sáng giữa hai kính phân cực: phân cực thẳng dọc theo trục thứ nhất.", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "Kính phân cực thứ hai (kính phân tích), quay θ so với kính thứ nhất.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "Ánh sáng qua cả hai: phân cực dọc theo trục thứ hai, với cường độ ½ I₀ cos² θ.", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "Định luật Malus: cường độ qua cả hai kính phân cực theo góc giữa chúng.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `Thủy tinh, n = ${M.BR.n2.toFixed(2)}.`, facts: () => [["Góc Brewster", deg(M.TH_B)]] },
  incident: { text: "Ánh sáng không phân cực tới: các phần s (ra khỏi trang) và p (trong trang) bằng nhau.", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "Ánh sáng phản xạ. Phần p của nó biến mất ở góc Brewster, để lại nó phân cực s hoàn toàn.", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s phản xạ", pct(r.Rs)], ["p phản xạ", pct(r.Rp)]]; }) },
  refracted: { text: "Ánh sáng đi vào thủy tinh, bị bẻ lại gần pháp tuyến theo định luật Snell.", facts: s => fx(s, 'brewster', c => [["góc khúc xạ", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "Phần ánh sáng s và p phản xạ từ không khí vào thủy tinh ở mỗi góc (các phương trình Fresnel). Đường cong p chạm không tại góc Brewster.", facts: () => [['head-on', pct(M.R0)], ["p bằng không tại", deg(M.TH_B)]] },
  plate: { text: "Một bản sóng: một lát tinh thể lưỡng chiết với hai trục của nó nằm ngang chùm.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["độ dày thạch anh", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "Trục nhanh (đỏ) và trục chậm (lam). Ánh sáng phân cực dọc theo trục chậm bị trễ lại.", facts: () => [["thạch anh, nhanh", `n = ${M.QZ.no}`], ["thạch anh, chậm", `n = ${M.QZ.ne}`]] },
  inLight: { text: "Ánh sáng tới, phân cực thẳng ở 45° so với các trục.", facts: () => [] },
  outLight: { text: "Ánh sáng ra: phần chậm của nó bị trễ một lượng Γ.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "Ánh sáng ra, nhìn thẳng đầu: một đường thẳng tại Γ = 0, một đường tròn ở phần tư sóng, đường chéo kia ở nửa sóng.", facts: () => [["thạch anh phần tư sóng", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "Ánh sáng Mặt Trời, không phân cực: trường của nó dọc theo y và dọc theo z với phần bằng nhau.", facts: () => [] },
  molecule: { text: "Một phân tử không khí, nhỏ hơn bước sóng khoảng một nghìn lần. Các êlectron của nó dao động theo trường và bức xạ.", facts: () => [] },
  scatterUp: { text: "Ánh sáng tán xạ thẳng lên. Dao động y không thể bức xạ dọc theo đường của chính nó, nên chỉ phần z đi theo hướng này: phân cực.", facts: () => [] },
  forward: { text: "Chùm tiếp tục đi, với một ít ánh sáng lam của nó bị tán xạ ra ngoài.", facts: () => [] },
  scatterPlot: { text: "Tán xạ Rayleigh theo bước sóng, so với ánh sáng đỏ ở 700 nm.", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
