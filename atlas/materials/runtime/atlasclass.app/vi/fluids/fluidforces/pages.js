// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Lực lên bề mặt và lực đẩy Archimedes ", sub: "cộng các áp suất lại ",
    body: `
      <p class="lede">Chương 2 cho áp suất tại mọi điểm trong nước tĩnh. Một kỹ sư thiết kế đập, cửa van hay thân tàu cần tổng: một lực, lớn bao nhiêu, và tác dụng ở đâu.</p>
      <p>Trên một bức tường thẳng đứng rộng ${M.WALL.b} m chắn nước sâu ${M.WALL.H} m, áp suất tăng từ không ở mặt nước đến γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa ở đáy. Vẽ bằng các mũi tên, nó tạo thành một tam giác: <b>lăng trụ áp suất</b>. Thể tích của nó là lực, và lực tác dụng qua trọng tâm của nó:</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Trọng tâm của một tam giác nằm ở một phần ba chiều cao tính từ đáy rộng, nên <i>F<sub>R</sub></i> tác dụng ở ${f(M.WALL.H / 3, 0)} m trên đáy, ${f(M.wallYR(M.WALL.H), 0)} m dưới mặt nước. Lực tăng theo <i>bình phương</i> của độ sâu: nước gấp đôi, lực gấp bốn, đó là lý do đập dày nhất ở chân.</p>
      <p>Khí quyển được bỏ qua vì nó đẩy cả hai phía của bức tường và triệt tiêu: mọi áp suất trong chương này là áp suất dư.</p> `,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "Một bức tường và lăng trụ áp suất của nó ",
  },
  {
    kicker: '3.1', title: "Lực lên một mặt phẳng ", sub: "F = γ h_c A ",
    body: `
      <p class="lede">Với mọi mặt phẳng, ở góc nào cũng vậy, hãy cộng <i>p dA</i> = γ<i>h dA</i> trên nó. Tích phân của <i>h dA</i> là diện tích nhân độ sâu của trọng tâm, nên đáp số rất đơn giản:</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>Độ lớn là áp suất tại trọng tâm nhân diện tích, bất kể hình dạng hay độ nghiêng. Phương vuông góc với bề mặt.</p>
      <p>Cửa van là ${Q.L} m nhân ${Q.b} m trên một bức tường dốc ${Q.theta}°, mép trên của nó ở ${Q.y1} m dọc theo mặt dốc. Trọng tâm của nó ở ${f(M.gateYc(), 2)} m dọc theo mặt dốc, nên</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Khi mực nước lên xuống, <i>h<sub>c</sub></i> thay đổi theo từng chút một, và lực cũng vậy.</p> `,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "Một cửa van nghiêng ",
  },
  {
    kicker: '3.2', title: "Tâm áp suất ", sub: "nơi lực tác dụng ",
    body: `
      <p class="lede">Lực không nằm ở trọng tâm. Áp suất tăng theo độ sâu, nên phần thấp hơn của bề mặt bị đẩy mạnh hơn, và hợp lực tác dụng thấp hơn, tại <b>tâm áp suất</b>. Cân bằng mômen quanh đường mặt nước cho</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>trong đó <i>y</i> được đo dọc theo mặt phẳng của bề mặt từ mặt thoáng và <i>I<sub>xc</sub></i> là mômen quán tính diện tích đối với một trục nằm ngang qua trọng tâm (<i>bh</i>³/12 đối với hình chữ nhật).</p>
      ${rows(["đỉnh cửa van ", 'y_c', 'y_R', "y_R − y_c "], [0, 0.5, 1.5, 3].map(d => [`${f(d, 1)} m xuống`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>Một cửa van ${M.COP.h} m ở mặt nước có tâm áp suất ở hai phần ba đường đi xuống. Hạ nó xuống, và áp suất trên nó trở nên đều hơn: khoảng cách thu hẹp, theo 1/<i>y<sub>c</sub></i>. Với cửa van nghiêng ở 3.1, <i>y<sub>R</sub></i> = ${f(M.gateYR(), 3)} m dọc theo mặt dốc, thấp hơn trọng tâm của nó ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm.</p> `,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "Một cửa van đi sâu hơn ",
  },
  {
    kicker: '3.3', title: "Mặt cong ", sub: "tách lực thành hai phần ",
    body: `
      <p class="lede">Trên một mặt cong, các mũi tên áp suất hướng về đủ mọi phía, nên ta cộng chúng theo từng phần. Vẽ vật tự do của nước tiếp xúc với bề mặt và cân bằng nó:</p>
      <ul>
        <li><b>Thành phần ngang</b> <i>F<sub>H</sub></i> bằng lực lên hình chiếu thẳng đứng của bề mặt: một hình chữ nhật phẳng ${R} m × ${M.ARC.b} m, ${kN(M.arcFH(), 2)}.</li>
        <li><b>Thành phần thẳng đứng</b> <i>F<sub>V</sub></i> bằng trọng lượng của nước phía trên bề mặt, đến mặt thoáng: một phần tư hình tròn nước, γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>Với một cửa van tròn có một cách tắt để biết nó tác dụng ở đâu: mọi mũi tên áp suất đều hướng dọc theo một bán kính, nên hợp lực đi qua tâm của đường tròn. Đó là lý do các cửa van cong (Tainter) trên đập tràn quay quanh một chốt ở tâm của chúng: lực đẩy của nước không tạo mômen quanh nó.</p> `,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "Một cửa van hình một phần tư đường tròn ",
  },
  {
    kicker: '3.4', title: "Lực đẩy Archimedes", sub: "Nguyên lý Archimedes",
    body: `
      <p class="lede">Mọi bề mặt của một vật chìm đều bị áp suất đẩy, và đáy sâu hơn đỉnh, nên tổng lực đẩy hướng lên. Độ lớn của nó đúng bằng trọng lượng của chất lưu mà vật chiếm chỗ:</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>và nó tác dụng qua trọng tâm của thể tích bị chiếm chỗ, <b>tâm đẩy</b>. (Hãy tưởng tượng vật được thay bằng nước: nước đó sẽ nổi tại chỗ, nên áp suất xung quanh phải đỡ đúng trọng lượng của nó.)</p>
      <p>Quả cầu bê tông có đường kính ${f(M.BALL.r * 200, 0)} cm: ${f(M.ballV(), 4)} m³, nặng ${f(M.ballW(), 0)} N. Khi chìm hoàn toàn, nó chiếm chỗ ${f(M.ballV() * M.RHO_W, 1)} kg nước, nên <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N và sợi cáp chỉ chịu ${f(M.tension(2 * M.BALL.r), 0)} N, tức ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}% trọng lượng của nó.</p>
      <p>Khi chìm một phần, thể tích bị chiếm chỗ là một chỏm cầu, π<i>s</i>²(3<i>r</i> − <i>s</i>)/3 với độ sâu <i>s</i>, và lực đẩy tăng chậm, rồi nhanh, rồi lại chậm. Khi đã chìm hoàn toàn, nó thôi tăng: độ sâu không còn quan trọng.</p> `,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "Một quả cầu được hạ xuống nước ",
  },
  {
    kicker: '3.5', title: "Ổn định ", sub: "vì sao có vật nổi thẳng đứng ",
    body: `
      <p class="lede">Một vật nổi cân bằng khi trọng lượng của nó, qua trọng tâm G, và lực đẩy, qua tâm đẩy B, bằng nhau và nằm trên cùng một đường thẳng đứng. Nó có <i>ổn định</i> hay không phụ thuộc vào điều xảy ra khi nó nghiêng.</p>
      <p>Làm cái hộp nghiêng và phần nước nó chiếm chỗ đổi hình dạng: nhiều hơn ở phía thấp, ít hơn ở phía cao, nên B dịch về phía thấp. Đường của lực đẩy giờ cắt đường trục giữa tại <b>tâm định khuynh</b> M. Nếu M ở trên G, trọng lượng và lực đẩy tạo thành một ngẫu lực làm cái hộp lật thẳng trở lại.</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>trong đó <i>I</i> là mômen quán tính của diện tích mặt nước đối với trục lắc và <i>V</i> là thể tích bị chiếm chỗ. Với cái hộp này, rộng ${M.BARGE.B} m nổi sâu ${f(M.draft(), 1)} m: <i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m, <i>KB</i> = ${f(M.KB(), 2)} m, <i>KG</i> = ${f(M.KG(), 2)} m, nên <i>GM</i> = ${f(M.GM(), 3)} m: ổn định.</p>
      <p>Một mặt nước rộng làm <i>I</i> lớn: đó là lý do một chiếc bè khó lật còn một khúc gỗ tròn lăn dễ dàng.</p> `,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "Một cái hộp nổi, đang lắc ",
  },
  {
    kicker: '3.6', title: "Chuyển động như vật rắn: gia tốc ", sub: "một mặt thoáng nghiêng ",
    body: `
      <p class="lede">Tĩnh học chất lưu cũng bao gồm chất lưu chuyển động mà không bị trượt lớp: mọi hạt có cùng gia tốc, như thể bị đóng băng thành khối rắn. Khi đó định luật II Newton cho một phần tử chất lưu thay cho cân bằng thủy tĩnh:</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>Các đường đẳng áp, kể cả mặt thoáng, nghiêng sao cho vuông góc với trọng lực hiệu dụng <b>g</b> − <b>a</b>:</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>Tại <i>a<sub>x</sub></i> = ${M.CART.a} m/s² mặt nước nghiêng ${f(M.surfDeg(M.CART.a), 1)}°, và trong một bể dài ${M.CART.w} m nước dâng ${f(M.rearRise(M.CART.a) * 100, 1)} cm lên thành sau. Đó là độ cao thành bể còn dư mà một xe bồn cần để phanh mà không bị tràn.</p> `,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "Một bể trên xe đang tăng tốc ",
  },
  {
    kicker: '3.7', title: "Chuyển động như vật rắn: quay ", sub: "một mặt thoáng hình paraboloid ",
    body: `
      <p class="lede">Quay đều một cái lon nước và, khi thành lon đã kéo toàn bộ nước theo kịp tốc độ, nó quay như một vật rắn: mỗi hạt chuyển động trên một đường tròn, có gia tốc hướng về trục là <i>rω</i>². Áp suất phải tăng ra phía ngoài để cung cấp điều đó, ∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>², và mặt thoáng trở thành một paraboloid:</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>Ở ${M.SPIN.w} rad/s (${f(M.rpm(M.SPIN.w), 0)} rpm) trong một cái lon bán kính ${f(M.SPIN.R * 100, 0)} cm, nước ở thành đứng cao hơn nước ở tâm ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm. Một paraboloid chứa đúng một nửa thể tích của hình trụ bao quanh nó, nên tâm hạ xuống một nửa số đó, ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm, và thành dâng lên nửa còn lại.</p>
      <p>Quay một cái thùng thủy tinh nóng chảy hoặc thủy ngân và mặt thoáng là một gương parabol hoàn hảo: kính thiên văn gương lỏng được làm theo cách này.</p> `,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "Một lon nước đang quay ",
  },
];

export const PLATES = {
  wall: { text: "Bức tường chịu toàn bộ lăng trụ áp suất. Mômen uốn của nó tại chân là F_R nhân H/3, tăng theo lập phương của độ sâu. ", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2 ", kN(M.wallF(h))], ["mômen tại chân ", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "Lăng trụ áp suất: γh ở mỗi độ sâu, vẽ bằng các mũi tên. Thể tích của nó là lực; trọng tâm của nó, ở một phần ba chiều cao, là nơi lực tác dụng. ", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["áp suất đáy γh ", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["tác dụng ở độ sâu ", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "Cửa van: áp suất vuông góc với nó ở mọi nơi, tăng dần xuống phía dưới mặt dốc. Tổng là áp suất tại trọng tâm nhân diện tích. ", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `${f(M.gateYR(q), 3)} m xuống dốc`]]; } },
  gate2: { text: "Trọng tâm (mực) và tâm áp suất (đỏ). Khoảng cách giữa chúng là I/(y_c A), thu nhỏ lại khi cửa van xuống sâu hơn. ", facts: s => { const d = M.copTop(ph('cop', s)); return [["độ sâu mép trên ", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "Áp suất lên cửa van, mỗi mũi tên dọc theo một bán kính. Chúng cộng lại thành một lực duy nhất qua tâm đường tròn. ", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["áp suất ở đáy ", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H là lực lên hình chiếu thẳng đứng; F_V là trọng lượng của phần tư hình tròn nước phía trên cửa van. Hợp lực của chúng đi qua tâm. ", facts: () => [["F_H = γ(R/2)(Rb) ", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b ", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["góc dưới phương ngang ", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "Các lực lên quả cầu: trọng lượng hướng xuống, lực căng và lực đẩy hướng lên. Chúng cân bằng ở mọi độ sâu, nên lực căng của cáp là trọng lượng trừ đi lực đẩy. ", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm trên ${f(M.BALL.r * 200, 0)} `], ["V bị chiếm chỗ ", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B ", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G đứng yên trong hộp; B dịch về phía thấp khi nó nghiêng; đường của lực đẩy cắt đường trục giữa tại M, phía trên G, nên ngẫu lực lật hộp thẳng lại. ", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["B dịch sang bên ", `${f(M.bShift(t).y * 100, 1)} cm`], ["tay đòn hồi phục GZ ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "Mặt thoáng vuông góc với g − a, trọng lực mà nước cảm nhận trong bể đang tăng tốc. ", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g ", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["dâng ở phía sau ", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "Mỗi hạt chuyển động trên một đường tròn; áp suất tăng ra phía ngoài cung cấp gia tốc hướng tâm của nó, và mặt thoáng đi theo áp suất. ", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["thành cao hơn tâm ", `${f(M.paraRise(w) * 100, 1)} cm`], ["độ sâu ở tâm ", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["độ sâu ở thành ", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
