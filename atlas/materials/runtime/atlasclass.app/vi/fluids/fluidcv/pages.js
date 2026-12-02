// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Thể tích kiểm soát ", sub: "các định luật bảo toàn cho chất lưu đang chảy ",
    body: `
      <p class="lede">Các định luật Newton được viết cho một <b>hệ</b>: một khối vật chất cố định. Nhưng nước không đứng yên. Một máy bơm, một vòi phun hay một động cơ phản lực có chất lưu đổ vào và ra, và điều người kỹ sư cần là lực tác dụng lên thiết bị hoặc công suất mà nó đòi hỏi.</p>
      <p>Vì vậy ta vẽ một <b>thể tích kiểm soát</b>: một vùng cố định trong không gian, chứa thiết bị bên trong. Nước bên trong thay đổi từng lúc. <b>Định lý vận chuyển Reynolds</b> chuyển một định luật viết cho hệ thành định luật cho thể tích kiểm soát. Với một đại lượng <i>B</i> bất kỳ mà chất lưu mang theo, với <i>b</i> = <i>B</i> trên một đơn vị khối lượng,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>Độ biến thiên của hệ bằng độ biến thiên được tích trữ trong hộp cộng với lượng thực được mang ra qua bề mặt của nó. Trong hình, phần nước màu đỏ, tức hệ, ban đầu lấp đầy đúng cái hộp; một lúc sau một phần đã rời đi qua mặt phải, và nước mới đã vào qua mặt trái.</p>
      <p>Với <i>B</i> là khối lượng, động lượng và năng lượng, ta được ba phương trình của chương này.</p> `,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "Một hệ và một thể tích kiểm soát ",
  },
  {
    kicker: '5.1', title: "Bảo toàn khối lượng ", sub: "cái gì vào, ở lại hay ra ",
    body: `
      <p class="lede">Với <i>B</i> = khối lượng, <i>dm</i><sub>sys</sub>/<i>dt</i> = 0, và định lý cho biết khối lượng tích trữ trong một thể tích kiểm soát chỉ thay đổi bởi lượng đi qua bề mặt của nó:</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>Vòi phun ở Chương 4 là trường hợp dừng: không có gì tích trữ, nên vào = ra. Một bể đang đầy là trường hợp không dừng. Thể tích kiểm soát của nó là cái bể, với ${f(T.Qin * 1000, 0)} L/s đi vào và ${f(T.Qout * 1000, 0)} L/s đi ra, trên một đáy có diện tích ${T.A} m²:</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>Trong ${T.T} s mực nước dâng ${f(M.dhdt() * T.T, 2)} m, từ ${f(T.h0, 1)} đến ${f(M.tankH(1), 1)} m. Đổi hai số cho nhau thì bể cạn dần; cho chúng bằng nhau thì mực nước giữ nguyên, dù có bao nhiêu nước chảy qua.</p> `,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "Một bể đang đầy ",
  },
  {
    kicker: '5.2', title: "Phương trình động lượng ", sub: "lực từ sự thay đổi dòng động lượng ",
    body: `
      <p class="lede">Với <i>B</i> = động lượng, định luật II Newton trở thành: các lực tác dụng lên phần bên trong một thể tích kiểm soát bằng tốc độ động lượng đi ra khỏi nó trừ đi tốc độ động lượng đi vào (cộng thêm phần thay đổi được tích trữ, bằng không trong dòng chảy dừng):</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>Các lực gồm áp suất lên bề mặt và lực đẩy của bất kỳ vật rắn nào mà bề mặt cắt qua. Đây là phương trình vectơ; hãy giải từng phương một.</p>
      <p>Một tia nước đường kính ${f(J.D * 100, 0)} cm với tốc độ ${J.V} m/s mang ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s. Nó đập vuông góc vào một tấm phẳng và tỏa ra hai bên, rời đi mà hoàn toàn không còn vận tốc theo phương <i>x</i>. Tia tự do ở áp suất khí quyển ở mọi nơi, nên lực duy nhất theo phương <i>x</i> tác dụng lên nước là lực của tấm:</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>Lực tỉ lệ với <i>V</i>²: khi tia trong hình tăng tốc từ 6 lên 12 m/s, lực tăng từ ${f(M.plateF(6), 0)} đến ${f(M.plateF(12), 0)} N.</p> `,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "Một tia nước đập vào tấm phẳng ",
  },
  {
    kicker: '5.3', title: "Làm đổi hướng một tia nước ", sub: "cánh dẫn và cánh tuabin ",
    body: `
      <p class="lede">Một cánh dẫn cong nhẵn làm đổi hướng tia nước mà không làm nó chậm lại (bỏ qua ma sát, Bernoulli ở áp suất khí quyển giữ nguyên tốc độ). Nó chỉ đổi hướng, và việc đó cần một lực.</p>
      <p>Tia nước đến dọc theo trục <i>x</i> và rời đi theo góc θ. Phương trình động lượng theo mỗi phương cho lực lên cánh dẫn:</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>Làm tia nước quay ngược hẳn lại (θ = 180°) thì lực gấp đôi lực lên tấm phẳng: động lượng không chỉ bị chặn lại mà còn bị đảo chiều. Đây là ý tưởng đằng sau mọi cánh tuabin, và đằng sau các gàu chia đôi của bánh xe Pelton.</p> `,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "Một tia nước bị cánh dẫn làm đổi hướng ",
  },
  {
    kicker: '5.4', title: "Một cánh dẫn chuyển động ", sub: "công suất từ một tia nước ",
    body: `
      <p class="lede">Muốn lấy công suất từ một tia nước, cánh dẫn phải chuyển động: một lực tác dụng lên vật đứng yên không sinh công. Đặt cánh dẫn lên một chiếc xe chạy ra xa tia nước với tốc độ <i>U</i>, và làm việc trong hệ quy chiếu gắn với xe, nơi dòng chảy là dừng.</p>
      <p>So với xe, nước đến với tốc độ <i>V</i> − <i>U</i>, và mỗi giây có ít nước hơn đập vào cánh dẫn: ρ<i>A</i>(<i>V</i> − <i>U</i>). Do đó</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p>Tại <i>U</i> = 0 có lực nhưng không có công suất; tại <i>U</i> = <i>V</i> tia nước không bao giờ đuổi kịp. Ở giữa, <i>dP</i>/<i>dU</i> = 0 cho tốc độ tốt nhất, <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s: ${f(M.movF(M.MOV_U), 0)} N và ${f(M.movP(M.MOV_U), 0)} W, tức ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}% trong ${f(M.jetPower(), 0)} W của tia nước.</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s) ", ylabel: "công suất (W) ", label: "Công suất theo tốc độ cánh dẫn: một cánh đơn đạt cực đại ở một phần ba tốc độ tia nước, một bánh xe gồm các gàu ở một nửa", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "một cánh dẫn "] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "một bánh xe "] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p>Một <b>bánh xe Pelton</b> làm tốt hơn: các gàu nối tiếp nhau gặp tia nước, nên toàn bộ tia nước được hứng, ṁ = ρ<i>AV</i>. Tốc độ tốt nhất của nó là <i>V</i>/2, khi nước rời gàu ở trạng thái đứng yên và lấy được toàn bộ ${f(M.jetPower(), 0)} W (bỏ qua ma sát).</p> `,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "Một cánh dẫn trên xe ",
  },
  {
    kicker: '5.5', title: "Lực lên ống và vòi phun ", sub: "áp suất cũng được tính ",
    body: `
      <p class="lede">Một vòi phun ở cuối ống làm nước chảy nhanh lên, nên nước phải được đẩy về phía trước. Vẽ thể tích kiểm soát quanh nước bên trong vòi phun và cộng các lực theo phương <i>x</i>: áp suất <i>p</i><sub>1</sub> ở mặt vào, lực đẩy <i>F<sub>x</sub></i> của vòi phun, và áp suất khí quyển (bằng không theo áp suất dư) ở cửa ra.</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>Dùng vòi phun của Chương 4 (${f(N.D1 * 100, 0)} đến ${f(N.D2 * 100, 0)} cm, ${f(N.V1, 0)} đến ${f(M.nozV2(), 0)} m/s), Bernoulli đến tia tự do cho <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa. Độ biến thiên động lượng là ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N và lực áp suất <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N, nên</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>Dấu này gây bất ngờ: vòi phun đẩy nước <i>ngược về phía sau</i>. Áp suất phía sau nước lớn hơn mức cần để làm nó nhanh lên. Đổi lại, nước đẩy vòi phun ${f(M.nozBolts(), 0)} N về phía hạ lưu, và các bu lông mặt bích phải giữ lực đó dưới dạng lực kéo. Vòi rồng chữa cháy giật lại cũng vì lý do này.</p> `,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "Một vòi phun bắt bu lông vào ống ",
  },
  {
    kicker: '5.6', title: "Phương trình năng lượng ", sub: "máy bơm và tổn thất cột áp ",
    body: `
      <p class="lede">Với <i>B</i> = năng lượng, định luật thứ nhất của nhiệt động lực học cho dòng chảy dừng giữa một cửa vào 1 và một cửa ra 2, viết theo cột áp, là Bernoulli cộng thêm hai số hạng mới:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> là cột áp mà máy bơm thêm vào, <i>h<sub>T</sub></i> là cột áp mà tuabin lấy đi, và <i>h<sub>L</sub></i> là cột áp mất đi do ma sát, biến thành nhiệt. Chương 6 tính <i>h<sub>L</sub></i>.</p>
      <p>Bơm ${f(P.Q * 1000, 0)} L/s giữa hai hồ chứa cách nhau ${P.dz} m, mất ${P.hL} m do ma sát. Từ mặt nước này đến mặt nước kia, <i>p</i> = 0 và <i>V</i> ≈ 0, nên</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>Đó là công suất mà nước nhận được. Với hiệu suất ${f(P.eta * 100, 0)}%, động cơ phải cung cấp ${kW(M.pumpShaft(), 1)}. EGL cho thấy cách hạch toán: phẳng trong hồ chứa, nhảy lên một đoạn <i>h<sub>p</sub></i> tại máy bơm, rồi dốc xuống khi ma sát lấy đi ${P.hL} m.</p> `,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "Một máy bơm đưa nước lên cao ",
  },
  {
    kicker: '5.7', title: "Tuabin ", sub: "lấy công suất từ nước rơi ",
    body: `
      <p class="lede">Một tuabin chạy phương trình năng lượng theo chiều ngược lại: nước nhường cột áp, và tuabin biến nó thành công trục.</p>
      <p>Nước rơi ${TU.dz} m từ một hồ chứa xuống con sông dưới đập, với lưu lượng ${f(TU.Q, 0)} m³/s, mất ${TU.hL} m do ma sát trong ống áp lực. Từ mặt nước này đến mặt nước kia,</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["nếu không có gì mất đi: γQ Δz ", kW(M.turbIdeal(), 0)], ["đến tuabin: γQ h_T ", kW(M.turbPower(), 0)], [`đến trục (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]])}
      <p>Công suất bằng γ<i>Q</i> nhân cột áp, nên một nhà máy thủy điện cần hoặc rất nhiều nước hoặc độ cao rất lớn: một nhà máy kiểu dòng sông trên con sông lớn, hay một nhà máy trên núi với độ rơi dài. Hiệu suất của tuabin, trên 90% ở các nhà máy lớn, thuộc hàng cao nhất trong mọi loại máy.</p> `,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "Một tuabin dưới đập ",
  },
];

export const PLATES = {
  cv: { text: "Thể tích kiểm soát: một cái hộp cố định trong không gian. Nước chảy vào qua mặt trái và ra qua mặt phải. Nội dung bên trong thay đổi; còn nó thì không. ", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["dòng vào = dòng ra ", "dòng chảy dừng "]] },
  system: { text: "Hệ: phần nước đã lấp đầy cái hộp tại một thời điểm, được theo dõi khi nó di chuyển tiếp. Các định luật Newton áp dụng cho nó. ", facts: s => [["đã đi tiếp ", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["vẫn còn trong hộp ", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "Thể tích kiểm soát là cả cái bể. Khối lượng bên trong tăng với tốc độ ρ(Q_in − Q_out). ", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "Hai chỗ nước đi qua bề mặt của bể. Chỉ hiệu của chúng quyết định mực nước. ", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s vào `]] },
  jetp: { text: "Một tia tự do: áp suất khí quyển ở bên trong, nên không có lực áp suất nào tác dụng lên nó theo phương x. Nó mang động lượng ở tốc độ ṁV. ", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV ", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "Tấm chặn động lượng theo phương x của tia nước. Lực mà nó chịu là dòng động lượng mà nó lấy đi, ρAV². ", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["ở 10 m/s ", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "Tia nước vào cánh dẫn và ra khỏi nó: cùng tốc độ, hướng mới. ", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "Lực lên cánh dẫn: dọc theo tia nước, ṁV(1 − cos θ); vuông góc với nó, ṁV sin θ, về phía mà tia nước đã đến. ", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "Vòi phun cố định. Nước đuổi kịp xe với tốc độ V − U so với nó, và rời cánh dẫn với tốc độ V − U ngược về phía sau, so với xe. ", facts: () => [['V', `${J.V} m/s`], ["V − U ", `${f(J.V - M.MOV_U, 2)} m/s`], ["rời đi, so với mặt đất ", `${f(J.V - 2 * M.MOV_U, 2)} m/s về phía sau`]] },
  cart: { text: "Cánh dẫn làm nước quay 180° và bị đẩy đi bởi F = ρA(V − U)²(1 − cos θ). Tại U = V/3 công suất FU lớn nhất. ", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU ", `${f(M.movP(M.MOV_U), 0)} W`], ["công suất của tia nước ", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "Thể tích kiểm soát chứa nước trong vòi phun. Áp suất đẩy nước vào ở cửa vào; nó rời đi nhanh hơn qua cửa ra. ", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁) ", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "Nước đẩy vòi phun về phía hạ lưu; sáu bu lông giữ nó lại, chịu kéo. ", facts: () => [["lực lên vòi phun ", `${f(M.nozBolts(), 1)} N`], ["trên mỗi bu lông ", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "Cả hai mặt nước đều ở áp suất khí quyển và gần như đứng yên, nên cột áp của chúng chính là độ cao của chúng. ", facts: () => [["Δz ", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "Cánh quạt quay và ném nước ra ngoài, làm tăng áp suất của nó: h_p mét cột áp. ", facts: () => [['h_p', `${M.pumpHead()} m`], ["cho nước ", kW(M.pumpPower(), 2)], [`trục (η = ${P.eta}) `, kW(M.pumpShaft(), 2)]] },
  pline: { text: "EGL: phẳng trong hồ chứa dưới, lên h_p tại máy bơm, xuống h_L dọc theo ống đến mặt nước của hồ chứa trên. ", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz ", `${P.dz} m`]] },
  dam: { text: `Mặt hồ chứa và mực nước hạ lưu cách nhau ${TU.dz} m, cả hai đều ở áp suất khí quyển. `, facts: () => [["Δz ", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "Rôto quay khi nước chảy qua, kéo máy phát điện phía trên. Nước rời đi với cột áp ít hơn h_T. ", facts: () => [['h_T', `${M.turbHead()} m`], ["đến tua-bin", kW(M.turbPower(), 0)], [`đến trục (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]] },
  tline: { text: "EGL dốc xuống h_L trong ống áp lực, rồi giảm h_T tại tuabin, xuống mực nước hạ lưu. ", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
