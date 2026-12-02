// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Sóng nước", sub: "năng lượng di chuyển, nước ở lại",
    body: `
      <p class="lede">Sóng lừng đi qua một đại dương, nhưng nước trong nó thì không. Mỗi phần tử nước đi một vòng nhỏ rồi trở về chỗ cũ; chỉ có <b>hình dạng</b> và <b>năng lượng</b> đi tiếp.</p>
      <p>Hình là một đợt sóng lừng ${W.H} m có chu kì ${W.T} s: các đỉnh sóng cách nhau ${f(W.L, 0)} m, chuyển động với tốc độ ${f(W.c, 1)} m/s. Mỗi chấm là một phần tử nước, quay một vòng mỗi chu kì sóng. Chấm màu đỏ nằm ở mặt nước.</p>
      <p>Chương này dùng <b>lí thuyết sóng tuyến tính (Airy)</b>: sóng nhỏ, nên độ dốc mặt nước nhỏ, trên nước vốn đang lặng. Nó giải thích vì sao sóng dài vượt sóng ngắn, vì sao sóng thần băng qua đại dương với tốc độ máy bay phản lực, và vì sao sóng dốc lên rồi vỡ trên bãi biển.</p>
      <p class="hintline">Chuyển động được vẽ lớn gấp ${M.DRAW}× so với thực tế.</p>
`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "Các phần tử quay tròn dưới một đợt sóng lừng",
  },
  {
    kicker: '2.1', title: "Mô tả một sóng", sub: "chiều cao, bước sóng, chu kì, tốc độ",
    body: `
      <p class="lede">Mặt nước của một sóng nhỏ là một hàm cosin truyền đi:</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p><b>Chiều cao</b> <i>H</i> tính từ đỉnh đến đáy sóng (${W.H} m), <b>bước sóng</b> λ từ đỉnh này đến đỉnh kế (${f(W.L, 1)} m), <b>chu kì</b> <i>T</i> là thời gian giữa hai đỉnh sóng đi qua một điểm (${W.T} s). Một đỉnh sóng đi được một bước sóng trong mỗi chu kì, nên tốc độ của nó, gọi là <b>tốc độ pha</b> hay vận tốc truyền, là</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p><b>Độ dốc</b> <i>H</i>/λ = ${f(W.steep, 3)} chính là ý nghĩa của “nhỏ” ở đây: lí thuyết tuyến tính đúng khi nó chỉ vài phần trăm.</p>
      <p class="hintline">Chiều cao được vẽ cao gấp khoảng 9× so với chiều dài.</p>
`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "Chiều cao, bước sóng và một đỉnh sóng đang chuyển động",
  },
  {
    kicker: '2.2', title: "Hệ thức tán sắc", sub: "sóng dài đi nhanh hơn",
    body: `
      <p class="lede">Trọng lực kéo một đỉnh sóng đang nhô lên trở xuống; quán tính của nước đưa nó vượt qua mức cân bằng. Giải phương trình Laplace cho dòng chảy bên dưới, với sự cân bằng đó ở mặt nước, ta liên hệ được tần số với số sóng và độ sâu <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>Vì vậy tốc độ <i>c</i> = ω/<i>k</i> phụ thuộc vào bước sóng: sóng nước là <b>sóng tán sắc</b>. Hai giới hạn:</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>Nước sâu (<i>h</i> &gt; λ/2) không cảm nhận được đáy: sóng càng dài càng nhanh. Nước nông (<i>h</i> &lt; λ/20) làm mọi sóng chậm lại về cùng một giá trị √(<i>gh</i>). Trên biểu đồ, <i>h</i> = ${M.DISP_H} m: sóng ngắn đi theo đường cong nước sâu, sóng dài thì phẳng ra ở ${f(M.cShallow(M.DISP_H))} m/s. Đợt sóng lừng ${W.T} s tới đây đã chậm lại còn ${f(M.DISP.swell)} m/s và ngắn lại còn ${f(M.DISP.swellL, 1)} m; chu kì của nó không thay đổi.</p>
`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "Tốc độ sóng theo bước sóng, nước sâu 10 m",
  },
  {
    kicker: '2.3', title: "Nước sâu", sub: "những vòng tròn nhỏ dần theo độ sâu",
    body: `
      <p class="lede">Dưới một sóng nước sâu, mỗi phần tử chuyển động theo một đường tròn. Ở mặt nước, bán kính của nó là <i>H</i>/2 = ${f(W.a, 1)} m và tốc độ của nó ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s, nhỏ hơn nhiều so với ${f(W.c, 1)} m/s của đỉnh sóng. Xuống phía dưới, các vòng tròn co lại theo hàm mũ:</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>Ở sâu nửa bước sóng (${f(W.L / 2, 0)} m), quỹ đạo bằng <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}% quỹ đạo ở mặt nước: một tàu ngầm ở đó hầu như không cảm thấy một cơn bão. Đó cũng là lí do “sâu” nghĩa là <i>h</i> &gt; λ/2: đáy nằm ngoài tầm với.</p>
      <p>Ở nước sâu, <i>c</i> = <i>gT</i>/2π và λ = <i>gT</i>²/2π, nên một đợt sóng lừng ${W.T} s dài ${f(W.L, 0)} m. Đo chu kì của các sóng ở một bãi biển và bạn biết chúng đã đi bao xa và nhanh đến đâu.</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "độ sâu dưới mặt nước (m)", ylabel: "kích thước quỹ đạo, % so với ở mặt nước", label: "Kích thước quỹ đạo theo độ sâu: giảm theo hàm mũ xuống 4 phần trăm ở nửa bước sóng", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>
`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "Quỹ đạo nhỏ dần theo độ sâu",
  },
  {
    kicker: '2.4', title: "Nước nông và sóng thần", sub: "mọi sóng đều ở √(gh)",
    body: `
      <p class="lede">Khi sóng dài hơn nhiều so với độ sâu của nước, các quỹ đạo dẹt thành <b>elip</b>. Nước bập bềnh tới lui gần như ở đáy cũng nhiều như ở mặt, và tốc độ không còn phụ thuộc vào bước sóng. Trên thềm sâu ${SH.h} m này, một sóng ${SH.T} s dài ${f(SH.L, 0)} m (<i>h</i>/λ = ${f(SH.ratio, 3)}) và chuyển động với ${f(SH.c, 2)} m/s; √(<i>gh</i>) cho ${f(SH.cs, 2)} m/s.</p>
      <p>Một <b>sóng thần</b>, do động đất nâng đáy biển lên, có thể dài hàng trăm kilômét, nên ngay cả đại dương sâu cũng là nước nông đối với nó:</p>
      <table class="data"><tr><th></th><th>độ sâu</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>Khi đến vùng nước nông, nó chậm lại từ tốc độ máy bay chở khách xuống bằng tốc độ chạy. Phần đuôi đuổi kịp phần đầu, sóng ngắn lại, và năng lượng của nó dồn lên thành chiều cao.</p>
      <p class="hintline">Chuyển động ngang được vẽ lớn gấp ${M.XDRAW}× so với thực tế.</p>
`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "Quỹ đạo dẹt trên một thềm nông",
  },
  {
    kicker: '2.5', title: "Vận tốc nhóm", sub: "năng lượng truyền với tốc độ riêng của nó",
    body: `
      <p class="lede">Cộng hai sóng có bước sóng hơi khác nhau và chúng phách nhau: các đỉnh sóng được gom thành nhóm dưới một <b>đường bao</b>. Mỗi đỉnh sóng chuyển động với tốc độ pha, nhưng đường bao, và cùng với nó là năng lượng, chuyển động với <b>vận tốc nhóm</b>:</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>Ở nước sâu <i>c</i><sub>g</sub> = <i>c</i>/2; ở nước nông <i>c</i><sub>g</sub> = <i>c</i>. Ở đây, hai sóng nước sâu dài ${f(GR.L1, 1)} m và ${f(GR.L2, 1)} m: các đỉnh sóng chuyển động với ${f(GR.c, 2)} m/s, đường bao với ${f(GR.cg, 2)} m/s.</p>
      <p>Hãy theo dõi đỉnh sóng màu đỏ: nó sinh ra ở phía sau của một nhóm, lớn dần khi đi qua giữa nhóm và tắt ở phía trước. Sóng lừng từ một cơn bão xa tới theo từng nhóm như vậy (“các đợt sóng”), và năng lượng của chúng đã băng qua đại dương với <i>c</i><sub>g</sub>, không phải <i>c</i>.</p>
      <p class="hintline">Hiển thị nhanh hơn thực tế ${GR.speed}×; chiều cao không theo tỉ lệ.</p>
`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "Các đỉnh sóng chạy qua một đường bao chậm hơn",
  },
  {
    kicker: '2.6', title: "Sóng dâng và sóng vỡ", sub: "chậm hơn, ngắn hơn, cao hơn, rồi đổ",
    body: `
      <p class="lede">Khi vào bờ, sóng giữ nguyên chu kì nhưng chậm lại, nên ngắn đi: sóng ${SO.T} s này dài ${f(SO.L0, 0)} m ở chỗ nước sâu ${SO.h0} m và dài ${f(SO.Lb, 0)} m ở nơi nó vỡ. Thông lượng năng lượng của nó, năng lượng trên một đơn vị diện tích nhân với <i>c</i><sub>g</sub>, không có chỗ nào để đi, nên khi <i>c</i><sub>g</sub> giảm thì chiều cao tăng:</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>Sóng vỡ khi nó không còn đỡ nổi đỉnh của mình. Ở nước nông, điều đó xảy ra khi <i>H</i> ≈ ${SO.gamma}<i>h</i> (giới hạn McCowan); ở nước sâu, khi độ dốc vượt quá khoảng 1/7. Sóng ${SO.H0} m này tăng lên ${f(SO.Hb)} m và vỡ ở chỗ nước sâu ${f(SO.hb)} m, cách bờ ${f(SO.len - SO.xb, 0)} m.</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "độ sâu h (m)", ylabel: "chiều cao sóng H (m)", label: "Chiều cao sóng theo độ sâu khi sóng dâng, và đường vỡ H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>
`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "Một sóng dâng và vỡ trên bãi biển",
  },
];

export const PLATES = {
  swell: { text: `Mỗi phần tử đi một vòng quỹ đạo của nó trong mỗi chu kì sóng. Tốc độ của nó nhỏ hơn nhiều so với đỉnh sóng: hình dạng đi tiếp, còn nước thì không.`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["tốc độ trên quỹ đạo aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `Quỹ đạo co lại một hệ số e sau mỗi λ/2π độ sâu (${f(1 / W.k, 1)} m ở đây).`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["tại 8 m", `${f(100 * M.decay(-8), 1)}%`], ["tại 28 m", `${f(100 * M.decay(-28), 1)}%`], ["tại λ/2", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `Mặt nước của một sóng nhỏ: một hàm cosin chuyển động sang phải.`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `Một đỉnh sóng đi được một bước sóng trong một chu kì.`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `Mỗi bước sóng có tốc độ riêng. Trên vùng nước sâu 10 m, sóng ngắn không cảm nhận được đáy và đi theo đường cong nước sâu; sóng dài bị giữ ở √(gh).`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `Đường nước sâu tăng không ngừng theo √λ; đường nước nông thì nằm ngang. Đường cong thật rời đường thứ nhất và nhập vào đường thứ hai.`,
    facts: () => [["sâu, λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["nông, h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `Một sóng dài trên thềm: tốc độ chỉ do độ sâu quyết định.`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `Gần đáy, chuyển động thẳng đứng biến mất (nước không thể đi xuyên qua nền), nhưng sự quét ngang gần như lớn bằng ở mặt.`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`${f(z, 1)} m trên đáy: ngang`, `${f(A, 2)} m`], [`${f(z, 1)} m trên đáy: lên xuống`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `Hai sóng có bước sóng gần bằng nhau, được cộng lại: nơi các đỉnh sóng thẳng hàng, tổng cao; nửa chu kì phách sau, chúng triệt tiêu nhau.`,
    facts: () => [["λ₁, λ₂", `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ["một nhóm", `dài ${f(GR.packet, 0)} m`], ["các đỉnh sóng c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `Đường bao là phách chậm giữa hai sóng. Nó chuyển động với Δω/Δk, vận tốc nhóm.`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `Sóng chậm lại và ngắn lại khi nước nông dần, và chiều cao của nó tăng để mang cùng một thông lượng năng lượng.`,
    facts: () => [["ngoài khơi: h, H, λ", `${SO.h0} m, ${SO.H0} m, ${f(SO.L0, 1)} m`], ["lúc vỡ: h, H, λ", `${f(SO.hb, 2)} m, ${f(SO.Hb, 2)} m, ${f(SO.Lb, 1)} m`]] },
  break: { text: `Qua đường này, đỉnh sóng vượt nhanh hơn nước bên dưới và đổ xuống hoặc cuộn xuống; sóng vỡ chạy vào bờ như một sóng xô, chiều cao của nó giữ gần 0.78h.`,
    facts: () => [["H / h lúc vỡ", f(SO.Hb / SO.hb, 3)], ["khoảng cách từ bờ", `${f(SO.len - SO.xb, 1)} m`]] },
};
