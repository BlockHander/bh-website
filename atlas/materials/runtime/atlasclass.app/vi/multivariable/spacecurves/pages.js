// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 2", title: "Đường cong trong không gian", sub: "một điểm chuyển động trong ba chiều",
    body: `
      <p class="lede">Một đường cong trong mặt phẳng cần hai hàm của <i>t</i>. Một đường cong trong không gian cần ba hàm, mỗi tọa độ một hàm, và giải tích làm việc trên từng hàm riêng rẽ.</p>
      <p>Hình vẽ một <b>đường xoắn ốc</b>, hình dạng của một chiếc lò xo hay một cầu thang xoắn. Nó đi vòng quanh một đường tròn trong khi leo lên với tốc độ đều, nên bóng của nó trên sàn là một đường tròn và độ cao của nó là một chiếc đồng hồ.</p>
      <p>Chương này hỏi về một đường cong trong không gian những câu hỏi quan trọng đối với chuyển động. Nó đang đi về hướng nào? Nó dài bao nhiêu? Nó uốn gấp đến mức nào? Và với một vật chuyển động: vận tốc và gia tốc của nó là gì?</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "Một đường xoắn ốc và bóng của nó",
  },
  {
    kicker: '2.1', title: "Hàm vectơ", sub: "ba tọa độ, một tham số",
    body: `
      <p class="lede">Một <b>hàm vectơ</b> cho một vectơ ứng với mỗi giá trị của <i>t</i>. Vẽ từ gốc tọa độ, các đầu mút của các vectơ vạch ra một <b>đường cong không gian</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>Riêng hai thành phần đầu thỏa <i>x</i>² + <i>y</i>² = 4. Do đó mọi điểm nằm trên mặt trụ bán kính 2 quanh trục <i>z</i>, và bóng trên sàn là đường tròn đó. Thành phần thứ ba leo đều, tăng π/2 ≈ ${f(M.PITCH, 3)} mỗi vòng.</p>
      <p>Giới hạn, tính liên tục, đạo hàm và tích phân của <b>r</b>(<i>t</i>) đều được lấy <b>theo từng thành phần</b>:</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>Vì vậy <b>r</b> liên tục ở bất cứ nơi nào cả ba thành phần đều liên tục. Đường xoắn ốc liên tục với mọi <i>t</i>.</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩",
  },
  {
    kicker: '2.2', title: "Đạo hàm và tiếp tuyến", sub: "giới hạn của các vectơ cát tuyến",
    body: `
      <p class="lede">Đạo hàm là giới hạn của một vectơ cát tuyến, dây cung từ <b>r</b>(<i>t</i>) đến <b>r</b>(<i>t</i> + <i>h</i>) chia cho <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>Với đường xoắn ốc, <b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩. Tại <i>t</i> = π/3 điểm đó là (1, √3, π/12) và <b>r</b>′ = ⟨−√3, 1, 1/4⟩. Cát tuyến xanh, vẽ khi <i>h</i> thu nhỏ, xoay về trùng với vectơ tiếp tuyến đỏ:</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["phần <i>x</i>", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>Giới hạn là −√3 ≈ −1.732. <b>Tiếp tuyến</b> tại điểm đó chạy dọc theo <b>r</b>′: (1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩. Chia cho độ dài để được <b>vectơ tiếp tuyến đơn vị</b>, <b>T</b> = <b>r</b>′/|<b>r</b>′|.</p>
      <p>Các quy tắc thông thường vẫn đúng, với hai tích cần để ý: (<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′, và cùng dạng cho ×, giữ nguyên thứ tự.</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "Các cát tuyến tiến sát đến r′",
  },
  {
    kicker: '2.3', title: "Độ dài cung", sub: "cộng dồn tốc độ",
    body: `
      <p class="lede">Trong một khoảng thời gian ngắn <i>dt</i>, điểm di chuyển một quãng |<b>r</b>′(<i>t</i>)| <i>dt</i>. Cộng chúng lại cho <b>độ dài</b> của đường cong:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>Với đường xoắn ốc, tốc độ không bao giờ đổi: |<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}. Do đó một vòng là</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>Con số đó lớn hơn chu vi của bóng một chút, 4π ≈ ${f(4 * Math.PI, 3)}, vì đường cong cũng leo lên. Các dây cung đỏ tiến đến độ dài từ phía dưới:</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>Đo dọc theo đường cong cho <b>tham số độ dài cung</b> <i>s</i> = (√65/4)<i>t</i>. Một đường cong viết theo <i>s</i> chuyển động với tốc độ 1.</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "Các dây cung, tiến sát đến một vòng",
  },
  {
    kicker: '2.4', title: "Độ cong", sub: "đường cong uốn gấp đến mức nào",
    body: `
      <p class="lede"><b>Độ cong</b> κ là tốc độ quay của vectơ tiếp tuyến đơn vị trên mỗi đơn vị quãng đường dọc theo đường cong. Một đường thẳng có κ = 0, và một đường tròn bán kính <i>ρ</i> có κ = 1/<i>ρ</i>:</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>Với đường xoắn ốc, <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩, và công thức cho một hằng số:</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>Con số đó nhỏ hơn 1/2 của bóng bán kính 2 một chút. Việc leo lên làm đường cong thẳng ra.</p>
      <p><b>Đường tròn mật tiếp</b> màu xanh (đường tròn “hôn”) có bán kính 1/κ = 65/32 ≈ ${f(M.RHO, 3)} và là đường tròn khớp với đường cong nhất tại điểm đó. Với đồ thị <i>y</i> = <i>f</i>(<i>x</i>), κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>. Parabol <i>y</i> = <i>x</i>² có κ = 2 tại đỉnh, và độ cong giảm dần về 0 khi parabol thẳng ra.</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "Đường tròn khớp nhất",
  },
  {
    kicker: '2.5', title: "Hệ chuyển động", sub: "T, N và B",
    body: `
      <p class="lede">Tại mỗi điểm, ba vectơ đơn vị vuông góc đi cùng đường cong:</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> chỉ nơi đường cong đang đi tới. <b>N</b> chỉ hướng nó đang rẽ, về phía tâm của đường tròn mật tiếp. <b>B</b>, <b>vectơ trùng pháp tuyến</b>, vuông góc với mặt phẳng mà đường cong đang uốn trong đó.</p>
      <p>Với đường xoắn ốc, <b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩ luôn chỉ thẳng vào trục, ngang bằng với sàn. Vectơ trùng pháp tuyến là ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65, luôn nghiêng ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° so với phương thẳng đứng và quay cùng đường xoắn ốc.</p>
      <p><b>B</b> quay nhanh đến đâu đo <b>độ xoắn</b>, sự vặn ra khỏi mặt phẳng. Một đường cong phẳng có độ xoắn bằng không. Đường xoắn ốc có độ xoắn không đổi 4/65.</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "T, N và B đi trên đường xoắn ốc",
  },
  {
    kicker: '2.6', title: "Chuyển động trong không gian", sub: "vận tốc và gia tốc",
    body: `
      <p class="lede">Với một vật chuyển động, <b>r</b>′ là <b>vận tốc</b> <b>v</b>, |<b>v</b>| là <b>tốc độ</b>, và <b>v</b>′ là <b>gia tốc</b> <b>a</b>. Đi theo chiều ngược lại, lấy tích phân gia tốc và dùng các giá trị ban đầu.</p>
      <p>Một quả bóng rời mặt đất với <b>v</b>(0) = ⟨3, 2, 8⟩ m/s, và trọng lực cho <b>a</b> = ⟨0, 0, −9.8⟩ m/s². Lấy tích phân hai lần từ <b>r</b>(0) = <b>0</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>Nó đạt đỉnh khi <i>z</i>′ = 0, tại <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s và ở độ cao ${f(M.ZTOP, 3)} m. Nó rơi xuống đất tại <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s, cách điểm ném ${f(M.RANGE, 2)} m dọc theo mặt đất.</p>
      <p>Gia tốc tách thành một phần dọc theo đường đi và một phần vuông góc với nó, <b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>:</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>Lúc ném <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s², nên quả bóng đang chậm lại. Ở đỉnh <i>a</i><sub>T</sub> = 0 và toàn bộ 9.8 m/s² làm cong đường đi.</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "Một vật được ném trong không gian",
  },
];

export const PLATES = {
  hCurve: { text: "Đường xoắn ốc r(t) = ⟨2 cos t, 2 sin t, t/4⟩ với 0 ≤ t ≤ 4π: hai vòng quanh trục z, leo π/2 mỗi vòng.", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "Thả mỗi điểm xuống sàn thì đường xoắn ốc trở thành đường tròn x² + y² = 4. Độ cao bị bỏ đi là t/4.", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["độ cao bị mất", f(M.R(s.helix)[2])]] },
  hPoint: { text: "Điểm ở đầu mút của vectơ vị trí r(t), vẽ từ gốc tọa độ.", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "Đường xoắn ốc, và điểm tại t = π/3: (2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12).", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "Dây cung đến r(t + h), chia cho h. Khi h thu nhỏ, nó xoay về trùng với tiếp tuyến và độ dài của nó tiến đến tốc độ.", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "Đạo hàm r′(π/3) = ⟨−√3, 1, 1/4⟩, vẽ từ điểm đó, và tiếp tuyến đi qua nó.", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "Một vòng của đường xoắn ốc, 0 ≤ t ≤ 2π. Tốc độ của nó không đổi, nên độ dài của nó là tốc độ × thời gian.", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["đường tròn bóng", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "Các dây cung thẳng giữa các điểm cách đều nhau theo t. Mỗi dây ngắn hơn cung nó cắt ngang, nên tổng tăng dần đến độ dài từ phía dưới.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["hụt mất", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "Mọi điểm của một đường xoắn ốc đều giống mọi điểm khác, nên độ cong của nó như nhau ở mọi nơi.", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["κ của đường tròn bóng", '1/2']] },
  kCircle: { text: "Đường tròn mật tiếp nằm trong mặt phẳng của T và N, có bán kính 1/κ, và có tâm cách điểm một khoảng 1/κ dọc theo N. Nó khớp với vị trí, hướng và độ uốn của đường cong tại điểm đó.", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "Điểm mà đường tròn chạm vào. Tâm của nó nằm ngay phía bên kia trục z, vượt qua trục 65/32 − 2 = 1/32.", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "Đường xoắn ốc, với hệ trục được vẽ ở nơi điểm đang đứng.", facts: s => [['t', f(s.frame)]] },
  fT: { text: "Vectơ tiếp tuyến đơn vị T = r′/|r′|. Nó leo cùng một góc ở mọi nơi: phần z của nó luôn là 1/√65 ≈ 0.124.", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "Pháp tuyến chính N = T′/|T′|, hướng về tâm cong. Với đường xoắn ốc nó chỉ ngang và thẳng vào trục.", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "Vectơ trùng pháp tuyến B = T × N, vuông góc với mặt phẳng uốn. Với đường xoắn ốc nó nghiêng cùng một lượng ở mọi điểm và quay cùng với nó.", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["góc so với phương thẳng đứng", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "Đường đi của quả bóng, một parabol trong mặt phẳng thẳng đứng qua điểm ném dọc theo ⟨3, 2⟩. Đường mờ bên dưới là bóng của nó.", facts: () => [['top', `${f(M.ZTOP, 3)} m tại ${f(M.TTOP, 3)} s`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "Quả bóng tại thời điểm t, và bóng của nó trên mặt đất chuyển động với tốc độ đều √13 ≈ 3.606 m/s.", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "Vận tốc, tiếp tuyến với đường đi, vẽ bằng 0.25 m trên mỗi m/s. Chỉ phần z của nó thay đổi.", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "Gia tốc của trọng lực, 9.8 m/s² thẳng xuống ở mọi thời điểm, vẽ bằng 0.1 m trên mỗi m/s². Phần của nó dọc theo v làm quả bóng chậm lại khi đi lên và nhanh lên khi đi xuống.", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};
