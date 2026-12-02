// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Trường dòng chảy và Bernoulli ", sub: "chất lưu chuyển động ",
    body: `
      <p class="lede">Một chất lưu đang chuyển động không phải là một vật với một vận tốc duy nhất. Mỗi điểm trong nó có vận tốc riêng, nên cơ học chất lưu mô tả dòng chảy như một <b>trường vận tốc</b>: một vận tốc tại mọi điểm và mọi thời điểm.</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>Hình là nước chảy thẳng vào một bức tường rồi rẽ sang bên: <i>u</i> = <i>kx</i>, <i>v</i> = −<i>ky</i>, với <i>k</i> = ${M.K} s⁻¹. Tại gốc tọa độ vận tốc bằng không, đó là một <b>điểm đình trệ</b>. Ở đây không có gì phụ thuộc vào thời gian, nên dòng chảy là <b>dừng</b>.</p>
      <p>Một <b>đường dòng</b> là một đường tiếp xúc với vận tốc tại mọi điểm. Dọc theo nó, d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>, tích phân cho</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>một họ các hypebol. Trong dòng chảy dừng, các đường dòng cũng là quỹ đạo mà các hạt đi theo: các chấm xanh chạy theo chúng đến gần, chậm lại gần tường, rồi vọt đi sang bên.</p> `,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "Dòng chảy hướng vào một bức tường ",
  },
  {
    kicker: '4.1', title: "Theo dõi một hạt ", sub: "Cách nhìn Lagrange và Euler ",
    body: `
      <p class="lede">Có hai cách quan sát một dòng chảy. Đi theo một hạt và ghi lại điều xảy ra với nó (cách nhìn <b>Lagrange</b>), hoặc đứng ở một điểm và ghi lại những gì đi qua (cách nhìn <b>Euler</b>). Cơ học chất lưu chủ yếu dùng cách thứ hai, vì trường là thứ ta đo được.</p>
      <p>Đầu dò tại (2, 1) đọc cùng một vận tốc mãi mãi: dòng chảy là dừng. Vậy mà hạt thả tại (${M.P41.x0}, ${M.P41.y0}) chậm lại từ ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s, rẽ hướng rồi nhanh lên. Nó có gia tốc vì nó <i>di chuyển</i> đến những nơi có vận tốc khác. Gia tốc của một hạt là <b>đạo hàm vật chất</b> của trường:</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>Ở đây phần địa phương bằng không còn phần đối lưu thì không:</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>Tại đầu dò, |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s². Dòng chảy dừng không có nghĩa là dòng chảy không có gia tốc.</p> `,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "Một hạt và một đầu dò ",
  },
  {
    kicker: '4.2', title: "Bảo toàn khối lượng ", sub: "lượng chảy vào bằng lượng chảy ra",
    body: `
      <p class="lede">Khối lượng không tự sinh ra cũng không mất đi, nên trong dòng chảy dừng qua một ống, khối lượng đi qua mỗi tiết diện trong mỗi giây là như nhau. Với chất lỏng, có khối lượng riêng không đổi, lưu lượng thể tích cũng như nhau:</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>trong đó <i>V</i> là vận tốc trung bình trên tiết diện. Nước vào vòi phun với tốc độ ${f(N.V1, 0)} m/s qua một ống ${f(N.D1 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>Giảm đường kính đi một nửa thì diện tích còn một phần tư, nên nước phải chảy nhanh gấp bốn lần. Lưu lượng khối lượng là ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s, qua mọi tiết diện.</p>
      <p>Hãy nhìn các chấm: mỗi lát nước giữa hai chấm chứa cùng một thể tích, nên các lát bị kéo dài ra khi vào đầu hẹp. Đó là lý do một ngón tay bịt đầu vòi nước làm nước phun vọt ra.</p> `,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "Nước chảy qua một vòi phun ",
  },
  {
    kicker: '4.3', title: "Phương trình Bernoulli ", sub: "áp suất, tốc độ và độ cao, đổi cho nhau ",
    body: `
      <p class="lede">Áp dụng định luật II Newton cho một hạt chuyển động dọc theo một đường dòng, không có ma sát: các lực duy nhất là áp suất và trọng lượng. Tích phân dọc theo đường dòng, và với dòng chảy dừng không nén được,</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>dọc theo một đường dòng. Chia cho γ, mỗi số hạng là một độ cao, một <b>cột áp</b>: cột áp suất <i>p</i>/γ, cột áp vận tốc <i>V</i>²/2<i>g</i> và độ cao <i>z</i>. Tổng của chúng, cột áp toàn phần, không đổi.</p>
      <p>Ống thu hẹp từ ${f(B.D1 * 100, 0)} cm xuống ${f(B.D2 * 100, 0)} cm trong khi dâng cao ${B.z2} m. Tại 1, <i>p</i> = ${kPa(B.p1, 0)} và <i>V</i> = ${B.V1} m/s; phương trình liên tục cho <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s, và Bernoulli cho</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>kết quả là ${kPa(M.bernP2(), 1)}. Tính theo cột áp:</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>Trong ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa mà áp suất giảm, ${f(M.GAMMA * B.z2 / 1000, 1)} kPa trả cho việc dâng cao và ${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa cho tốc độ. Bernoulli chỉ tốt khi các giả thiết còn đúng: dừng, không nén được, không ma sát, dọc theo một đường dòng.</p> `,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "Một ống thu hẹp khi dâng cao ",
  },
  {
    kicker: '4.4', title: "Áp suất tĩnh, áp suất động và áp suất đình trệ ", sub: "đo tốc độ bằng một ống ",
    body: `
      <p class="lede">Nơi một đường dòng gặp mũi của một vật, chất lưu dừng lại. Bernoulli giữa một điểm ở thượng lưu và điểm đình trệ đó, ở cùng độ cao, cho</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p>Một <b>ống Pitot-static</b> đo cả hai: lỗ 3 ở mũi hướng vào dòng chảy và chịu áp suất đình trệ; các lỗ 4 ở bên hông song song với dòng chảy và chịu áp suất tĩnh. Hiệu của chúng cho tốc độ:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>Trong không khí ở ${M.PITOT.V} m/s (ρ = ${M.RHO_AIR} kg/m³), ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa, làm một áp kế nước dâng ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm. Số đọc tỉ lệ với <i>V</i>²: ở ${f(M.PITOT.V / 2, 1)} m/s nó cao bằng một phần tư. Mọi máy bay chở khách đều mang ống Pitot để đo tốc độ bay.</p>
      ${rows(['airspeed', '½ρV²', "cột nước "], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa `, `${f(M.manoH(v) * 1000, 1)} mm`]))} `,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "Một ống Pitot-static trong dòng không khí ",
  },
  {
    kicker: '4.5', title: "Tia tự do ", sub: "Torricelli và tiết diện co hẹp (vena contracta) ",
    body: `
      <p class="lede">Nước rời một bể qua một lỗ nhỏ, ${J.h} m dưới mặt nước: lấy một đường dòng từ mặt nước (đứng yên, áp suất khí quyển) đến tia nước (áp suất khí quyển). Áp suất triệt tiêu và độ cao biến thành tốc độ:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>bằng tốc độ của một hòn đá rơi từ cùng độ cao (Torricelli, 1643). Khi đã ra ngoài, tia nước ở áp suất khí quyển ở mọi nơi, nên mỗi giọt là một vật ném. Từ độ cao ${J.yh} m nó rơi trong ${f(M.jetFlight(), 3)} s và chạm đất cách ${f(M.jetRange(), 2)} m: 2√(<i>hy</i>).</p>
      <p>Lưu lượng không đơn giản là diện tích lỗ nhân <i>V</i>. Các đường dòng không thể rẽ gấp tại một lỗ có mép sắc, nên tia nước tiếp tục thu hẹp ngay bên ngoài lỗ, đến <b>tiết diện co hẹp (vena contracta)</b>, khoảng ${f(J.Cc * 100, 0)}% diện tích của lỗ. Với <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s và <i>C<sub>c</sub></i> = ${J.Cc},</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div> `,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "Một tia nước từ bể chứa ",
  },
  {
    kicker: '4.6', title: "Lưu lượng kế ", sub: "lưu lượng kế Venturi ",
    body: `
      <p class="lede">Bóp một ống thu êm xuống một họng rồi mở rộng ra lại. Nước chảy nhanh lên trong họng, nên áp suất của nó giảm. Đo độ giảm đó, và phương trình liên tục cùng Bernoulli cho lưu lượng, với β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>Lưu lượng kế này đi từ ${f(M.VEN.D1 * 100, 0)} cm xuống họng ${f(M.VEN.D2 * 100, 1)} cm (β = ${f(M.beta(), 1)}). Một độ giảm ${kPa(M.VEN.dp, 0)} có nghĩa là</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>ở họng, nên <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s. Một ống chữ U thủy ngân nối qua lưu lượng kế cho thấy độ giảm là Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm. Độ giảm áp suất tỉ lệ với <i>Q</i>², nên một nửa lưu lượng cho một phần tư độ giảm.</p>
      <p>Một lưu lượng kế thực đọc hơi cao, vì ma sát bị bỏ qua; một hệ số lưu lượng gần 0.98 hiệu chỉnh điều đó. Ống khuếch tán êm sau họng thu hồi phần lớn áp suất, đó là lý do một ống Venturi hao phí năng lượng ít hơn nhiều so với một tấm lỗ thông thường.</p> `,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "Một lưu lượng kế Venturi với ống chữ U thủy ngân ",
  },
  {
    kicker: '4.7', title: "Đường năng lượng và đường thủy lực ", sub: "Bernoulli vẽ thành hình ",
    body: `
      <p class="lede">Vẽ cột áp toàn phần dọc theo một ống và ta được <b>đường năng lượng</b> (EGL). Bỏ cột áp vận tốc đi và ta được <b>đường thủy lực</b> (HGL): độ cao mà nước sẽ dâng lên trong một ống nhỏ gắn vào đường ống.</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>Không có ma sát thì EGL phẳng ở mặt hồ chứa, ${E.H} m. Vòi phun ở dưới nó ${f(E.H - E.z, 0)} m quyết định tốc độ: <i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s, nên trong ống ${f(E.D * 100, 0)} cm có <i>V</i> = ${f(M.eglVpipe(), 2)} m/s và</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>Các ống nhỏ dọc theo ống đều đầy đến đường đó. Tại cửa ra của vòi phun, áp suất là áp suất khí quyển, nên HGL hạ xuống đúng tia nước.</p>
      <p>Nơi ống nhô lên trên HGL, áp suất bên trong thấp hơn áp suất khí quyển. Nhô đủ cao thì nó đạt tới áp suất hơi (${f(M.PV / 1000, 2)} kPa ở 20 °C): nước sôi, đó là <b>xâm thực</b>. Ở đây điều đó cần một chỗ gồ cao ${f(M.liftLimit(), 1)} m trên mốc chuẩn, ${f(M.liftLimit() - M.hglPipe(), 1)} m trên HGL. Chương 6 thêm ma sát, làm cả hai đường nghiêng xuống.</p> `,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "Một hồ chứa tháo nước qua một vòi phun ",
  },
];

export const PLATES = {
  flow: { text: "Các đường dòng của u = kx, v = −ky: các hypebol xy = C. Nơi chúng dồn lại, dòng chảy nhanh; gần điểm đình trệ chúng tách ra và dòng chảy chậm lại. ", facts: () => [['k', `${M.K} s⁻¹`], ["tốc độ tại (2, 1) ", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["tốc độ tại (0, 0) ", "0 (đình trệ) "]] },
  vfield: { text: "Một mũi tên tại mọi điểm của trường: hướng của nó là hướng vận tốc, độ dài của nó là tốc độ. Chính trường, chứ không phải một hạt nào, là sự mô tả. ", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²) "]] },
  particle: { text: "Vận tốc (xanh) và gia tốc (đỏ) của hạt. Quỹ đạo của nó là một đường dòng, vì dòng chảy là dừng. ", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "Một điểm cố định trong trường. Những gì đi qua nó thay đổi từng hạt một, nhưng số đọc vận tốc của nó thì không bao giờ: ∂V/∂t = 0. ", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s `], ['∂V/∂t', '0'], ["a của hạt đi qua ", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "Cùng một thể tích mỗi giây qua mọi tiết diện, nên tốc độ tỉ lệ với 1/D². Hình được vẽ lớn gấp 6 lần thật. ", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "Ống dâng cao 3 m (vẽ đúng tỉ lệ) trong khi đường kính của nó (vẽ gấp 3 lần) giảm một nửa. Tốc độ tăng gấp 4 lần; áp suất giảm để bù cho cả hai. ", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "Mỗi cột chồng độ cao (tối), cột áp suất (màu giấy) và cột áp vận tốc (xanh). Các cột khác nhau, nhưng đỉnh của chúng nằm trên cùng một đường đỏ. ", facts: () => [["cột áp toàn phần tại 1 ", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["cột áp toàn phần tại 2 ", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["V²/2g tại 2 ", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "Không khí dừng lại ở mũi (đỏ): áp suất của nó là áp suất tĩnh cộng ½ρV². Các lỗ bên hông thấy không khí trượt qua, ở áp suất tĩnh. ", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa `], ["ρ không khí ", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "Áp kế được nối với các lỗ 3 và 4. Nước của nó dâng cao hơn h ở phía áp suất tĩnh, với γh = p₃ − p₄. Cột được vẽ gấp 5 lần. ", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄ ", `${f(M.dynP(V), 0)} Pa `], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ) ", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "Mặt nước đứng yên và ở áp suất khí quyển. Cột áp toàn phần của nó, h trên lỗ, biến hết thành tốc độ tại lỗ. ", facts: () => [["cột áp h ", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["độ cao lỗ ", `${J.yh} m`]] },
  jet: { text: "Một tia tự do: áp suất khí quyển ở trong và ngoài, nên chỉ có trọng lực tác dụng lên mỗi giọt và tia nước là một parabol. ", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["thời gian bay", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61) ", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "Một đoạn thu hẹp êm đến họng và một đoạn mở rộng chậm trở lại. Dòng chảy nhanh lên 4 lần trong họng (β = 0.5); áp suất ở đó giảm. ", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂ ", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "Thủy ngân (tối) dưới nước: nhánh ở họng đứng cao hơn, vì áp suất ở họng thấp hơn. Độ cao của nó được vẽ gấp 3 lần. ", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂ ", kPa(M.venDp(Q), 1)], ["Δh thủy ngân ", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["SG thủy ngân ", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `Một ống ${f(E.D * 100, 0)} cm kết thúc bằng vòi phun ${f(E.d * 100, 0)} cm. Các ống nhỏ gắn vào nó là áp kế ống đo áp: mỗi ống đầy đến cột áp suất của đường ống. `, facts: () => [["V trong ống ", `${f(M.eglVpipe(), 2)} m/s`], ["V tại vòi phun ", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "EGL (đỏ) là cột áp toàn phần; HGL (xanh) nằm thấp hơn nó V²/2g. Nơi ống chảy nhanh lên, khoảng cách giữa chúng tăng. ", facts: () => [['EGL', `${E.H} m`], ["HGL trong ống ", `${f(M.hglPipe(), 2)} m`], ["cột áp suất trong ống ", `${f(M.hglPipe() - E.z, 2)} m`], ["xâm thực ở trên ", `${f(M.liftLimit(), 1)} m`]] },
};
