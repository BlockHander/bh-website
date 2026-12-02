// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 2", title: "Phương trình tự trị và các mô hình", sub: "nơi một đại lượng ổn định lại",
    body: `
      <p class="lede">Khi tốc độ thay đổi chỉ phụ thuộc vào đại lượng, ${t(String.raw`y' = f(y)`)}, phương trình được gọi là <b>tự trị</b>. Có thể đọc hành vi dài hạn của nó mà không cần giải.</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>Tại nơi <i>f</i>(<i>y</i>) = 0 (tại <i>y</i> = 0, 2 và 6) tốc độ bằng không, và một nghiệm bắt đầu ở đó sẽ ở lại đó. Giữa chúng, dấu của <i>f</i> cho biết <i>y</i> tăng hay giảm. Cột mũi tên ở bên trái, <b>đường pha</b>, mang toàn bộ thông tin đó: bắt đầu dưới 2 thì bạn kết thúc ở 0; bắt đầu trên 2 thì bạn kết thúc ở 6.</p>
      <p>Chương này xây dựng các mô hình từ tốc độ thay đổi (2.1), đọc đường pha (2.2) và tính ổn định (2.3), quan sát một điểm cân bằng biến mất khi một tham số thay đổi (2.4), và giải chính xác một mô hình phi tuyến (2.5).</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Các nghiệm và đường pha của chúng",
  },
  {
    kicker: '2.1', title: "Xây dựng một mô hình", sub: "tốc độ vào trừ tốc độ ra",
    body: `
      <p class="lede">Nhiều mô hình xuất phát từ một sự cân bằng: tốc độ một đại lượng thay đổi bằng tốc độ nó đi vào trừ tốc độ nó đi ra.</p>
      <p>Một bể chứa ${M.VOL} L nước. Nước muối với ${M.CIN} kg muối trong mỗi lít chảy vào với tốc độ ${M.FLOW} L/min, và hỗn hợp được khuấy đều chảy ra với tốc độ ${M.FLOW} L/min. Với <i>Q</i>(<i>t</i>) kg muối trong bể:</p>
      <ul>
        <li>vào: ${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>ra: ${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min.</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>Phương trình này vừa tuyến tính vừa tách biến được, và nghiệm của nó là ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}. Sau ${M.T_CHECK} min bể chứa ${f(M.Q_CHECK)} kg; nó đạt một nửa giới hạn ${M.QMAX} kg tại ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min.</p>
      <p>Giới hạn không cần giải: muối ngừng tích tụ khi lượng vào bằng lượng ra, ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}. Đó là nồng độ chảy vào, ${M.CIN} kg/L, nhân với ${M.VOL} L.</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "Các điểm cân bằng và đường pha", sub: "dấu của f cho biết hướng nào",
    body: `
      <p class="lede">Với ${t(String.raw`y' = f(y)`)}, hãy vẽ đồ thị <i>f</i> theo <i>y</i>. Các không điểm của nó là các <b>nghiệm cân bằng</b>, những hằng số <i>y</i>* với <i>f</i>(<i>y</i>*) = 0.</p>
      <p>Phía trên trục thì <i>f</i> &gt; 0, nên <i>y</i> tăng: mũi tên trên trục hướng sang phải. Phía dưới thì <i>y</i> giảm: mũi tên hướng sang trái. Trục này, cùng các mũi tên và điểm cân bằng, là đường pha.</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 đến 2</td><td>2 đến 6</td><td>&gt; 6</td></tr>
        <tr><th>dấu của <i>f</i></th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> chuyển động</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>Một nghiệm chuyển động dọc theo đường thẳng cho đến khi gần một điểm cân bằng, và không bao giờ chạm tới hay cắt qua điểm đó: tính duy nhất không cho phép, vì điểm cân bằng tự nó là một nghiệm. Chấm đỏ là nghiệm bắt đầu tại 2.05, leo dần về 6. Nó chuyển động nhanh nhất ở nơi |<i>f</i>| lớn nhất.</p>
      <p>Vì <i>f</i> không chứa <i>t</i>, dịch một nghiệm theo thời gian cho ta một nghiệm khác. Đó là lí do mọi cột của trường độ dốc đều giống nhau.</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) và đường pha",
  },
  {
    kicker: '2.3', title: "Ổn định ", sub: "độ dốc của f tại một điểm cân bằng",
    body: `
      <p class="lede">Một điểm cân bằng là <b>ổn định</b> nếu các nghiệm bắt đầu gần nó vẫn ở gần và tiến về nó, và <b>không ổn định</b> nếu chúng đi ra xa.</p>
      <p>Gần <i>y</i>*, hãy thay <i>f</i> bằng tiếp tuyến của nó: ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}. Khi đó khoảng cách đến điểm cân bằng tuân theo</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>Nó thu nhỏ nếu ${t(String.raw`f'(y^*) < 0`)} và lớn lên nếu ${t(String.raw`f'(y^*) > 0`)}. Ở đây ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>Gần 6, một khoảng cách thu hẹp như ${t('e^{-1.2t}')}: nó giảm một nửa sau mỗi ${f(Math.LN2 / 1.2)} đơn vị thời gian. Gần 2, một khoảng cách tăng gấp đôi sau mỗi ${f(Math.LN2 / 0.4)}.</p>
      <p>Nếu ${t(String.raw`f'(y^*) = 0`)} thì phép thử không cho biết gì. Với ${t(String.raw`y' = (y - 1)^2`)}, <i>y</i> tăng ở cả hai phía của 1: <b>bán ổn định</b>, hút từ phía dưới và đẩy ở phía trên.</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "Các độ dốc f′(y*)",
  },
  {
    kicker: '2.4', title: "Rẽ nhánh", sub: "khai thác một quần thể",
    body: `
      <p class="lede">Một quần thể cá tăng trưởng theo hàm logistic, và một ngư trường đánh bắt <i>H</i> con cá mỗi năm:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>Các điểm cân bằng là nghiệm của ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)}. Theo công thức nghiệm của phương trình bậc hai,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>Với <i>H</i> = ${M.H_ROUND} chúng là ${f(M.EQ_ROUND[0], 0)} và ${f(M.EQ_ROUND[1], 0)}. Điểm cao hơn là ổn định, trạng thái dừng của ngư trường. Điểm thấp hơn là không ổn định: một quần thể bị đẩy xuống dưới nó sẽ sụp đổ.</p>
      <p>Khi <i>H</i> tăng, hai điểm tiến lại gần nhau, và tại ${t(String.raw`H = rK/4 = ${M.HMAX}`)}, đỉnh của tốc độ tăng trưởng, chúng gặp nhau và biến mất. Với bất kì mức khai thác nào lớn hơn, <i>P</i>′ &lt; 0 tại mọi <i>P</i>, và quần thể tuyệt chủng, dù ban đầu lớn đến đâu.</p>
      <p>Một thay đổi đột ngột của các điểm cân bằng khi một tham số vượt qua một giá trị là một <b>rẽ nhánh</b>; loại này, hai điểm cân bằng nhập lại rồi biến mất, là rẽ nhánh nút–yên (saddle-node). Hình vẽ các điểm cân bằng theo <i>H</i>: nhánh ổn định là nét liền, nhánh không ổn định là nét đứt.</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "Các điểm cân bằng theo mức khai thác H",
  },
  {
    kicker: '2.5', title: "Một mô hình phi tuyến", sub: "rơi chịu lực cản bậc hai",
    body: `
      <p class="lede">Ở vận tốc của một người nhảy dù, lực cản không khí tăng theo bình phương vận tốc. Với khối lượng <i>m</i> = ${M.MASS} kg và hệ số cản <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>Nó là phương trình tự trị, và đường pha của nó có một điểm cân bằng với <i>v</i> &gt; 0: ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s, ổn định.</p>
      <p>Nó cũng tách biến được. Với phân tích thành các phân thức đơn giản, ${t(String.raw`\int \frac{dv}{g - kv^2}`)} cho</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>Với <i>t</i> nhỏ, tanh <i>x</i> ≈ <i>x</i>, nên <i>v</i> ≈ <i>gt</i>: lúc đầu là rơi tự do (đường nét đứt). Người nhảy dù đạt 90% vận tốc giới hạn khi ${t(String.raw`\tanh x = 0.9`)}, tại <i>t</i> ≈ ${f(M.T90)} s.</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "Độ dốc chỉ phụ thuộc vào y, nên mọi cột đoạn thẳng đều giống nhau.", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "Các nghiệm hằng y = 0, 2, 6, nơi độ dốc bằng không.", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "Sáu nghiệm. Những nghiệm bắt đầu dưới 2 chìm về 0, những nghiệm ở trên tăng hoặc giảm về 6. Không nghiệm nào cắt qua một điểm cân bằng.",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "Đường pha: trục y với các mũi tên cho dấu của f, chấm đặc cho điểm cân bằng ổn định, chấm rỗng cho điểm không ổn định.",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `Một bể được khuấy kĩ chứa ${M.VOL} L. Lưu lượng vào và ra bằng nhau, nên thể tích không bao giờ thay đổi.`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `Nước muối ${M.CIN} kg/L chảy vào với tốc độ ${M.FLOW} L/min; hỗn hợp chảy ra với tốc độ ${M.FLOW} L/min, ở nồng độ của bể Q/${M.VOL}.`,
    facts: () => [["muối vào", `${M.RATE_IN} kg/min`], ["muối ra", `Q/${M.TAU} kg/min`]] },
  salt: { text: "Muối hòa tan trong bể, tăng dần về nồng độ của dòng chảy vào.",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `Nghiệm Q = ${M.QMAX}(1 − e^(−t/${M.TAU})).`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["một nửa giới hạn tại", `${ff(M.T_HALF)} min`]] },
  now: { text: "Độ dốc của tiếp tuyến là tốc độ mà phương trình cho: 1 − Q/20 kg/min, nhỏ dần khi bể đầy lên.",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `Lượng vào bằng lượng ra khi Q/${M.TAU} = ${M.RATE_IN}, tại ${M.QMAX} kg.`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "Vế phải của phương trình, f(y) = −0.05y(y − 2)(y − 6), như một hàm của y. Các không điểm của nó là các điểm cân bằng.",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "Các mũi tên trên trục y: sang phải (y tăng) nơi đồ thị ở trên trục, sang trái nơi nó ở dưới.", facts: () => [["đi lên trên", '(−∞, 0), (2, 6)'], ["đi xuống trên", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "Chấm đặc: ổn định (các mũi tên hướng vào ở cả hai phía). Chấm rỗng: không ổn định (các mũi tên hướng ra xa).", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "Nghiệm bắt đầu tại y = 2.05: giá trị của nó trên trục, và tốc độ f(y) của nó ở phía trên.",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "Các tiếp tuyến của f tại các không điểm của nó. Dốc xuống nghĩa là ổn định, dốc lên nghĩa là không ổn định.", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "Điểm cân bằng trên 500(1 + √(1 − H/125)): ổn định, nơi quần thể ổn định lại.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "Điểm cân bằng dưới 500(1 − √(1 − H/125)): không ổn định, một ngưỡng.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `Tại H = ${M.HMAX} hai điểm cân bằng gặp nhau ở P = ${M.K_H / 2}, và vượt qua đó thì không còn điểm nào.`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "Đường pha cho mức khai thác hiện tại, vẽ theo chiều dọc: đi lên giữa các điểm cân bằng, đi xuống bên ngoài chúng.",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "không có: sụp đổ"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}), từ trạng thái nghỉ.`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "Không có không khí, v = gt. Trong một hay hai giây đầu, người nhảy dù bám sát nó.", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `Trọng lượng và lực cản cân bằng tại v = √(mg/c). Chấm là 90% của giá trị đó, ${ff(0.9 * M.VT, 1)} m/s.`, facts: () => [['terminal', `${M.VT} m/s`], ["90% tại", `${ff(M.T90)} s`]] },
  dragNow: { text: "Gia tốc 9.8 − v²/320, độ dốc của đường cong.", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
