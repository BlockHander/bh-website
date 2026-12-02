// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "Chương 1", title: "Các đại lượng và phần tử của mạch điện", sub: "điện tích, dòng điện, điện áp, công suất và các phần tử sử dụng chúng",
    body: `
      <p class="lede">Mạch điện là một đường kín cho điện tích chạy. Một nguồn đẩy điện tích chạy quanh mạch; các phần tử khác sử dụng năng lượng mà điện tích mang theo. Phân tích mạch đòi hỏi hai con số tại mỗi phần tử: <b>điện áp</b> giữa hai đầu nó và <b>dòng điện</b> chạy qua nó.</p>
      <p>Hình vẽ là mạch điện nhỏ nhất có thể: một nguồn ${M.OPEN.V} V và một điện trở ${M.OPEN.R} Ω. Nguồn giữ cực trên cao hơn cực dưới ${M.OPEN.V} V. Điện trở cho dòng điện ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b> đi qua, và biến ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> thành nhiệt.</p>
      <p>Chương này xây dựng ngôn ngữ cho phần còn lại của khóa học:</p>
      <ul class="rules">
        <li><b>điện tích và dòng điện</b>, và chiều tính của dòng điện;</li>
        <li><b>điện áp và công suất</b>, cùng quy ước dấu cho biết một phần tử hấp thụ hay cung cấp công suất;</li>
        <li><b>năng lượng</b>, tích phân của công suất;</li>
        <li><b>các nguồn lí tưởng</b>, độc lập và phụ thuộc;</li>
        <li><b>điện trở</b> và định luật Ohm;</li>
        <li><b>cân bằng công suất</b>: trong mọi mạch điện, tổng các công suất bằng không.</li>
      </ul>
      <p>Khóa học này là môn mạch điện đầu tiên của chương trình kĩ thuật điện hoặc kĩ thuật máy tính (thường gọi là Phân tích mạch hoặc Mạch điện I), thường được học cùng với giải tích và phương trình vi phân.</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "Một nguồn, một điện trở và một dòng điện",
  },
  {
    kicker: '1.1', title: "Điện tích và dòng điện", sub: "dòng điện là tốc độ chạy của điện tích",
    body: `
      <p class="lede"><b>Điện tích</b> <i>q</i> được đo bằng coulomb (C). Một electron mang điện tích −<i>e</i>, trong đó <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C chính xác.</p>
      <p><b>Dòng điện</b> là tốc độ điện tích đi qua một điểm, tính bằng ampe (A): 1 A = 1 C/s.</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>Một ampe tương ứng 1/<i>e</i> ≈ ${sci(M.PER_AMP)} electron mỗi giây. Dây dẫn bên trái mang dòng ${M.WIRE_I} A, nên khoảng ${sci(M.WIRE_N)} electron đi qua lát cắt màu đỏ mỗi giây.</p>
      <p>Trong kim loại, các hạt tải điện là electron, trôi từ − sang +. Tuy nhiên, theo quy ước, dòng điện được tính là dòng chuyển dời của điện tích <b>dương</b>, theo chiều ngược lại. Mọi mũi tên có nhãn <i>i</i> trong khóa học này là một <b>chiều tham chiếu</b>: nếu dòng điện thực sự chạy theo chiều ngược lại, <i>i</i> sẽ có giá trị âm.</p>
      <p>Trên đồ thị, ${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC. Hệ số góc của nó là dòng điện, ${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA. Tại <i>t</i> = ${M.T1} s, <i>q</i> = ${f(M.q1(M.T1))} mC và <i>i</i> = ${f(M.i1(M.T1))} mA: điện tích vẫn tăng, nhưng ngày càng chậm.</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "Điện tích qua một dây dẫn và tốc độ của nó",
  },
  {
    kicker: '1.2', title: "Điện áp và công suất", sub: "quy ước dấu thụ động",
    body: `
      <p class="lede"><b>Điện áp</b> là năng lượng trên một đơn vị điện tích mà điện tích nhận vào hoặc mất đi giữa hai điểm, tính bằng volt (V): 1 V = 1 J/C. Nó luôn được đo <i>giữa hai đầu</i> một phần tử, từ cực + đến cực −.</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p><b>Công suất</b> là tốc độ sử dụng năng lượng, tính bằng watt (W): 1 W = 1 J/s = 1 V·A. <i>vi</i> là công suất hấp thụ hay cung cấp tùy thuộc vào cách đặt mũi tên tham chiếu và dấu +, nên khóa học đặt ra một quy tắc cố định.</p>
      <p><b>Quy ước dấu thụ động.</b> Khi dòng điện tham chiếu đi vào cực + của phần tử, <i>p</i> = <i>vi</i> là công suất mà phần tử <b>hấp thụ</b>. Khi nó đi vào cực −, dùng <i>p</i> = −<i>vi</i>.</p>
      <ul class="rules">
        <li>Phần tử A: dòng điện đi vào cực +, nên <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>. Dương: nó hấp thụ công suất, như điện trở hoặc pin đang được sạc.</li>
        <li>Phần tử B: dòng điện đi ra khỏi cực +, nên <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>. Công suất hấp thụ âm là công suất <b>cung cấp</b>: B đang đóng vai trò một nguồn.</li>
      </ul>
      <p>Cùng một phần tử có thể làm cả hai việc. Pin điện thoại hấp thụ công suất khi sạc và cung cấp công suất khi điện thoại hoạt động: chỉ có chiều của dòng điện thay đổi.</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "Hấp thụ và cung cấp",
  },
  {
    kicker: '1.3', title: "Năng lượng", sub: "diện tích dưới đường công suất",
    body: `
      <p class="lede">Công suất là tốc độ của năng lượng; năng lượng là công suất tích lũy theo thời gian.</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>Ở bên trái là công suất mà một máy sưởi tiêu thụ (giả định): ${M.HI3} kW trong giờ đầu tiên, ${M.LO3} kW trong giờ thứ hai. Diện tích màu đỏ dưới <i>p</i> là năng lượng đã dùng; ở bên phải, <i>w</i>(<i>t</i>) tăng với hệ số góc <i>p</i>:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>Các công ty điện lực tính tiền theo <b>kilowatt-giờ</b>: 1 kWh = (1000 J/s)(3600 s) = 3.6 MJ, nên máy sưởi đã dùng ${g(M.MJ3, 1)} MJ. Với giá $${M.PRICE3.toFixed(2)}/kWh (giả định), đó là $${(M.W3 * M.PRICE3).toFixed(2)}.</p>
      <p>Khi công suất biến thiên liên tục, hãy lấy tích phân. Một phần tử có <i>v</i> = ${M.V3B} V và <i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A hấp thụ ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W, và trong toàn bộ thời gian</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "Công suất và năng lượng do nó tích lũy thành",
  },
  {
    kicker: '1.4', title: "Các nguồn lí tưởng", sub: "độc lập và phụ thuộc",
    body: `
      <p class="lede"><b>Nguồn điện áp lí tưởng</b> giữ một điện áp xác định giữa hai đầu của nó dù dòng điện nào chạy qua. <b>Nguồn dòng lí tưởng</b> đẩy một dòng điện xác định dù điện áp cần thiết là bao nhiêu.</p>
      <p>Trên đồ thị, mỗi nguồn là một đường trong mặt phẳng <i>i</i>–<i>v</i>. Nguồn ${M.VS4} V (màu đỏ) nằm ngang: <i>v</i> = ${M.VS4} V với mọi <i>i</i>. Nguồn ${M.IS4} A (màu xanh) thẳng đứng. Nối một điện trở tải <i>R</i> vào thì mạch nằm tại nơi đường của nguồn cắt đường tải <i>v</i> = <i>Ri</i>. Khi <i>R</i> thay đổi, điểm của nguồn điện áp trượt dọc theo đường của nó (tải chọn dòng điện) và điểm của nguồn dòng trượt lên xuống dọc theo đường của nó (tải chọn điện áp).</p>
      <p>Nguồn <b>phụ thuộc</b> (nguồn có điều khiển), vẽ thành hình thoi, được xác định bởi một điện áp <i>v<sub>x</sub></i> hoặc dòng điện <i>i<sub>x</sub></i> ở nơi khác trong mạch. Có bốn loại:</p>
      <ul class="rules">
        <li>nguồn điện áp điều khiển bằng điện áp: <i>v</i> = <i>μv<sub>x</sub></i> (<i>μ</i> tính bằng V/V);</li>
        <li>nguồn điện áp điều khiển bằng dòng điện: <i>v</i> = <i>ri<sub>x</sub></i> (<i>r</i> tính bằng Ω);</li>
        <li>nguồn dòng điều khiển bằng điện áp: <i>i</i> = <i>gv<sub>x</sub></i> (<i>g</i> tính bằng siemens, S = A/V);</li>
        <li>nguồn dòng điều khiển bằng dòng điện: <i>i</i> = <i>βi<sub>x</sub></i> (<i>β</i> tính bằng A/A).</li>
      </ul>
      <p>Các nguồn phụ thuộc mô hình hóa transistor và bộ khuếch đại. Chẳng hạn, một transistor lưỡng cực hoạt động khá giống một nguồn dòng điều khiển bằng dòng điện với <i>β</i> khoảng ${M.DEP4.beta} đến vài trăm.</p>
      <p>Có hai cách nối không bao giờ được phép: các nguồn điện áp lí tưởng có giá trị khác nhau mắc song song, và các nguồn dòng lí tưởng có giá trị khác nhau mắc nối tiếp. Mỗi cách đều tự mâu thuẫn.</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "Kí hiệu các nguồn và đường đặc tính của chúng",
  },
  {
    kicker: '1.5', title: "Điện trở và định luật Ohm", sub: "v = iR",
    body: `
      <p class="lede"><b>Điện trở</b> cản trở dòng điện. Trong một điện trở lí tưởng (tuyến tính), điện áp tỉ lệ với dòng điện, theo <b>định luật Ohm</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> tính bằng ohm (Ω = V/A); <b>điện dẫn</b> <i>G</i> tính bằng siemens (S). Trên đồ thị, mỗi điện trở là một đường thẳng đi qua gốc tọa độ với hệ số góc <i>G</i>: đường ${M.RS5[0]} Ω dốc nhất, đường ${M.RS5[2]} Ω thoải nhất. Dòng điện đổi chiều khi điện áp đổi chiều.</p>
      <p>Hai trường hợp giới hạn thường gặp: <b>đoản mạch</b> (<i>R</i> = 0, nên <i>v</i> = 0 với mọi dòng điện) và <b>hở mạch</b> (<i>R</i> = ∞, nên <i>i</i> = 0 với mọi điện áp).</p>
      <p>Điện trở của dây dẫn tăng theo chiều dài <i>L</i> và giảm theo tiết diện <i>A</i>: <i>R</i> = <i>ρL</i>/<i>A</i>. Điện trở suất của đồng ở 20 °C là ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m, nên ${M.WIRE5.L} m dây có đường kính ${M.WIRE5.d * 1e3}.0 mm có</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>Công suất mà một điện trở hấp thụ được suy ra từ <i>p</i> = <i>vi</i>:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>Nó không bao giờ âm: điện trở chỉ có thể hấp thụ công suất và biến nó thành nhiệt.</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "Đường i–v của ba điện trở",
  },
  {
    kicker: '1.6', title: "Cân bằng công suất", sub: "các công suất trong một mạch điện có tổng bằng không",
    body: `
      <p class="lede">Năng lượng được bảo toàn, nên tại mọi thời điểm, công suất cung cấp trong mạch bằng công suất hấp thụ. Với quy ước dấu thụ động, điều đó thành một phương trình:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>Hình có một nguồn ${M.BAL.V} V với các điện trở ${M.BAL.R1} Ω và ${M.BAL.R2} Ω. Cả hai điện trở đều nối giữa cùng hai <b>nút</b>, dây trên và dây dưới, nên mỗi điện trở chịu toàn bộ ${M.BAL.V} V:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A, <i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A, <i>p</i> = ${M.P62} W;</li>
        <li>nguồn cấp điện cho cả hai: ${M.IS6} A đi ra từ cực + của nó. Dòng điện tham chiếu đi vào cực + là −${M.IS6} A, nên <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W.</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>Kiểm tra các công suất có tổng bằng không là phép thử chuẩn cho một bài phân tích đã hoàn tất: một lỗi dấu hoặc một dòng điện sai hầu như luôn phá vỡ sự cân bằng.</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "Công suất cung cấp và hấp thụ",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "Một nguồn điện áp lí tưởng: cạnh dài của vòng tròn là cực +. Nó giữ 12 V giữa hai đầu.", facts: () => [['v', `${M.OPEN.V} V`], ["i đi ra từ +", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "Định luật Ohm xác định dòng điện: i = v/R.", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "Các chấm đỏ là điện tích dương chuyển động theo chiều dòng điện được tính: ra khỏi cực + của nguồn, qua điện trở, rồi trở về cực −.", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "Dòng điện là lượng điện tích đi qua lát cắt màu đỏ mỗi giây.", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "Mỗi electron mang −1.602 × 10⁻¹⁹ C và trôi về phía đầu +, ngược với dòng điện quy ước.", facts: () => [['charge', '−e']] },
  cuArrow: { text: "Dòng điện quy ước: chiều mà điện tích dương sẽ chuyển động. Mũi tên chỉ là một chiều tham chiếu; giá trị âm nghĩa là chiều ngược lại.", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC: tổng điện tích đã đi qua.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "Tiếp tuyến của q tại thời điểm đang chuyển động. Hệ số góc của nó, tính bằng mC/s, bằng dòng điện tính bằng mA.", facts: s => { const t = M.t1(s.c); return [["hệ số góc của q", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "Dòng điện tham chiếu đi vào cực +: quy ước thụ động, nên p = vi.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W (hấp thụ)`]] },
  pwB: { text: "Dòng điện tham chiếu đi ra khỏi cực +, nên p = −vi: công suất hấp thụ âm, nghĩa là B cung cấp.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W (cung cấp)`]] },
  enP: { text: "Công suất của máy sưởi: giảm một bậc sau giờ đầu tiên.", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "Diện tích dưới p từ 0 đến t: năng lượng đã dùng cho đến lúc này.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt. Hệ số góc của nó là công suất, dốc hơn khi máy sưởi chạy mức cao.", facts: () => [['total', `${M.W3} kWh`], ["tính bằng joule", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "Thời điểm hiện tại trên cả hai đồ thị.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "Nguồn độc lập: giá trị do chính nguồn quy định.", facts: () => [["nguồn điện áp", `${M.VS4} V`], ["nguồn dòng", `${M.IS4} A`]] },
  srcDep: { text: "Nguồn phụ thuộc: giá trị của chúng là bội số của một điện áp hoặc dòng điện ở nơi khác.", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "v = 6 V với mọi dòng điện: đặc tính của nguồn điện áp.", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "i = 2 A với mọi điện áp: đặc tính của nguồn dòng.", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "Đường của một điện trở, v = Ri. Mạch nằm tại nơi nó cắt đường của nguồn.", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["với 6 V", `${r(M.VS4 / R)} A`], ["với 2 A", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "Đường dốc nhất: dòng điện lớn nhất với một điện áp cho trước.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4: một phần tư ampe cho mỗi volt.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "Đường thoải nhất: điện trở lớn nhất.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "Nguồn cung cấp công suất mà cả hai điện trở sử dụng.", facts: () => [["i đi ra từ +", `${M.IS6} A`], ["p (hấp thụ)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "12 V trên 4 Ω.", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "12 V trên 6 Ω.", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "Mỗi dây là một nút: mọi thứ nối bằng dây lí tưởng đều ở cùng một điện thế.", facts: () => [["điện áp nút", `${M.BAL.V} V`]] },
  balBars: { text: "Công suất hấp thụ bởi mỗi phần tử. Cột của nguồn âm: nó cung cấp.", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};
