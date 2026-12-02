// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "Chương 8", title: "Sóng sin và phasor", sub: "mạch xoay chiều với số phức",
    body: `
      <p class="lede">Lưới điện cung cấp một sóng sin: ở Hoa Kỳ là ${MAINS.Vrms} V ở ${MAINS.f} Hz. Radio, âm thanh và phần lớn xử lí tín hiệu cũng được xây dựng từ các sóng sin. Và một mạch tuyến tính được kích thích bằng sóng sin sẽ đáp ứng, khi các quá độ đã tắt, bằng các sóng sin cùng tần số ở mọi nơi.</p>
      <p>Giải một mạch như vậy bằng đạo hàm rất nhọc nhằn. Mẹo của chương này là coi mỗi sóng sin như cái bóng của một mũi tên quay trong mặt phẳng phức: một <b>phasor</b>. Hình cho thấy điện áp ổ cắm theo cách đó: một mũi tên dài ${g(M.VM, 1)} V quay ${MAINS.f} vòng mỗi giây, có phần thực (màu xanh) là điện áp tại mỗi thời điểm.</p>
      <p>Với phasor, tụ điện và cuộn cảm trở thành các điện trở phức, đạo hàm trở thành phép nhân, và mọi kĩ thuật một chiều của năm chương đầu đều dùng được mà không đổi. Chương này bao gồm:</p>
      <ul class="rules">
        <li><b>sóng sin</b>, giá trị <b>hiệu dụng</b> và <b>phasor</b>;</li>
        <li><b>trở kháng</b> và phân tích mạch bằng phasor;</li>
        <li><b>công suất</b> xoay chiều: trung bình, phản kháng và biểu kiến, cùng <b>hệ số công suất</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "Một phasor đang quay và sóng mà nó vẽ ra",
  },
  {
    kicker: '8.1', title: "Sóng sin", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">Một điện áp hình sin được viết là</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>với ba số: <b>biên độ</b> <i>V<sub>m</sub></i> (giá trị đỉnh), <b>tần số góc</b> ω tính bằng rad/s, và <b>pha</b> φ, làm sóng trượt dọc theo thời gian.</p>
      <p>Sóng lặp lại sau mỗi <b>chu kì</b> <i>T</i> = 2π/ω; <b>tần số</b> <i>f</i> = 1/<i>T</i> tính bằng hertz (số chu kì mỗi giây), nên ω = 2π<i>f</i>. Với điện lưới của Hoa Kỳ:</p>
      ${rows(['', 'value'], [["tần số <i>f</i>", `${MAINS.f} Hz`], ["tần số góc ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["chu kì <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["biên độ <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>Biên độ không phải ${MAINS.Vrms} V. Giá trị ${MAINS.Vrms} V ghi trên nhãn là giá trị <b>hiệu dụng</b> (8.2); giá trị đỉnh lớn hơn √2 lần, ${g(M.VM, 1)} V. Điện lưới 230 V của châu Âu có đỉnh khoảng 325 V.</p>
      <p>Khi hai sóng sin cùng tần số, hiệu của các pha cho biết sóng nào đến trước. Nếu <i>v</i> = cos(ω<i>t</i> + 30°) và <i>i</i> = cos(ω<i>t</i> − 20°), thì <i>v</i> <b>sớm pha hơn</b> <i>i</i> 50°: nó đạt mỗi đỉnh sớm hơn 50° của một chu kì. Sóng sin là sóng cos trễ pha 90°: sin ω<i>t</i> = cos(ω<i>t</i> − 90°).</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "Điện áp của ổ cắm tường",
  },
  {
    kicker: '8.2', title: "Giá trị hiệu dụng", sub: "giá trị tương đương một chiều",
    body: `
      <p class="lede">Một sóng sin có trung bình bằng không, nên trung bình của nó không cho biết nó làm được bao nhiêu việc. Điều quan trọng đối với sự tỏa nhiệt là <i>công suất</i> trung bình, tỉ lệ với <i>bình phương</i> điện áp.</p>
      <p>Nối ổ cắm với một bóng đèn ${M.LAMP} Ω. Công suất <i>v</i>²/<i>R</i> (màu đỏ) dao động giữa 0 và ${g(M.P_PEAK, 1)} W hai lần mỗi chu kì (đèn nhấp nháy ở ${2 * MAINS.f} Hz, quá nhanh để nhìn thấy). Vì cos² có trung bình là ½, trung bình đúng bằng một nửa giá trị đỉnh: ${g(M.P_LAMP, 1)} W (màu xanh).</p>
      <p>Giá trị <b>căn quân phương</b> là điện áp một chiều sẽ cung cấp cùng công suất trung bình đó: căn bậc hai của trung bình bình phương.</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>Hệ số √2 chỉ đúng với sóng sin; giá trị hiệu dụng của sóng vuông bằng giá trị đỉnh của nó. Với các giá trị hiệu dụng, các công thức công suất một chiều áp dụng được mà không đổi:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>Đồng hồ đo, nhãn thiết bị và ổ cắm tường cho giá trị hiệu dụng trừ khi ghi khác. Bóng đèn lấy ${g(MAINS.Vrms / M.LAMP, 3)} A hiệu dụng, ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A đỉnh.</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "Công suất vào một bóng đèn",
  },
  {
    kicker: '8.3', title: "Phasor", sub: "một sóng sin dưới dạng một số phức",
    body: `
      <p class="lede">Công thức Euler, <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ, biến một sóng cos thành phần thực của một số phức đang quay (các kĩ sư viết <i>j</i> cho √−1, vì <i>i</i> là dòng điện):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>Mọi điện áp và dòng điện trong mạch đều có chung thừa số <i>e<sup>jωt</sup></i>, nên hãy bỏ nó đi. Phần còn lại, một số phức chứa biên độ và pha, là <b>phasor</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>Cộng các sóng sin cùng một tần số trở thành cộng các số phức. Lấy 3 cos ω<i>t</i> + 4 sin ω<i>t</i>. Dưới dạng phasor, 3∠0° + 4∠−90° = 3 − <i>j</i>4, có độ dài √(3² + 4²) = ${g(M.abs(M.SUM))} và góc ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>Trong hình, hai mũi tên màu xanh được cộng đầu nối đuôi và quay cùng nhau; cái bóng của tổng màu đỏ là sóng màu đỏ. (Ở đây ω = 1000 rad/s, nên một vòng quay mất 2π ms.)</p>
      <p>Lấy đạo hàm là nhân với <i>j</i>ω, vì d/d<i>t</i> của <i>e<sup>jωt</sup></i> là <i>j</i>ω<i>e<sup>jωt</sup></i>: một vòng quay 90° và một sự giãn ra ω lần. Lấy tích phân là chia cho <i>j</i>ω. Đó là điều biến các phương trình vi phân của mạch thành đại số.</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "Hai phasor và tổng của chúng",
  },
  {
    kicker: '8.4', title: "Trở kháng", sub: "Z = V/I",
    body: `
      <p class="lede">Viết định luật của mỗi phần tử bằng phasor. Điện trở: <b>V</b> = <i>R</i><b>I</b>. Cuộn cảm: <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> trở thành <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>. Tụ điện: <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> trở thành <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>. Mỗi cái là định luật Ohm với một <b>trở kháng</b> phức <b>Z</b> = <b>V</b>/<b>I</b>, tính bằng ohm:</p>
      ${rows(['element', "<b>Z</b>", `tại ${M.W} rad/s`, "<i>i</i> so với <i>v</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "cùng pha"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "trễ pha 90°"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "sớm pha 90°"]])}
      <p>Phần ảo của một trở kháng là <b>điện kháng</b> <i>X</i> của nó. Cảm kháng ω<i>L</i> của cuộn cảm tăng theo tần số: ở dòng một chiều nó là mạch nối tắt, ở tần số rất cao nó là mạch hở. Dung kháng 1/ω<i>C</i> của tụ điện giảm theo tần số: hở ở dòng một chiều, nối tắt ở tần số cao. Cả hai đều khớp với các quy tắc một chiều ở Chương 6.</p>
      <p>Đồ thị cho thấy cuộn cảm: dòng điện của nó (màu đỏ) đạt đỉnh sau điện áp (màu xanh) một phần tư chu kì. Một câu nhớ: <b>ELI the ICE man</b>. Trong cuộn cảm (L), điện áp (E) đến trước dòng điện (I); trong tụ điện (C), dòng điện đến trước điện áp.</p>
      <p>Trở kháng ghép giống hệt điện trở: nối tiếp thì cộng, song song thì nghịch đảo của chúng (<b>tổng dẫn</b> <b>Y</b> = 1/<b>Z</b>) cộng.</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "Các trở kháng trên mặt phẳng phức",
  },
  {
    kicker: '8.5', title: "Phân tích mạch bằng phasor", sub: "các phương pháp một chiều, với số phức",
    body: `
      <p class="lede">Để giải một mạch xoay chiều ở trạng thái xác lập: đổi mỗi nguồn thành một phasor và mỗi phần tử thành một trở kháng, giải bằng bất kì phương pháp một chiều nào (KVL, KCL, bộ chia, nút, vòng, Thévenin), rồi đổi các phasor trở lại thành sóng sin.</p>
      <p>Hình kích thích ${PART.R} Ω và ${PART.L * 1e3} mH nối tiếp bằng <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V. Trở kháng của cuộn cảm là <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω, nên</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>Chia các số phức ở dạng cực là chia các độ dài và trừ các góc. Trở lại miền thời gian: <i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A. Dòng điện trễ pha so với nguồn ${g(M.deg(M.THETA), 2)}°.</p>
      <p>Các điện áp trên từng phần tử: <b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V và <b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V. Các giá trị đỉnh của chúng cộng lại thành ${g(M.abs(M.VR5) + M.abs(M.VL5))} V, lớn hơn ${M.VS} V của nguồn, nhưng KVL vẫn đúng: các đỉnh xuất hiện vào những thời điểm khác nhau. Dưới dạng mũi tên, nối đầu với đuôi, chúng cộng lại đúng bằng ${M.VS}∠0° (màu đỏ).</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "Các điện áp của một mạch RL nối tiếp dưới dạng phasor",
  },
  {
    kicker: '8.6', title: "Công suất xoay chiều", sub: "P, Q, S và hệ số công suất",
    body: `
      <p class="lede">Công suất tức thời vào cùng tải RL đó là <i>p</i> = <i>vi</i>. Vì dòng điện trễ pha, nó dao động giữa ${g(M.P_AVG - M.S_APP)} W và ${g(M.P_AVG + M.S_APP)} W ở tần số gấp đôi tần số của nguồn. Nó trở nên <i>âm</i> trong một phần của mỗi chu kì: cuộn cảm trả năng lượng đã tích trữ về cho nguồn.</p>
      <p>Trung bình của nó là <b>công suất trung bình</b> (còn gọi là <b>công suất thực</b>), phần thực hiện công và tỏa nhiệt:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>trong đó θ, góc giữa điện áp và dòng điện, là góc của trở kháng tải. Kiểm tra: toàn bộ nó đi vào điện trở, <i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W.</p>
      <p>Hai đại lượng nữa hoàn tất <b>tam giác công suất</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [["công suất biểu kiến <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["công suất thực <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["công suất phản kháng <i>Q</i>", "<i>S</i> sin θ", g(M.Q), 'var'], ["hệ số công suất", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> đo năng lượng dao động qua lại mỗi chu kì mà không được sử dụng. <b>Hệ số công suất</b> <i>P</i>/<i>S</i> = cos θ cho biết bao nhiêu phần của dòng điện thực hiện công có ích: ở đây là ${g(M.PF * 100, 0)}%. Một điện trở thuần có hệ số công suất bằng 1; một cuộn cảm hay tụ điện thuần, bằng 0.</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "Công suất tức thời và tam giác công suất",
  },
  {
    kicker: '8.7', title: "Bù hệ số công suất", sub: "triệt tiêu dòng điện phản kháng",
    body: `
      <p class="lede">Nguồn phải cung cấp toàn bộ dòng điện, ${g(M.abs(M.I5))} A đỉnh, nhưng chỉ một phần của nó thực hiện công. Phần còn lại vẫn làm nóng dây dẫn và đè nặng lên các máy phát, nên các công ty điện lực tính thêm phí đối với các khách hàng lớn (các nhà máy đầy động cơ, vốn mang tính cảm) khi hệ số công suất thấp.</p>
      <p>Cách khắc phục là mắc một tụ điện qua tải. Dòng điện của tụ điện sớm pha 90°, ngược với phần trễ pha của cuộn cảm, nên hai phần triệt tiêu nhau. Để triệt tiêu <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>Hình lắp tụ dần dần. Dòng điện của tải không đổi, ${pol(M.I5)} A (màu xanh); tụ điện thêm ${pol(M.IC7)} A, thẳng lên; dòng điện của nguồn (màu đỏ) là tổng, tức KCL với phasor. Khi tụ điện được lắp đủ, nó là ${pol(M.I7)} A: cùng pha với điện áp, hệ số công suất bằng 1.</p>
      ${rows(['', 'before', 'after'], [["dòng của nguồn (đỉnh)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["hệ số công suất", g(M.PF), '1'], ["công suất thực", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["công suất biểu kiến", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>Tải vẫn nhận cùng ${g(M.P_AVG)} W, và nguồn cung cấp dòng điện ít hơn ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}%. Tổn hao trên dây dẫn, tỉ lệ với bình phương dòng điện, giảm ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%.</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "Một tụ điện triệt tiêu dòng điện phản kháng",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "Một phasor: một mũi tên quay với tốc độ ω. Phần thực của nó (màu xanh) là điện áp hiện tại.", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "Điện áp của ổ cắm theo thời gian.", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "Một sóng sin: biên độ, tần số và pha.", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "Biên độ, từ trục đến đỉnh, và chu kì, từ đỉnh đến đỉnh.", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "Công suất vào một bóng đèn 144 Ω: luôn dương, đạt đỉnh hai lần mỗi chu kì.", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "Công suất trung bình: bằng một nửa giá trị đỉnh, đối với một sóng sin.", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "Hai phasor, cộng đầu nối đuôi, và các sóng mà chúng biểu diễn.", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "Tổng: một phasor, một sóng sin.", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "Trở kháng của điện trở: thực.", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "Trở kháng của tụ điện: ảo âm.", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "Trở kháng của cuộn cảm: ảo dương.", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "Điện áp và dòng điện của cuộn cảm: dòng điện trễ một phần tư chu kì.", facts: () => [['phase', "i trễ pha so với v 90°"]] },
  anCircuit: { text: "Một mạch RL nối tiếp được kích thích ở 1000 rad/s.", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "Các điện áp trên điện trở và cuộn cảm, vuông góc với nhau.", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "Tổng phasor của chúng: điện áp của nguồn.", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "Công suất tức thời, âm trong một phần của mỗi chu kì.", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "Giá trị trung bình của nó: công suất thực.", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "Tam giác công suất: công suất thực nằm ngang, công suất phản kháng thẳng đứng, công suất biểu kiến là cạnh huyền.", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "Tải RL với một tụ điện mắc qua nó.", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "Dòng điện của tụ điện: sớm pha 90° so với điện áp.", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "Dòng điện của tải, như nhau dù có hay không có tụ điện.", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "Dòng điện mà nguồn cung cấp: tải cộng tụ điện.", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};
