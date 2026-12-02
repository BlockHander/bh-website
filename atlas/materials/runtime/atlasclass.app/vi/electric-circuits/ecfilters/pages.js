// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "Chương 9", title: "Đáp ứng tần số", sub: "bộ lọc, đồ thị Bode và cộng hưởng",
    body: `
      <p class="lede">Trở kháng của cuộn cảm tăng theo tần số còn trở kháng của tụ điện giảm, nên một mạch chứa chúng đối xử với các tần số khác nhau theo cách khác nhau. Đó là một <b>bộ lọc</b>: nó cho một số tần số đi qua và chặn các tần số khác.</p>
      <p>Hình đưa một sóng sin 1 V vào một điện trở và một tụ điện, rồi quét tần số của nó qua hai decade, từ một phần mười của ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s đến mười lần giá trị đó. Ở tần số thấp, đầu ra (màu đỏ) trùng với đầu vào; ở tần số cao, nó nhỏ đi và trễ pha. Đồ thị bên phải kể toàn bộ câu chuyện của bộ lọc: độ lợi của nó ở mọi tần số.</p>
      <p>Bộ lọc có ở khắp nơi: núm chỉnh âm sắc trên loa, bộ phân tần đưa tiếng trầm đến loa trầm, bộ dò đài chọn ra một kênh, bộ lọc chống chồng phổ đặt trước mọi bộ chuyển đổi tương tự sang số. Chương này bao gồm:</p>
      <ul class="rules">
        <li><b>hàm truyền</b> và <b>tần số cắt</b>;</li>
        <li><b>decibel</b> và <b>đồ thị Bode</b>;</li>
        <li>bộ lọc RC <b>thông thấp</b> và <b>thông cao</b>;</li>
        <li><b>cộng hưởng</b> nối tiếp, <b>băng thông</b> và <b>hệ số phẩm chất</b>, cùng bộ lọc <b>thông dải</b> và <b>chặn dải</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "Một bộ lọc thông thấp được quét theo tần số",
  },
  {
    kicker: '9.1', title: "Hàm truyền", sub: "H(jω) = V_out/V_in",
    body: `
      <p class="lede"><b>Hàm truyền</b> của một bộ lọc là tỉ số giữa phasor đầu ra và phasor đầu vào, như một hàm của tần số. Độ lớn của nó là độ lợi; góc của nó là độ lệch pha.</p>
      <p>Với mạch RC, lấy đầu ra trên tụ điện, quy tắc chia áp với các trở kháng cho</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>với <b>tần số cắt</b></p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>Độ lớn |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²) bằng 1 ở dòng một chiều, khi tụ điện hở mạch, và giảm dần về 0 khi tụ điện nối tắt đầu ra. Tần số thấp đi qua được: đó là một <b>bộ lọc thông thấp</b>.</p>
      <p>Tại ω = ω<sub><i>c</i></sub>, |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}. Vì công suất tỉ lệ với bình phương điện áp, một nửa công suất đi qua được: ω<sub><i>c</i></sub> còn được gọi là <b>tần số nửa công suất</b>, biên quy ước của dải thông.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "Một bộ lọc thông thấp RC và độ lợi của nó",
  },
  {
    kicker: '9.2', title: "Decibel và đồ thị Bode", sub: "−20 dB mỗi decade",
    body: `
      <p class="lede">Độ lợi trải rộng qua nhiều bậc mười, nên các kĩ sư vẽ chúng trên thang logarit. Độ lợi tính bằng <b>decibel</b> là</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p><b>Đồ thị Bode</b> vẽ độ lợi theo dB, và pha, theo tần số trên thang logarit, mỗi bước của trục là một <b>decade</b> (một hệ số 10). Các độ lợi nhân với nhau trong một chuỗi các tầng thì chỉ đơn giản là cộng lại theo dB.</p>
      <p>Trên đồ thị Bode, bộ lọc thông thấp gần như là hai đường thẳng (màu xanh). Rất thấp hơn ω<sub><i>c</i></sub>, |<i>H</i>| ≈ 1: 0 dB. Rất cao hơn, |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω: mỗi decade tần số chia độ lợi cho 10, tức giảm <b>20 dB mỗi decade</b>. Hai đường gặp nhau tại ω<sub><i>c</i></sub>, nơi đường cong thực thấp hơn chúng ${g(-M.dB(M.lpMag(1)), 2)} dB: đó là <b>điểm −3 dB</b>.</p>
      <p>Pha giảm từ 0° đến −90°, đi qua −45° tại ω<sub><i>c</i></sub>. Phác đồ thị từ các đường tiệm cận là cách các kĩ sư đọc đáp ứng của một mạch chỉ trong nháy mắt; một bộ lọc có <i>n</i> tụ điện và cuộn cảm có thể giảm nhanh tới 20<i>n</i> dB mỗi decade.</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "Đồ thị Bode của bộ lọc thông thấp",
  },
  {
    kicker: '9.3', title: "Bộ lọc thông cao", sub: "đổi chỗ R và C",
    body: `
      <p class="lede">Đổi chỗ điện trở và tụ điện để lấy đầu ra trên điện trở. Lúc này tụ điện chặn tần số thấp và cho tần số cao đi qua:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>Tần số cắt vẫn như vậy, ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s. Dưới tần số đó, độ lợi tăng <b>+20 dB mỗi decade</b>; trên nó, độ lợi là 0 dB. Đồ thị Bode là ảnh phản chiếu của bộ lọc thông thấp qua ω<sub><i>c</i></sub>, còn pha chạy từ +90° xuống 0°, đi qua +45° tại ω<sub><i>c</i></sub>.</p>
      <p>Ở mọi tần số, hai đầu ra là hai phần của cùng một bộ chia áp, nên các phasor của chúng cộng lại thành đầu vào. Độ lớn của chúng không đơn giản cộng lại, nhưng công suất thì có: |<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["thông thấp (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["thông cao (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>Một bộ lọc thông cao ở vài hertz chính là <b>tụ điện ghép</b> giữa các tầng khuếch đại: nó ngăn mức một chiều của tầng này làm rối tầng sau trong khi vẫn cho tín hiệu đi qua.</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "Một bộ lọc thông cao RC",
  },
  {
    kicker: '9.4', title: "Cộng hưởng nối tiếp", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">Trong mạch RLC nối tiếp, trở kháng là</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>Cảm kháng của cuộn cảm tăng theo ω còn dung kháng của tụ điện giảm. Tại một tần số, chúng bằng nhau và triệt tiêu, chỉ còn <i>Z</i> = <i>R</i>, giá trị nhỏ nhất của nó. Đó là <b>cộng hưởng</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz.) Chính ω₀ này đã quyết định dao động tắt dần ở Chương 7: một mạch đáp ứng mạnh nhất ở tần số mà nó dao động tự nhiên.</p>
      <p>Khi được kích thích ở ${RLC.V} V đỉnh, dòng điện đạt đỉnh tại cộng hưởng với <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A và cùng pha với nguồn. Ngoài cộng hưởng, điện kháng trở lại và dòng điện giảm: tại 0.5ω₀ nó là ${g(M.iPk(RLC.R, 0.5), 3)} A.</p>
      <p>Tại cộng hưởng, điện áp trên tụ điện là <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V đỉnh, gấp ${g(M.Q)} lần ${RLC.V} V của nguồn. Điện áp trên cuộn cảm bằng nó nhưng ngược dấu, nên chúng triệt tiêu trong vòng. Các mạch cộng hưởng khuếch đại điện áp, điều này hữu ích trong radio nhưng nguy hiểm trong hệ thống điện.</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "Dòng điện đạt đỉnh tại cộng hưởng",
  },
  {
    kicker: '9.5', title: "Băng thông và Q", sub: "B = R/L, Q = ω₀/B",
    body: `
      <p class="lede">Lấy đầu ra trên điện trở: <i>H</i> = <i>R</i>/<i>Z</i>, bằng 1 tại ω₀ và giảm ở hai phía. Đó là một <b>bộ lọc thông dải</b>. Dải của nó hẹp đến đâu phụ thuộc vào <i>R</i>.</p>
      <p><b>Các tần số nửa công suất</b> ω<sub>1</sub> và ω<sub>2</sub>, nơi |<i>H</i>| = 1/√2, đánh dấu hai biên. Hiệu của chúng là <b>băng thông</b>, và tỉ số giữa ω₀ và băng thông là <b>hệ số phẩm chất</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i> (rad/s)", "<i>Q</i>", "ω<sub>1</sub> (rad/s)", "ω<sub>2</sub> (rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>Điện trở càng nhỏ, <i>Q</i> càng cao, đỉnh càng nhọn. Với <i>Q</i> cao, dải gần như có tâm tại ω₀: ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2. Chính xác thì ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>), là trung bình nhân.</p>
      <p><i>Q</i> là cùng một con số nhìn theo ba cách: độ nhọn của đỉnh; độ khuếch đại điện áp tại cộng hưởng (điện áp ${g(M.VC_RES)} V của tụ điện gấp <i>Q</i> = ${g(M.Q)} lần điện áp của nguồn); và, như ở Chương 7, dao động tự do tắt chậm đến mức nào. Một radio AM cần <i>Q</i> đủ cao để cho kênh 10 kHz của một đài đi qua và loại bỏ các kênh lân cận; tinh thể thạch anh đạt <i>Q</i> cỡ hàng chục nghìn.</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "Hai đáp ứng thông dải, Q = 5 và Q = 1",
  },
  {
    kicker: '9.6', title: "Bộ lọc chặn dải", sub: "một rãnh tại ω₀",
    body: `
      <p class="lede">Thay vào đó, lấy đầu ra trên cuộn cảm và tụ điện cùng nhau. Tại cộng hưởng, trở kháng của chúng triệt tiêu nhau, chúng hoạt động như một mạch nối tắt, và đầu ra bằng không. Xa ω₀, điện kháng tổng hợp của chúng lớn và phần lớn đầu vào xuất hiện trên chúng. Đó là <b>bộ lọc chặn dải</b> hay <b>bộ lọc notch</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>Các đầu ra thông dải và chặn dải là hai phần của cùng một bộ chia, nên các phasor của chúng cộng lại thành đầu vào: <i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1. Bộ lọc notch có cùng ω₀, băng thông và <i>Q</i> với bộ lọc thông dải: ở đây ω₀ = ${g(M.W0)} rad/s, <i>B</i> = ${g(M.bw(RLC.R))} rad/s, <i>Q</i> = ${g(M.Q)}.</p>
      <p>Bộ lọc notch loại bỏ một tần số không mong muốn mà vẫn giữ lại phần còn lại: tiếng ù 60 Hz mà đường dây điện cảm ứng vào thiết bị ECG và thiết bị âm thanh, hay một đài gây nhiễu mạnh.</p>
      ${rows(['filter', 'passes', "đầu ra lấy trên", "tại ω₀"], [["thông thấp (RC)", "dưới ω<sub><i>c</i></sub>", "<i>C</i>", '—'], ["thông cao (RC)", "trên ω<sub><i>c</i></sub>", "<i>R</i>", '—'], ["thông dải (RLC)", "gần ω₀", "<i>R</i>", "|<i>H</i>| = 1"], ["chặn dải (RLC)", "xa ω₀", "<i>L</i> và <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>Các bộ lọc thụ động này chỉ có thể làm mất tín hiệu. Thêm một op amp (Chương 5) thì cùng những ý tưởng đó tạo nên <b>bộ lọc tích cực</b> có độ lợi và độ dốc lớn hơn, đối tượng của một khóa học về điện tử hoặc về tín hiệu và hệ thống.</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "Một bộ lọc notch",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "Đầu vào (màu xanh) và đầu ra (màu đỏ) của bộ lọc thông thấp ở tần số hiện tại.", facts: lpFacts },
  opBode: { text: "Độ lợi của bộ lọc ở mọi tần số, tính bằng decibel.", facts: lpFacts },
  tfCircuit: { text: "Một bộ lọc thông thấp RC: R nối tiếp, C ở hai đầu ra.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "Tần số cắt: độ lợi là 1/√2, tức một nửa công suất.", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "Độ lợi theo tần số, trên các trục thông thường.", facts: lpFacts },
  bdAsymptotes: { text: "Xấp xỉ bằng đường thẳng: phẳng, rồi −20 dB mỗi decade.", facts: () => [['slope', "−20 dB/decade"]] },
  bdMag: { text: "Độ lớn tính bằng decibel trên trục tần số logarit.", facts: lpFacts },
  bdPhase: { text: "Pha: từ 0° đến −90°.", facts: lpFacts },
  hpCircuit: { text: "Một bộ lọc thông cao RC: C nối tiếp, R ở hai đầu ra.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "Đáp ứng thông thấp của cùng các linh kiện đó.", facts: () => [] },
  hpCurve: { text: "Đáp ứng thông cao.", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "Một mạch RLC nối tiếp, đầu ra lấy trên R.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "Dòng điện theo tần số: một đỉnh tại cộng hưởng.", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω: Q = 1, một đáp ứng rộng.", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "Mức nửa công suất, 1/√2.", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω: Q = 5, một đáp ứng nhọn. Các tần số cắt của nó được đánh dấu.", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "Một bộ lọc notch: đầu ra lấy trên L và C.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "Đáp ứng thông dải của cùng mạch đó.", facts: () => [] },
  bsCurve: { text: "Rãnh chặn: đầu ra biến mất tại ω₀.", facts: rsFacts(M.bsMag) },
};
