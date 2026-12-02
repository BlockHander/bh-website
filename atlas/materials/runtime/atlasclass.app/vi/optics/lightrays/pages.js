// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Ánh sáng và tia sáng", sub: "tốc độ, chiết suất và đường đi của ánh sáng",
    body: `
      <p class="lede">Ánh sáng từ A tới B bằng rất nhiều đường đi có thể hình dung, nhưng nó chỉ đi theo một. Qua ranh giới giữa không khí và thủy tinh, đường đó bị bẻ cong.</p>
      <p>Trong hình, một đường đi thử chạy từ A trong không khí đến B trong thủy tinh, cắt mặt phân cách tại một điểm trượt qua lại. Đồ thị bên dưới cộng độ dài của từng đoạn, có trọng số theo việc ánh sáng đi chậm thế nào ở đó. Đường đi mà ánh sáng thực sự theo nằm ở đáy của đường cong đó.</p>
      <p>Chương này dựng quang hình học từ chính một ý tưởng đó. Ánh sáng đi với tốc độ <i>c</i>/<i>n</i> trong một vật liệu; nó theo đường đi mất ít thời gian nhất (nguyên lý Fermat); và từ đó suy ra định luật phản xạ, định luật Snell, phản xạ toàn phần trong sợi quang, và việc lăng kính tách ánh sáng trắng thành các màu.</p>
      <p>Tia sáng là những đường vẽ theo hướng ánh sáng truyền. Chúng mô tả ánh sáng tốt miễn là các vật và lỗ hở mà nó gặp lớn hơn nhiều so với bước sóng của nó, vài trăm nanômét. Các Chương 5 đến 7 bàn về bức tranh sóng, khi điều đó không còn đúng.</p>
`,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "Đường đi mất ít thời gian nhất",
  },
  {
    kicker: '1.1', title: "Tốc độ ánh sáng và chiết suất", sub: "chậm hơn trong thủy tinh, cùng tần số",
    body: `
      <p class="lede">Trong chân không mọi ánh sáng truyền với <i>c</i> = 299 792 458 m/s, chính xác (mét được định nghĩa từ nó từ năm 1983). Trong một vật liệu thì chậm hơn, theo một thừa số gọi là <b>chiết suất</b>:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>Không khí có <i>n</i> = 1.0003, đủ gần 1 cho hầu hết công việc; nước ${M.N_WATER}; thủy tinh thường khoảng ${n.toFixed(2)}; kim cương ${M.N_DIAMOND}. Trong thủy tinh có chiết suất ${n.toFixed(2)}, ánh sáng truyền với tốc độ</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>Khi sóng đi vào thủy tinh, <b>tần số của nó không đổi</b>: mỗi đỉnh sóng tới mặt phân cách tạo ra một đỉnh sóng bên trong, nên các đỉnh sóng rời mặt phân cách nhiều như khi chúng tới. Các đỉnh sóng chậm hơn với cùng tần suất thì nằm gần nhau hơn, nên bước sóng ngắn lại theo cùng thừa số:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>Hình vẽ điều này đúng tỉ lệ: sóng đỏ trong không khí và sóng lam trong thủy tinh dao động lên xuống cùng nhau tại mặt phân cách, và thủy tinh chứa 1.5 bước sóng của nó trong khoảng không gian của một bước sóng trong không khí. Màu thuộc về tần số, đó là lý do ánh sáng đỏ vẫn trông đỏ dưới nước.</p>
      <p>Ánh sáng đi qua một bề dày <i>d</i> thủy tinh mất thời gian bằng khi nó đi qua <i>nd</i> chân không. Tích đó, <b>quang lộ</b> <i>nd</i>, là thứ mà hai trang tiếp theo làm cực tiểu.</p>
`,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "Một sóng đi vào thủy tinh",
  },
  {
    kicker: '1.2', title: "Nguyên lý Fermat và sự phản xạ", sub: "đường đi ngắn nhất qua một gương",
    body: `
      <p class="lede"><b>Nguyên lý Fermat</b> (1662): ánh sáng truyền giữa hai điểm theo đường mất ít thời gian nhất; chính xác hơn, một đường mà thời gian của nó không đổi, ở bậc một, khi đường đi bị xê dịch nhẹ.</p>
      <p>Lấy một nguồn <i>A</i> và một mắt <i>B</i> phía trên một gương. Trong một vật liệu, thời gian ít nhất ứng với độ dài ngắn nhất. Trong hình, một đường đi thử chạm gương tại <i>P</i>, và đồ thị bên dưới vẽ độ dài của nó khi <i>P</i> trượt. Độ dài ngắn nhất là ${M.FMIN.toFixed(2)} đơn vị, tại <i>x</i> = ${f(M.FX, 0)}.</p>
      <p>Mẹo để tìm nó: lấy đối xứng <i>A</i> qua gương. Mọi đường từ <i>A</i> đến <i>P</i> dài bằng đường nét đứt từ ảnh của <i>A</i> đến <i>P</i>, nên đường ngắn nhất tới <i>B</i> là đường thẳng từ ảnh, cắt gương tại</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>với <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}) và <i>B</i> = (${M.FB.x}, ${M.FB.y}); và đường đi dài bằng đường thẳng đó, √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}.</p>
      <p>Một đường thẳng tạo các góc bằng nhau với gương ở hai phía, và đó là <b>định luật phản xạ</b>: góc tới bằng góc phản xạ, cả hai đo từ pháp tuyến, với tia tới, pháp tuyến và tia phản xạ nằm trong một mặt phẳng.</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Heron ở Alexandria đã chứng minh tính chất đường đi ngắn nhất này của gương vào thế kỷ đầu tiên. Cùng mẹo ảnh đó là cách gương phẳng tạo ảnh (Chương 2).</p>
`,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "Đường đi ngắn nhất qua một gương",
  },
  {
    kicker: '1.3', title: "Định luật Snell", sub: "đường đi mất ít thời gian nhất qua một ranh giới",
    body: `
      <p class="lede">Từ <i>A</i> trong không khí đến <i>B</i> trong thủy tinh, đường thẳng không phải đường nhanh nhất. Có lợi hơn khi đi xa hơn một chút trong không khí, nơi ánh sáng nhanh hơn, và rút ngắn đoạn trong thủy tinh, như một nhân viên cứu hộ chạy dọc bãi biển trước khi bơi.</p>
      <p>Thời gian dọc một đường đi là quang lộ của nó chia cho <i>c</i>, nên ánh sáng làm cực tiểu <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i>. Cho đạo hàm của nó theo <i>x</i> bằng không ta được (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub> và (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub>, nên</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Đây là <b>định luật Snell</b>, được Ibn Sahl tìm ra ở Baghdad năm 984 và một lần nữa bởi Willebrord Snell năm 1621. Trong hình, quang lộ nhỏ nhất là ${M.SMIN.toFixed(2)} đơn vị, so với ${M.SSTRAIGHT.toFixed(2)} của đường thẳng, và nó cắt tại <i>x</i> = ${M.SX.toFixed(2)}, nơi</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>Ánh sáng đi vào vật liệu chậm hơn (<i>n</i> lớn hơn) bị bẻ <b>lại gần</b> pháp tuyến; đi ra khỏi nó thì bị bẻ ra xa. Một tia tới thủy tinh ở góc ${M.SNELL_EX.th1}° so với pháp tuyến tiếp tục đi ở góc</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>Một phần ánh sáng cũng phản xạ tại mỗi ranh giới, ở θ<sub>r</sub> = θ<sub>1</sub>; khoảng 4% khi tới vuông góc trên thủy tinh (Chương 7 cho các lượng này).</p>
`,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "Định luật Snell từ thời gian ít nhất",
  },
  {
    kicker: '1.4', title: "Phản xạ toàn phần và sợi quang", sub: "ánh sáng bị giữ trong thủy tinh",
    body: `
      <p class="lede">Đi từ môi trường có chiết suất lớn sang môi trường có chiết suất nhỏ, ánh sáng bị bẻ ra xa pháp tuyến. Tại <b>góc giới hạn</b> θ<sub>c</sub> tia khúc xạ sẽ lướt sát mặt phân cách (θ<sub>2</sub> = 90°); vượt quá nó thì không có ánh sáng nào ra ngoài, và mặt phân cách phản xạ toàn bộ.</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>Từ thủy tinh (${n.toFixed(2)}) ra không khí θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}; từ nước ${deg(M.CRIT_WATER)}; từ kim cương chỉ ${deg(M.CRIT_DIAMOND)}, đó là lý do một viên kim cương cắt giữ ánh sáng lại và gửi nó ra ngoài qua mặt trên. Phản xạ toàn phần hoàn hảo hơn bất kì gương kim loại nào, vốn hấp thụ vài phần trăm.</p>
      <p>Một <b>sợi quang</b> là lõi thủy tinh nằm trong lớp vỏ có chiết suất thấp hơn một chút; ở đây ${M.CORE} và ${M.CLAD}. Ánh sáng tới thành lõi vượt quá θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} thì ở lại trong lõi, hết lần phản xạ này đến lần khác. Định luật Snell tại mặt đầu vào biến điều đó thành một hình nón ánh sáng mà sợi chấp nhận, <b>khẩu độ số</b> của nó:</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>nên sợi nhận ánh sáng đến θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° so với trục của nó.</p>
      <p>Trong hình, góc vào quét từ ${M.FIB.lo}° đến ${M.FIB.hi}°. Trong hình nón, tia được dẫn dọc theo sợi; vượt quá ${M.ACCEPT.toFixed(1)}° nó gặp thành dưới góc giới hạn và rò vào lớp vỏ. Các sợi đường dài truyền tia hồng ngoại ở 1550 nm, nơi silica hấp thụ ít nhất, mất khoảng 0.2 dB mỗi kilômét: một nửa ánh sáng còn lại sau khoảng 15 km.</p>
`,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "Ánh sáng được dẫn bởi một sợi quang",
  },
  {
    kicker: '1.5', title: "Tán sắc và lăng kính", sub: "chiết suất phụ thuộc vào màu",
    body: `
      <p class="lede">Chiết suất của thủy tinh không phải một con số: nó tăng về phía lam. Khi đó định luật Snell bẻ mỗi màu một lượng khác nhau, và ánh sáng trắng xòe ra thành một quang phổ. Đó là <b>tán sắc</b>, điều Newton nghiên cứu bằng lăng kính năm 1666.</p>
      <p>Các nhà làm kính nêu chiết suất tại ba vạch chuẩn: vạch F xanh lam của hiđrô (${M.LINES.F} nm), vạch d vàng của heli (${M.LINES.d} nm) và vạch C đỏ của hiđrô (${M.LINES.C} nm). Với thủy tinh flint đặc N-SF11 trong hình, <i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}, <i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}, <i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}. <b>Số Abbe</b> đo mức độ một loại thủy tinh ít tán sắc:</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>Thủy tinh crown N-BK7 có <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}, nên nó trải các màu ít hơn khoảng ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} lần.</p>
      <p>Một lăng kính có góc ở đỉnh <i>A</i> làm tia lệch đi một <b>góc lệch</b> δ. Nó nhỏ nhất khi tia đi qua lăng kính đối xứng, và giá trị nhỏ nhất đó cho trực tiếp chiết suất:</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>Làm ngược lại, góc lệch cực tiểu của lăng kính này trong ánh sáng vàng là δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°.</p>
      <p>Ở góc tới ${M.PR_EX}° trên lăng kính này, tia đỏ ló ra lệch ${deg(ex.dev)} và tia lam ${deg(exB.dev)}: một chùm xòe rộng ${deg(exB.dev - ex.dev)}. Giọt mưa làm điều tương tự với nước, đó là cách cầu vồng phân loại ánh sáng Mặt Trời.</p>
`,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "Một lăng kính trải ánh sáng trắng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `Thủy tinh chiết suất ${n.toFixed(2)}. Ánh sáng đi qua nó với c/n, nên nó chứa ${n.toFixed(2)} bước sóng trong đoạn dài chứa một bước sóng trong chân không.`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `Sóng trong không khí (n ≈ 1), vẽ ở ${M.LAM0} nm. Các đỉnh sóng của nó chuyển động sang phải với c.`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "Cùng sóng đó trong thủy tinh: cùng tần số, nên cùng màu, nhưng chậm hơn, nên các đỉnh sóng gần nhau hơn.", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "Một gương phẳng dọc đáy bảng. Ánh sáng từ A tới B qua một điểm trên nó.", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "Một đường đi thử từ A đến P trên gương rồi đến B. Ánh sáng chọn đường ngắn nhất, nơi các góc so với pháp tuyến bằng nhau.", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["x của P", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "Ảnh của A, ở dưới gương xa bằng A ở trên. Đường từ A đến P dài bằng đường nét đứt từ ảnh đến P, nên đường ngắn nhất tới B nằm dọc theo đường thẳng từ ảnh.", facts: () => [["độ dài nhỏ nhất", M.FMIN.toFixed(2)], ["tại x", f(M.FX, 0)]] },
  fPlot: { text: "Độ dài đường đi từ A đến P đến B, theo vị trí của P. Chấm là đường đi hiện tại; chấm lam là nhỏ nhất, đường mà ánh sáng chọn.", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `Thủy tinh chiết suất ${M.N2.toFixed(2)}, dưới mặt phân cách. Ánh sáng chậm hơn ở đây, nên mỗi đơn vị đường đi tính ${M.N2.toFixed(2)} lần.`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "Một đường đi thử từ A trong không khí đến P trên mặt phân cách đến B trong thủy tinh. Ánh sáng chọn đường mất ít thời gian nhất: quang lộ nhỏ nhất n₁·AP + n₂·PB.", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["x của P", f(x, 2)], ["quang lộ", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "Pháp tuyến tại P, với các góc đo từ nó. Trên đường đi nhỏ nhất, n₁ sin θ₁ bằng n₂ sin θ₂.", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "Quang lộ theo vị trí đường đi cắt mặt phân cách. Giá trị nhỏ nhất, màu lam, là đường mà ánh sáng chọn.", facts: () => [["nhỏ nhất tại x", M.SX.toFixed(2)], ["quang lộ", M.SMIN.toFixed(3)], ["đường thẳng", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `Lõi, chiết suất ${M.CORE}. Ánh sáng đi dọc theo nó nhờ phản xạ toàn phần tại thành của nó.`, facts: () => [['n₁', `${M.CORE}`], ["góc giới hạn", deg(M.CRIT_FIBER)]] },
  fClad: { text: `Lớp vỏ, chiết suất ${M.CLAD}, thấp hơn lõi một chút để thành lõi phản xạ toàn phần vượt quá góc giới hạn.`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "Hình nón nhận: ánh sáng vào mặt đầu trong góc này so với trục thì được dẫn; vượt quá nó, ánh sáng rò ra ngoài.", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "Tia trong không khí, tới tâm của mặt đầu ở góc θ so với trục.", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "Tia bên trong lõi. Nó gặp thành ở góc 90° trừ góc của nó với trục; vượt quá góc giới hạn thì nó phản xạ toàn phần.", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["góc so với trục", deg(M.insideOf(a))], ["tại thành", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "không: rò ra"]]; }) },
  prism: { text: `Một lăng kính đều bằng thủy tinh flint đặc (Schott N-SF11), góc ở đỉnh ${M.APEX}°.`, facts: () => [["n_C (đỏ)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F (lam)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "Ánh sáng trắng: mọi bước sóng nhìn thấy cùng nhau, tới mặt trái.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "Ánh sáng đỏ (656 nm). Chiết suất của thủy tinh thấp nhất với nó, nên nó bị bẻ ít nhất.", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "Ánh sáng lam (486 nm). Chiết suất cao hơn, nên nó bị bẻ nhiều hơn.", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "Pháp tuyến của mặt nơi ánh sáng đi vào, và góc tới đo từ nó.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
