// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Tính chất của chất lưu ", sub: "điều gì làm nên một chất lưu ",
    body: `
      <p class="lede">Đẩy ngang lên mặt trên của một khối gel và nó nghiêng đi đến một góc rồi dừng lại. Đẩy theo cách đó lên một lớp nước và nó không bao giờ dừng: nó tiếp tục biến dạng chừng nào bạn còn đẩy. Đó chính là định nghĩa. Một <b>chất lưu</b> là một chất biến dạng liên tục dưới một ứng suất trượt, dù nhỏ đến đâu.</p>
      <p>Chất lỏng và chất khí đều là chất lưu. Chất lỏng giữ nguyên thể tích và tạo một mặt thoáng; chất khí giãn ra để lấp đầy bình chứa. Cả hai đều không thể chống lại lực trượt khi đứng yên, đó là lý do một chất lưu ở trạng thái nghỉ hoàn toàn không có ứng suất trượt, chỉ có áp suất.</p>
      <p>Cơ học chất lưu coi chất lưu là một <b>môi trường liên tục</b>: các trường mật độ, áp suất và vận tốc trơn tru được xác định tại mọi điểm, dù chất lưu được tạo từ các phân tử. Một micromet khối không khí chứa khoảng 2.5 × 10<sup>7</sup> phân tử, nên các giá trị trung bình ổn định ở mọi thang mà một kỹ sư quan tâm.</p>
      <p>Chương này là bảng dữ liệu của chất lưu: nó nặng bao nhiêu (khối lượng riêng), khó làm trượt đến mức nào (độ nhớt), khó nén đến mức nào (mô đun nén), bề mặt của nó kéo ra sao (sức căng bề mặt) và khi nào nó sôi (áp suất hơi).</p> `,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "Cùng một lực trượt lên một vật rắn và một chất lưu ",
  },
  {
    kicker: '1.1', title: "Khối lượng riêng và trọng lượng riêng ", sub: "khối lượng và trọng lượng trên một thể tích ",
    body: `
      <p class="lede"><b>Khối lượng riêng</b> của một chất lưu là khối lượng trên một thể tích, ρ = <i>m</i>/<i>V</i>. <b>Trọng lượng riêng</b> của nó là trọng lượng trên một thể tích, và <b>tỉ trọng</b> của nó so sánh khối lượng riêng của nó với của nước ở 4 °C:</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C ", "ρ (kg/m³) ", "γ (N/m³) ", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>Một lít thủy ngân có khối lượng ${f(M.fluid('mercury').mass, 2)} kg; một lít không khí, ${f(M.fluid('air').mass * 1000, 2)} g. Chất lỏng hầu như không đổi khối lượng riêng theo áp suất, nên trong hầu hết bài toán chất lỏng ρ là hằng số. Khối lượng riêng của chất khí tuân theo định luật khí lí tưởng, ρ = <i>p</i>/(<i>RT</i>), với <i>R</i> = ${M.R_AIR} J/(kg·K) đối với không khí.</p>
      <p>Trọng lượng riêng là con số mà tĩnh học chất lưu vận hành trên đó: áp suất dưới một cột chất lưu tăng thêm γ cho mỗi mét độ sâu.</p> `,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "Mỗi chất một lít, của sáu chất lưu ",
  },
  {
    kicker: '1.2', title: "Độ nhớt ", sub: "sức cản khi bị làm trượt ",
    body: `
      <p class="lede">Dầu lấp đầy một khe ${f(C.h * 1000, 0)} mm giữa một tấm cố định và một tấm được kéo với <i>U</i> = ${f(C.U, 1)} m/s. Dầu chạm vào mỗi tấm chuyển động cùng nó (<b>điều kiện không trượt</b>), và ở giữa tốc độ tăng theo đường thẳng, <i>u</i> = <i>Uy</i>/<i>h</i>.</p>
      <p>Lực cần thiết tỉ lệ với tốc độ làm trượt dầu, <i>du</i>/<i>dy</i>. Hằng số là <b>độ nhớt động lực</b> μ (Pa·s):</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>Với dầu SAE 30 ở 20 °C, μ = ${f(C.mu, 2)} Pa·s, nên τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa. Trên một tấm ${f(C.A, 1)} m², đó là một lực ${f(M.couetteF(), 1)} N, và kéo với ${f(C.U, 1)} m/s biến ${f(M.couettePower(), 0)} W thành nhiệt trong dầu.</p>
      <p>Đường thuốc nhuộm đỏ vẽ thẳng ngang qua khe nghiêng đi, và cứ tiếp tục nghiêng: góc của dầu tăng với tốc độ <i>U</i>/<i>h</i> mỗi giây. Độ nhớt đặt ứng suất theo tốc độ biến dạng, không phải theo lượng biến dạng.</p> `,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "Dầu bị làm trượt giữa hai tấm ",
  },
  {
    kicker: '1.3', title: "Độ nhớt và nhiệt độ ", sub: "chất lỏng loãng đi; chất khí đặc lại ",
    body: `
      <p class="lede">Đun nước từ 0 đến 100 °C và độ nhớt của nó giảm đi ${f(M.muWater(0) / M.muWater(100), 1)} lần. Đun không khí cũng vậy và độ nhớt của nó tăng ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%. Hai điều này có nguyên nhân khác nhau.</p>
      <p>Trong chất lỏng, các phân tử xếp sát nhau và lực kết dính giữa chúng cản sự trượt; nhiệt làm lỏng nó ra. Trong chất khí, sức cản đến từ các phân tử mang động lượng từ lớp này sang lớp kia; nhiệt làm chúng chuyển động nhanh hơn và mang nhiều hơn.</p>
      ${rows(["T (°C) ", "μ nước (Pa·s) ", "μ không khí (Pa·s) ", "ν nước (m²/s) ", "ν không khí (m²/s) "], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>Tỉ số μ/ρ xuất hiện thường xuyên đến mức có tên riêng, <b>độ nhớt động học</b> ν (m²/s). μ của không khí nhỏ hơn của nước khoảng 55 lần, nhưng nó loãng hơn khoảng 830 lần, nên ν của không khí <i>lớn hơn</i> khoảng 15 lần.</p>
      <p class="hintline">Nước theo phương trình Vogel và không khí theo định luật Sutherland, cả hai trong khoảng 2% so với bảng số liệu.</p> `,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "μ theo nhiệt độ, chuẩn hóa về 20 °C ",
  },
  {
    kicker: '1.4', title: "Chất lưu Newton và phi Newton ", sub: "khi độ nhớt không phải là hằng số ",
    body: `
      <p class="lede">Một <b>chất lưu Newton</b> có một độ nhớt duy nhất: tăng gấp đôi tốc độ trượt thì ứng suất tăng gấp đôi. Nước, không khí, xăng và các loại dầu là chất lưu Newton, và mọi kết quả trong sách này đều giả định như vậy.</p>
      <p>Nhiều chất lưu hằng ngày thì không. <b>Độ nhớt biểu kiến</b> của chúng, τ chia cho <i>du</i>/<i>dy</i> (độ dốc của đường đỏ từ gốc tọa độ), thay đổi theo tốc độ:</p>
      <ul>
        <li><b>Loãng khi trượt</b>: càng bị làm trượt nhanh càng loãng. Sơn, tương cà, máu.</li>
        <li><b>Đặc khi trượt</b>: càng bị làm trượt nhanh càng đặc. Bột bắp trong nước.</li>
        <li><b>Chất dẻo Bingham</b>: hoàn toàn không chảy cho đến khi ứng suất vượt qua ứng suất chảy τ<sub>y</sub>, rồi chảy như chất lưu Newton. Kem đánh răng, sốt mayonnaise.</li>
      </ul>
      <p>Một mô hình phổ biến cho hai loại đầu là định luật lũy thừa τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>: <i>n</i> &lt; 1 loãng đi, <i>n</i> &gt; 1 đặc lại, <i>n</i> = 1 là Newton với μ = <i>K</i>.</p>
      <p class="hintline">Bốn đường cong là giả định, với các hằng số tròn số.</p> `,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "Ứng suất trượt theo tốc độ trượt ",
  },
  {
    kicker: '1.5', title: "Tính nén được ", sub: "khó nén đến mức nào ",
    body: `
      <p class="lede">Ấn xuống một cột chất lưu bằng một áp suất thêm <i>dp</i> và thể tích của nó co lại <i>dV</i>. <b>Mô đun nén</b> là áp suất cần thiết trên mỗi độ biến thiên tương đối của thể tích:</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>Của nước là ${f(M.EV_WATER / 1e9, 1)} GPa. Thêm một khí quyển (${f(M.BULK.dp / 1000, 1)} kPa) làm nó co lại ${f(M.waterStrain() * 1e6, 0)} phần triệu. Cùng một lực ấn lên không khí (giữ ở nhiệt độ không đổi) làm thể tích của nó giảm một nửa: với khí lí tưởng ở nhiệt độ không đổi, <i>E<sub>v</sub></i> = <i>p</i>.</p>
      <p>Đó là lý do chất lỏng được coi là <b>không nén được</b>. Chất khí cũng có thể, miễn là chúng chuyển động chậm so với âm thanh: dưới số Mach khoảng 0.3 khối lượng riêng của chúng thay đổi dưới khoảng 5%.</p>
      <p>Mô đun nén cũng quyết định tốc độ âm thanh, ${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}: ${f(M.cWater(), 0)} m/s trong nước. Với khí lí tưởng nó là ${tex.inline(String.raw`c = \sqrt{kRT}`)}, ${f(M.cAir(20), 0)} m/s trong không khí ở 20 °C (<i>k</i> = ${M.K_AIR}).</p> `,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "Cùng một lực ấn lên nước và lên không khí ",
  },
  {
    kicker: '1.6', title: "Sức căng bề mặt ", sub: "lực kéo dọc theo bề mặt chất lỏng ",
    body: `
      <p class="lede">Các phân tử ở bề mặt chất lỏng chỉ có lân cận ở một phía, nên bề mặt cư xử như một lớp màng căng. Lực kéo dọc theo nó, trên mỗi độ dài mép, là <b>sức căng bề mặt</b> σ (N/m): ${M.SIGMA_W} N/m đối với nước tiếp xúc không khí ở 20 °C.</p>
      <p>Nó làm tăng áp suất bên trong một giọt thêm Δ<i>p</i> = 2σ/<i>R</i> (${f(M.dropDp(0.001), 0)} Pa trong một giọt mưa 1 mm), và nó nâng nước lên trong một ống thủy tinh hẹp. Cân bằng lực kéo của bề mặt quanh miệng ống, 2π<i>R</i>σ cos θ, với trọng lượng của cột nước dâng lên, γπ<i>R</i>²<i>h</i>:</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["bán kính ống ", "0.5 mm ", "1 mm ", "2 mm "], [["nước dâng ", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>Giảm bán kính đi một nửa và độ dâng tăng gấp đôi. Nước làm ướt thủy tinh sạch (góc tiếp xúc θ ≈ 0°). Thủy ngân thì không (θ ≈ ${M.THETA_HG}°), nên cos θ âm và thủy ngân bị đẩy <i>xuống</i> ${f(-M.hgRise(0.001) * 1000, 1)} mm trong một ống 1 mm.</p>
      <p class="hintline">Không theo tỉ lệ: bán kính vẽ gấp 60 lần, độ cao gấp 40 lần.</p> `,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "Nước dâng lên trong ba ống mao dẫn",
  },
  {
    kicker: '1.7', title: "Áp suất hơi ", sub: "sự sôi và xâm thực ",
    body: `
      <p class="lede">Các phân tử thoát khỏi bề mặt chất lỏng cho đến khi hơi phía trên đẩy lại mạnh bằng lúc chúng thoát ra. Áp suất đó là <b>áp suất hơi</b> <i>p<sub>v</sub></i>, và nó tăng dốc theo nhiệt độ: ${f(M.pVap(20) / 1000, 2)} kPa đối với nước ở 20 °C, ${f(M.pVap(60) / 1000, 1)} kPa ở 60 °C, ${f(M.pVap(100) / 1000, 1)} kPa ở 100 °C.</p>
      <p>Một chất lỏng <b>sôi</b> khi áp suất tác dụng lên nó giảm xuống bằng áp suất hơi của nó. Ở mực nước biển đó là 100 °C. Ở độ cao khoảng 1600 m, nơi áp suất không khí khoảng ${f(M.DENVER / 1000, 0)} kPa, nước sôi ở ${f(M.boilAt(M.DENVER), 0)} °C.</p>
      <p>Sự sôi không cần nhiệt, chỉ cần áp suất thấp. Trong một dòng chảy nhanh, áp suất có thể giảm xuống dưới <i>p<sub>v</sub></i> (Chương 4 cho thấy vì sao), và các bọt hơi hình thành trong nước lạnh rồi vỡ dữ dội nơi áp suất hồi phục. Đó là <b>xâm thực</b>: nó làm rỗ chân vịt tàu và cánh quạt bơm, và nó giới hạn áp suất thấp nhất có thể trong một dòng chất lỏng.</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C) ", ylabel: "p_v (kPa), thang log ", label: "Áp suất hơi của nước trên thang log theo nhiệt độ: gần như một đường thẳng ", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">Theo phương trình Antoine cho nước, trong khoảng 0.5% so với bảng hơi nước từ 1 đến 100 °C.</p> `,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "Áp suất hơi của nước theo nhiệt độ ",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "Một khối gel mềm dán vào hai tấm. Ứng suất trượt τ làm nó nghiêng đến một góc γ = τ/G, với G là mô đun trượt của nó, và nó dừng ở đó. Bỏ lực đẩy đi và nó bật trở lại. ", facts: () => [["ứng suất trượt τ ", `${M.SHEAR.tau} Pa `], ["mô đun trượt G ", `${M.SHEAR.Gs} Pa `], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°, giữ nguyên `]] },
  fluid: { text: "Một lớp chất lưu chịu cùng ứng suất. Tấm cứ chuyển động, và đường thuốc nhuộm cứ nghiêng thêm: chất lưu biến dạng theo một tốc độ, không phải theo một lượng. Bỏ lực đẩy đi và thuốc nhuộm ở nguyên chỗ nó đã tới. ", facts: s => { const t = M.shearTime(ph('shear', s)); return [["thời gian bị làm trượt ", `${f(t, 1)} s`], ["mặt trên đã dịch ", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°, đang tăng `]]; } },
  cubes: { text: "Mỗi khối lập phương là một lít, cạnh 10 cm. Khối lượng của nó tính bằng kilôgam bằng khối lượng riêng tính bằng kg/m³ chia cho 1000; trọng lượng của nó là γ × 0.001 m³. ", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N `]) },
  plates: { text: "Các tấm. Mỗi tấm kéo dầu, và dầu kéo lại nó với τ = μU/h. Lực kéo F lên tấm trên cân bằng với lực cản đó, nên tấm chuyển động với tốc độ không đổi. ", facts: () => [['U', `${f(C.U, 1)} m/s`], ["khe h ", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h ", `${f(M.couetteTau(), 0)} Pa `], ["F = τA ", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "Dầu. Không trượt ở cả hai tấm, nên tốc độ tăng theo đường thẳng từ 0 ở đáy đến U ở đỉnh. Mọi lớp bị trượt với cùng một tốc độ, du/dy = U/h. ", facts: () => [["du/dy = U/h ", `${f(C.U / C.h, 0)} s⁻¹`], ["μ (SAE 30, 20 °C) ", `${C.mu} Pa·s`], ["u ở giữa khe ", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "Độ nhớt của nước giảm khoảng 2% mỗi độ gần nhiệt độ phòng, và giảm sáu lần từ lúc đóng băng đến lúc sôi. ", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C) ", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "Độ nhớt của không khí tăng theo nhiệt độ, xấp xỉ căn bậc hai của nhiệt độ tuyệt đối ở nhiệt độ cao (định luật Sutherland). ", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C) ", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "Một chất lưu Newton: một đường thẳng qua gốc tọa độ. Độ dốc của nó là độ nhớt, như nhau ở mọi tốc độ trượt. ", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa `], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "Các đường cong phi Newton. Đường đỏ từ gốc tọa độ đến điểm loãng khi trượt có độ nhớt biểu kiến là độ dốc của nó; hãy xem nó giảm khi tốc độ tăng. ", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["loãng đi: τ/(du/dy) ", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["đặc lại: τ/(du/dy) ", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["Ngưỡng chảy Bingham τ_y ", `${M.RHEO.bingham.ty} Pa `]]; } },
  wcol: { text: "Một mét nước. Áp suất thêm làm nó ngắn đi ΔV/V = Δp/E_v, vài phần trăm milimét: quá nhỏ để nhìn thấy. ", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["áp suất thêm ", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["ngắn đi ", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "Một mét không khí ở 1 atm. Giữ ở nhiệt độ không đổi, pV không đổi, nên tăng gấp đôi áp suất thì thể tích giảm một nửa. ", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["áp suất thêm ", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p ", f(M.airRatio(p), 3)], ["E_v = p ", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "Ba ống thủy tinh sạch trong nước. Bề mặt kéo lên quanh miệng ống với 2πRσ; cột nước dừng ở nơi trọng lượng γπR²h của nó cân bằng, nên h ∝ 1/R. ", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm `, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `Thủy ngân trong một ống thủy tinh 1 mm. Góc tiếp xúc của nó khoảng ${M.THETA_HG}°, nên bề mặt kéo xuống và cột thủy ngân nằm thấp hơn mực bên ngoài. `, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "Đường cong là nơi nước và hơi của nó cùng tồn tại. Phía dưới nó (áp suất cao hơn) nước vẫn là chất lỏng; hạ áp suất xuống đường cong và nó sôi. ", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["sôi ở 84 kPa ", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};
