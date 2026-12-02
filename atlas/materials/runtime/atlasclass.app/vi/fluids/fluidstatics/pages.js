// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Áp suất và tĩnh học chất lưu ", sub: "cùng một lực đẩy theo mọi phương ",
    body: `
      <p class="lede">Một chất lưu ở trạng thái nghỉ không thể chịu ứng suất trượt (Chương 1), nên lực duy nhất mà một phần của nó có thể tác dụng lên phần khác là một lực đẩy thẳng lên bề mặt giữa chúng: <b>áp suất</b>, lực trên một diện tích, tính bằng pascal (1 Pa = 1 N/m²).</p>
      <p>Cắt một cái nêm nhỏ ra khỏi nước tĩnh. Ba mặt chịu các áp suất <i>p<sub>x</sub></i>, <i>p<sub>z</sub></i> và <i>p<sub>s</sub></i>. Trọng lượng của nó tỉ lệ với thể tích, δ<i>x</i> δ<i>z</i>, trong khi các lực áp suất tỉ lệ với diện tích các mặt, δ<i>x</i> và δ<i>z</i>, nên khi cái nêm co lại thành một điểm, trọng lượng biến mất và cân bằng lực còn lại</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>với mọi góc θ của mặt xiên. <b>Áp suất tại một điểm là như nhau theo mọi phương</b> (định luật Pascal). Nó là một đại lượng vô hướng: một con số tại mỗi điểm, mà chương này tìm ở mọi nơi trong một chất lưu ở trạng thái nghỉ.</p>
      <p class="hintline">Mọi mũi tên có cùng độ dài: áp suất như nhau trên mọi mặt, dù góc nào.</p> `,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "Một cái nêm nước tĩnh ",
  },
  {
    kicker: '2.1', title: "Áp suất tăng theo độ sâu ", sub: "phương trình cơ bản của tĩnh học chất lưu ",
    body: `
      <p class="lede">Hãy theo dõi một khối nước nhỏ, cạnh ${f(M.ELEM.d * 100, 0)} cm, khi nó chìm xuống. Nó vẫn cân bằng, nên lực đẩy lên mặt đáy của nó phải lớn hơn lực đẩy xuống mặt trên của nó đúng bằng trọng lượng của nó.</p>
      <p>Viết điều đó cho một lớp có bề dày <i>dz</i> và diện tích <i>A</i>, với <i>z</i> hướng lên: <i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0, nên</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>Áp suất giảm khi đi lên, với tốc độ bằng trọng lượng riêng. Theo phương ngang nó hoàn toàn không đổi: các lực ngang lên một chất lưu ở trạng thái nghỉ không có gì để cân bằng ngoài chính chúng, nên <b>các điểm cùng độ sâu trong cùng một chất lưu liên thông có cùng áp suất</b>.</p>
      ${rows(['depth', "đẩy xuống lên mặt trên ", "đẩy lên lên mặt đáy ", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>Ở mọi độ sâu, hiệu số là trọng lượng của khối, ${f(M.elemForces(1).W, 2)} N, dù cả hai lực đẩy đều tăng.</p>
      <p class="hintline">Áp suất dư, nước ở 20 °C (γ = ${big(M.GAMMA_W)} N/m³).</p> `,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "Một khối nước đi xuống ",
  },
  {
    kicker: '2.2', title: "Áp suất thủy tĩnh ", sub: "chỉ độ sâu mới quan trọng ",
    body: `
      <p class="lede">Với chất lỏng, γ không đổi, và lấy tích phân <i>dp</i>/<i>dz</i> = −γ xuống một độ sâu <i>h</i> từ một mặt thoáng ở áp suất <i>p</i><sub>0</sub> cho</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>Không có gì về bình chứa xuất hiện. Ba bình chứa lượng nước rất khác nhau, nhưng chúng chung một kênh, nên nước của chúng đứng ở cùng một mức, và ở đáy mỗi bình, sâu ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m, áp suất là như nhau, ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)} áp suất dư. Điều này làm mọi người ngạc nhiên đến mức được gọi là <b>nghịch lý thủy tĩnh</b>.</p>
      <p>Quy tắc ngón tay cái cho nước: khoảng ${f(M.GAMMA_W / 1000, 1)} kPa trên mỗi mét độ sâu, hay thêm một khí quyển mỗi ${f(M.P_ATM / M.GAMMA_W, 1)} m.</p>
      <p>Cùng ý tưởng đó làm cho <b>kích thủy lực</b> hoạt động: một lực đẩy lên pít-tông nhỏ làm tăng áp suất ở mọi nơi trong chất lưu liên thông, và một pít-tông có diện tích gấp 100 lần chịu lực gấp 100 lần.</p> `,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "Ba bình, một mức nước ",
  },
  {
    kicker: '2.3', title: "Áp suất tuyệt đối, áp suất dư và chân không ", sub: "áp suất được đo từ số không nào ",
    body: `
      <p class="lede"><b>Áp suất tuyệt đối</b> được đo từ chân không hoàn toàn. Hầu hết đồng hồ đo thay vào đó đọc hiệu so với khí quyển xung quanh: <b>áp suất dư</b>. Dưới áp suất khí quyển, phần thiếu hụt thường được gọi là <b>chân không</b>.</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>Với khí quyển chuẩn, ${big(M.P_ATM)} Pa:</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))} (chân không ${kPa(-M.gauge(M.PT_B))}) `]])}
      <p>Một lốp xe ở "32 psi" là 32 psi áp suất dư, khoảng 47 psi tuyệt đối. Áp suất tuyệt đối không bao giờ âm; áp suất dư có thể âm, xuống đến −${f(M.P_ATM / 1000, 1)} kPa ở mực nước biển.</p>
      <p>Dùng loại nào? Định luật khí lí tưởng và áp suất hơi cần áp suất tuyệt đối. Lực lên các thành có không khí ở phía bên kia cần áp suất dư, vì khí quyển đẩy cả hai phía và triệt tiêu.</p> `,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "Một áp suất, đo từ hai số không ",
  },
  {
    kicker: '2.4', title: "Khí áp kế ", sub: "cân khí quyển ",
    body: `
      <p class="lede">Đổ đầy thủy ngân vào một ống, bịt kín một đầu và úp ngược nó vào một cái đĩa. Thủy ngân tụt xuống cho đến khi cột còn lại trong ống là cột mà khí quyển có thể giữ được. Phía trên nó gần như là chân không, chỉ chứa hơi thủy ngân ở khoảng 0.16 Pa. Evangelista Torricelli đã làm điều này vào năm 1643.</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>Ở 20 °C (γ = ${big(M.GAMMA_HG)} N/m³), áp suất chuẩn giữ được ${f(M.baroHg() * 1000, 0)} mm. Con số chuẩn 760 mm là cho thủy ngân ở 0 °C, đậm đặc hơn một chút.</p>
      <p>Một khí áp kế nước cần ${f(M.baroW(), 2)} m, và áp suất hơi của nó không còn bỏ qua được: ${f(M.PV_W / 1000, 2)} kPa ở 20 °C làm cột ngắn đi ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm.</p>
      <p>Khi các hệ thống thời tiết đi qua, áp suất khí quyển dao động vài kilopascal, và thủy ngân đi theo: cột hạ xuống nghĩa là một vùng áp thấp đang đến.</p> `,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "Khí áp kế thủy ngân và nước ",
  },
  {
    kicker: '2.5', title: "Áp kế ống chữ U ", sub: "áp suất từ các cột chất lỏng ",
    body: `
      <p class="lede">Một ống chữ U chứa chất lỏng nặng đọc được áp suất mà không có bộ phận chuyển động nào. Quy tắc: bắt đầu từ một đầu, <b>cộng γ<i>h</i> khi đi xuống, trừ khi đi lên</b>, và kết thúc ở đầu kia.</p>
      <p>Từ ống tại A, xuống qua nước đến thủy ngân, rồi lên theo thủy ngân đến đầu hở ở áp suất khí quyển (bằng không theo áp suất dư):</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>Với <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm và <i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>khoảng ${kPa(PA_EX)} áp suất dư. Thủy ngân được dùng vì nó rất nặng: gấp ${f(M.GAMMA_HG / M.GAMMA_W, 1)} lần nước, nên một áp suất lớn nằm gọn trong một ống ngắn. Với áp suất nhỏ, một chất lỏng nhẹ hơn cho cột dài hơn, dễ đọc hơn.</p> `,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "Một áp kế ống chữ U trên một đường ống nước ",
  },
  {
    kicker: '2.6', title: "Áp kế nghiêng ", sub: "kéo giãn một số đọc nhỏ ",
    body: `
      <p class="lede">Một hiệu áp suất ${M.inclDp(0.5)} Pa, điển hình của các ống dẫn khí và hầm gió tốc độ thấp, chỉ nâng nước lên ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm: khó đọc. Nghiêng ống đến một góc nhỏ θ và chất lỏng phải chạy một độ dài ℓ dọc theo nó để dâng cùng độ cao:</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>Tại θ = ${M.INCL.theta}°, số đọc được kéo giãn 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} lần: ${M.inclDp(0.5)} Pa đọc ra là ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm dọc theo ống.</p>
      <p>Bình chứa được làm rộng hơn nhiều so với ống, nên mực của nó hầu như không hạ, và số đọc chỉ lấy từ ống.</p>
      <p class="hintline">Nước trong ống. Các số đọc được vẽ gấp 10 lần kích thước thật.</p> `,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "Một áp kế ống nghiêng ",
  },
  {
    kicker: '2.7', title: "Khí quyển chuẩn ", sub: "khi bản thân chất lưu bị nén ",
    body: `
      <p class="lede">Khối lượng riêng của không khí giảm theo độ cao, nên γ trong <i>dp</i>/<i>dz</i> = −γ không phải là hằng số. Đặt ρ = <i>p</i>/(<i>RT</i>) vào đó:</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p><b>Khí quyển chuẩn Hoa Kỳ</b> cố định <i>T</i>(<i>z</i>): ${f(M.ATM.T0 - 273.15, 0)} °C và ${big(M.P_ATM)} Pa ở mực nước biển, lạnh đi ${M.ATM.beta * 1000} K mỗi km qua tầng đối lưu đến 11 km. Lấy tích phân cho</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>Nếu coi không khí là không nén được, ở khối lượng riêng mực nước biển, khí quyển sẽ hết ở ${f(M.ZTOP / 1000, 1)} km. Tuy nhiên, trên vài trăm mét, khối lượng riêng hầu như không đổi, đó là lý do một γ không đổi là đủ cho một tòa nhà hay một khinh khí cầu.</p> `,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "Áp suất theo độ cao ",
  },
];

export const PLATES = {
  wedge: { text: "Các lực lên cái nêm, trên mỗi mét chiều sâu. Theo phương ngang p_x δz cân bằng với phần của mặt xiên p_s δs sin θ; theo phương thẳng đứng p_z δx cân bằng với p_s δs cos θ. Vì δz = δs sin θ và δx = δs cos θ, các áp suất bằng nhau. ", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z ", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "Khối cân bằng: lực đẩy từ dưới lớn hơn lực đẩy từ trên đúng bằng trọng lượng của nó, ở mọi độ sâu. ", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["độ sâu (tâm) ", `${f(h, 2)} m`], ["từ phía trên ", `${f(F.top, 1)} N`], ["từ dưới lên", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "Cột nước phía trên mặt trên của khối. Trọng lượng của nó, cộng với khí quyển phía trên, là lực đẩy lên mặt đó. ", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["trọng lượng trên m² ", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["p dư ", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "Các bình chung một khối nước, nên các mặt thoáng ở cùng một mức và áp suất lên mỗi đáy là γh, bất kể bình chứa gì. ", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["độ sâu h", `${f(h, 2)} m`], ["p = γh ", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "Áp suất tuyệt đối tính từ không, một chân không hoàn toàn. Khí quyển địa phương là một điểm trên thang đó. ", facts: () => [["khí quyển chuẩn ", `${big(M.P_ATM)} Pa `], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "Áp suất dư tính từ khí quyển: dương ở trên nó, chân không ở dưới. ", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["số đọc, tuyệt đối ", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "Cột thủy ngân. Trọng lượng của nó trên một diện tích là lực khí quyển đẩy xuống cái đĩa, và nó lên xuống theo thời tiết. ", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "Nước, vẽ ở một phần mười chiều cao. Áp suất hơi của nó lấp đầy phần trên và làm cột ngắn đi khoảng 24 cm. ", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ ", `${f(M.baroW(p), 2)} m`], ["p_v ở 20 °C ", `${M.PV_W} Pa `]]; } },
  utube: { text: "Đi vòng quanh ống: từ A cộng γ_w h₁ xuống đến mặt phân cách, trừ γ_Hg h₂ lên đến mặt hở, và tổng bằng không theo áp suất dư. ", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁ ", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "Đường ống nước. Áp suất của nó tại A đẩy nước xuống nhánh trái cho đến khi độ cao thêm của thủy ngân cân bằng nó. ", facts: s => [["p_A dư ", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "Ống nghiêng 10°. Chất lỏng dâng một độ cao Δh = Δp/γ, nhưng chạy một độ dài ℓ = Δh/sin θ dọc theo ống, và đó là số đọc. ", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa `], ["Δh ", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "Khí quyển chuẩn: một mô hình của khí quyển trung bình, dùng để xếp hạng máy bay và hiệu chuẩn cao kế. ", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "Hai khí quyển đơn giản hơn để so sánh. Ở khối lượng riêng không đổi áp suất giảm theo đường thẳng; ở nhiệt độ không đổi nó giảm theo hàm mũ, p = p₀e^(−gz/RT). ", facts: () => [["khối lượng riêng không đổi: hết ở ", `${f(M.ZTOP / 1000, 2)} km`], ["15 °C không đổi: p ở 11 km ", kPa(M.pIsoT(11000))], ["chuẩn: p ở 11 km ", kPa(M.pStd(11000))]] },
};
