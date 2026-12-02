// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Kênh hở", sub: "nước có mặt thoáng",
    body: `
      <p class="lede">Trong ống, nước lấp đầy mặt cắt ngang và áp suất đẩy nó đi. Trong sông, kênh đào hay đập tràn, mặt trên tiếp xúc với không khí: <b>trọng lực</b> đẩy dòng chảy, và độ sâu có thể thay đổi tự do.</p>
      <p>Chính sự tự do đó làm kênh trở nên thú vị. Cùng một lưu lượng có thể chảy nhanh và nông hoặc chậm và sâu, và việc chuyển từ trạng thái này sang trạng thái kia có thể rất dữ dội. Trong hình, nước vào sâu ${f(J.y1, 1)} m với tốc độ ${f(J.V1, 0)} m/s, rồi đột ngột dựng lên thành một vùng xoáy cuộn sâu ${f(J.y2)} m: một <b>nước nhảy</b>.</p>
      <p>Chương này dùng hai công cụ từ chương Chất lưu, là năng lượng dọc theo dòng chảy (Bernoulli) và cân bằng động lượng trên một thể tích kiểm soát, cộng thêm một số mới: <b>số Froude</b>, so sánh tốc độ của dòng chảy với tốc độ của sóng mặt.</p>
      <p class="hintline">Hiển thị với tốc độ bằng một phần tư thực, độ sâu được vẽ cao gấp ba lần thực tế. Nhấp vào nước để xem các con số của nó.</p>
`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "Nhanh và nông, rồi chậm và sâu",
  },
  {
    kicker: '1.1', title: "Số Froude", sub: "gợn sóng có thể truyền ngược dòng không?",
    body: `
      <p class="lede">Thả một viên sỏi vào nước lặng sâu <i>y</i>, gợn sóng lan ra với tốc độ sóng nước nông ${tex.inline(String.raw`c = \sqrt{gy}`)}. Trong một dòng suối, nó còn bị cuốn đi theo tốc độ dòng chảy <i>V</i>. Tỉ số của chúng là <b>số Froude</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>Trên dòng chậm (Fr &lt; 1, <b>dưới tới hạn</b>), mép thượng lưu của mỗi vòng sóng vẫn nhích ngược dòng với tốc độ ${f(-SL.up)} m/s: những gì xảy ra ở hạ lưu có thể được cảm nhận ở thượng lưu. Trên dòng nhanh (Fr &gt; 1, <b>trên tới hạn</b>), mọi vòng sóng đều bị cuốn đi; các vòng sóng lấp đầy một hình nêm có nửa góc ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}°, giống như nón của tiếng nổ siêu thanh.</p>
      <p>Vì vậy dòng dưới tới hạn được điều khiển từ hạ lưu (một con đập, một cửa cống), còn dòng trên tới hạn được điều khiển từ thượng lưu.</p>
`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "Gợn sóng trên dòng chậm và dòng nhanh",
  },
  {
    kicker: '1.2', title: "Năng lượng riêng", sub: "một lưu lượng, hai độ sâu",
    body: `
      <p class="lede">Tính từ đáy kênh, năng lượng trên một đơn vị trọng lượng của dòng chảy bằng độ sâu cộng với cột áp vận tốc. Với lưu lượng <i>q</i> trên mỗi mét bề rộng, <i>V</i> = <i>q</i>/<i>y</i>:</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p>Với <i>q</i> = ${f(M.Q1, 1)} m²/s, đường cong có một giá trị nhỏ nhất. Cho <i>dE</i>/<i>dy</i> = 0 ta được <b>độ sâu tới hạn</b>, tại đó Fr = 1:</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>Mọi <i>E</i> lớn hơn đều có thể được tải ở hai <b>độ sâu liên hợp</b>, một dưới tới hạn và một trên tới hạn. Một cửa cống đổi cái này sang cái kia gần như không tổn thất: ${f(G.y1, 3)} m với ${f(G.V1)} m/s ở thượng lưu (Fr ${f(G.Fr1)}), ${f(G.y2, 3)} m với ${f(G.V2)} m/s ở phía sau cửa (Fr ${f(G.Fr2)}), cả hai đều có <i>E</i> = ${f(G.E, 1)} m.</p>
      <p>Tia nước rời cửa co lại còn khoảng ${G.Cc} độ mở, nên cửa nằm cao ${f(G.a, 2)} m so với đáy.</p>
`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "Đường cong năng lượng riêng và một cửa cống",
  },
  {
    kicker: '1.3', title: "Nước nhảy", sub: "động lượng quyết định, năng lượng bị mất",
    body: `
      <p class="lede">Khi dòng nhanh, nông gặp nước chậm hơn ở hạ lưu, nó không thể chuyển êm vào đó. Nó nhảy lên. Năng lượng không bảo toàn qua vùng xoáy cuộn, nhưng cân bằng động lượng từ chương Chất lưu vẫn đúng: trên mỗi mét bề rộng, các lực đẩy thủy tĩnh ở hai đầu làm thay đổi thông lượng động lượng. Điều đó cho ta <b>độ sâu liên hợp</b>:</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>Ở đây <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m với ${f(J.V1, 0)} m/s, nên Fr<sub>1</sub> = ${f(J.Fr1)} và <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m, chảy với ${f(J.V2)} m/s (Fr<sub>2</sub> = ${f(J.Fr2)}).</p>
      <p>Đường năng lượng tụt từ ${f(J.E1, 3)} m xuống ${f(J.E2, 3)} m. Cột áp bị mất là</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>${f(J.frac * 100, 0)}% năng lượng đi vào, khoảng ${f(J.power / 1000, 1)} kW trên mỗi mét bề rộng, biến thành nhiễu loạn và nhiệt. Đó là lí do đập tràn kết thúc bằng các bể tiêu năng: nước nhảy là nơi an toàn nhất để vứt bỏ năng lượng.</p>
`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "Đường năng lượng tụt xuống qua nước nhảy",
  },
  {
    kicker: '1.4', title: "Dòng chảy đều", sub: "Phương trình Manning",
    body: `
      <p class="lede">Xa các cửa cống và nước nhảy, một kênh dài ổn định ở một độ sâu không đổi, gọi là <b>độ sâu chuẩn</b>, nơi lực kéo của trọng lực xuống theo độ dốc <i>S</i> cân bằng đúng với ma sát trên các thành ướt. Các kĩ sư tính kích thước kênh bằng công thức thực nghiệm của Manning (đơn vị SI):</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p><b>Bán kính thủy lực</b> <i>R</i><sub>h</sub> là diện tích dòng chảy chia cho <b>chu vi ướt</b>. Với kênh bê tông này (<i>n</i> = ${C.n}), rộng ${f(C.b, 1)} m, sâu ${f(C.y, 1)} m, dốc ${f(C.S * 1000, 0)} m trên mỗi km: <i>A</i> = ${f(C.A, 1)} m², <i>P</i> = ${f(C.P, 1)} m, <i>R</i><sub>h</sub> = ${f(C.R, 3)} m, nên <i>V</i> = ${f(C.V)} m/s và <i>Q</i> = ${f(C.Q)} m³/s, dưới tới hạn (Fr = ${f(C.Fr)}).</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "độ sâu y (m)", ylabel: "lưu lượng Q (m³/s)", cursors: ['manning'], label: "Lưu lượng theo độ sâu trong kênh: Q tăng nhanh hơn y", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">Độ sâu dâng lên rồi hạ xuống; số đo hiển thị đi theo nó.</p>
`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "Diện tích dòng chảy và chu vi ướt",
  },
  {
    kicker: '1.5', title: "Đo dòng chảy", sub: "một đập tràn thành mỏng",
    body: `
      <p class="lede">Để đo lưu lượng của một kênh, cho nó đổ qua một tấm mỏng. Nước ở thượng lưu gần như đứng yên; qua đỉnh tấm nó tăng tốc, như Bernoulli đã nói, và lấy tích phân tốc độ √(2<i>gh</i>) theo độ sâu của dòng tràn cho ta <b>phương trình đập tràn</b>:</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> là cột nước phía trên đỉnh tấm, đọc ở cách thượng lưu ít nhất 4<i>H</i>, trước khi mặt nước bắt đầu hạ thấp. <i>C</i><sub>d</sub> ≈ ${Wr.Cd} tính đến sự co lại của dòng nước rơi (<b>tia tràn</b>). Với đỉnh rộng ${f(Wr.b, 1)} m và <i>H</i> = ${f(Wr.H, 1)} m, <i>Q</i> = ${f(Wr.Q, 3)} m³/s.</p>
      <p>Vì <i>Q</i> tăng theo <i>H</i><sup>3/2</sup>, một thước đo sai một xentimét ở cột nước nhỏ là điều đáng kể: tăng gấp đôi cột nước thì lưu lượng nhân lên 2<sup>3/2</sup> = ${f(2 ** 1.5)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "cột nước H (m)", ylabel: "lưu lượng Q (m³/s)", cursors: ['weir'], label: "Lưu lượng đập tràn theo cột nước: Q tăng theo H lũy thừa ba phần hai", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>
`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "Nước chảy qua một đập tràn thành mỏng",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `Nước nhảy biến dòng nhanh, nông thành dòng chậm, sâu trong vài lần độ sâu của kênh. Lưu lượng ở hai phía là như nhau; cân bằng động lượng quyết định các độ sâu, và vùng xoáy cuộn tiêu tán phần năng lượng chênh lệch.`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["tổn thất cột áp", `${f(J.loss, 3)} m`]] },
  eline: { text: `Đường năng lượng nằm cao hơn mặt nước một cột áp vận tốc V²/2g. Qua nước nhảy nó tụt xuống: năng lượng đi vào vùng xoáy cuộn nhiễu loạn.`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `Dưới tới hạn: sóng nhanh hơn dòng nước, nên nhiễu động đến được thượng lưu. Các vòng sóng bị lệch về một phía nhưng vẫn bao quanh viên sỏi.`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["mép thượng lưu di chuyển", `${f(-SL.up)} m/s ngược dòng`], ["Fr ", f(SL.Fr)]] },
  fast: { text: `Trên tới hạn: dòng nước nhanh hơn sóng, nên mọi vòng sóng bị cuốn xuôi dòng và không có gì tới được thượng lưu. Các vòng sóng nằm trong một hình nêm.`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr ", f(FA.Fr)], ["nửa góc nêm sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `Đường cong E(y) cho một lưu lượng. Nhánh trên là dưới tới hạn (chủ yếu là độ sâu), nhánh dưới là trên tới hạn (chủ yếu là cột áp vận tốc). Chúng gặp nhau ở độ sâu tới hạn, năng lượng nhỏ nhất có thể tải q.`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["V tại y_c = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `Một đường thẳng đứng ở một mức năng lượng cắt đường cong hai lần: hai độ sâu liên hợp. Khi không có tổn thất, một cửa cống hay một bậc hạ thoải có thể chuyển dòng chảy từ cái này sang cái kia.`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["sâu: y, V, Fr", `${f(G.y1, 3)} m, ${f(G.V1)} m/s, ${f(G.Fr1)}`], ["nông: y, V, Fr", `${f(G.y2, 3)} m, ${f(G.V2)} m/s, ${f(G.Fr2)}`]] },
  gate: { text: `Nước dồn lại phía sau cửa (dưới tới hạn) và phụt ra phía dưới nó (trên tới hạn). Đường năng lượng vẫn nằm ngang: một cửa cống làm tốt mất rất ít năng lượng.`,
    facts: () => [['upstream', `${f(G.y1, 3)} m với tốc độ ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m với tốc độ ${f(G.V2)} m/s`], ["hệ số co hẹp C_c", G.Cc], ["độ mở y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `Diện tích dòng chảy là mặt cắt ngang của nước. Với kênh hình chữ nhật, nó là b·y.`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y (độ sâu chuẩn)", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `Ma sát tác dụng ở nơi nước chạm vào kênh: đáy và hai thành, b + 2y. Mặt thoáng chỉ cọ xát với không khí và không được tính.`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `Đập tràn buộc dòng chảy đi qua độ sâu tới hạn tại một vị trí đã biết, nên lưu lượng chỉ phụ thuộc vào cột nước trên đỉnh.`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `Cột nước được đo từ mức đỉnh tấm lên đến mặt nước chưa bị nhiễu động, ở đủ xa thượng lưu để mặt nước chưa bắt đầu hạ thấp về phía đỉnh.`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["thước đo cách ít nhất", `${f(Wr.gauge, 1)} m về thượng lưu`]] },
};
