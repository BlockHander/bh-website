// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Vật thể trong nước", sub: "tàu thủy, mô hình và chân vịt",
    body: `
      <p class="lede">Một vật chuyển động trong nước phải trả giá hai lần. Giống như vật trong không khí, nó kéo theo một lớp biên dọc theo bề mặt của nó (chương Chất lưu). Nhưng ở mặt thoáng nó còn tạo ra <b>sóng</b>, và mỗi sóng nó để lại phía sau mang theo năng lượng mà động cơ phải cung cấp.</p>
      <p>Hình nhìn xuống một chiếc thuyền đang chạy ${K.V} m/s, trong hệ quy chiếu của chính chiếc thuyền: nước chảy ngang qua, và vệt sóng đứng yên. Các đỉnh sóng cách nhau ${f(K.L, 1)} m và đều nằm trong một hình nêm có nửa góc ${deg(K.half)}°, bất kể tốc độ của thuyền.</p>
      <p>Chương này giải thích hình nêm đó, vì sao một thân tàu chuyển chỗ đâm vào một bức tường ở “tốc độ thân tàu”, vì sao một mô hình dài 40 cm trong bể thử có thể dự đoán lực cản của một con tàu, và vì sao chân vịt chạy nhanh lại sủi bọt.</p>
`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "Vệt sóng của một chiếc thuyền, nhìn từ trên cao",
  },
  {
    kicker: '3.1', title: "Vệt sóng Kelvin", sub: "một góc cho mọi con thuyền",
    body: `
      <p class="lede">Con thuyền khuấy động nước liên tục, phát ra các sóng nước sâu theo mọi hướng. Chỉ những sóng theo kịp thuyền mới tồn tại thành một mô hình ổn định: một sóng truyền theo góc θ so với hướng đi phải có tốc độ pha <i>V</i> cos θ.</p>
      <p>Ngay phía sau (θ = 0) là sóng <b>ngang</b>, với <i>c</i> = <i>V</i>, nên từ Chương 2</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>Các sóng truyền theo góc θ lớn hơn thì ngắn hơn và tạo thành các sóng <b>tỏa</b> ở hai bên. Vì năng lượng di chuyển với vận tốc nhóm, bằng một nửa tốc độ pha ở nước sâu, nên mô hình lấp đầy một hình nêm có nửa góc</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>Lord Kelvin tìm ra nó vào năm 1887. Một con vịt và một tàu chở hàng tạo ra cùng một góc; chỉ có bước sóng thay đổi, theo <i>V</i>².</p>
`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "Các đỉnh sóng ngang và sóng tỏa nằm trong hình nêm",
  },
  {
    kicker: '3.2', title: "Tốc độ thân tàu", sub: "bị mắc kẹt trong sóng của chính nó",
    body: `
      <p class="lede">Một thân tàu chuyển chỗ tạo ra một đỉnh sóng ở mũi và sóng ngang phía sau nó. Khi tàu tăng tốc, sóng dài ra, theo <i>V</i>². Khi sóng dài bằng thân tàu, đuôi tàu nằm trong đỉnh sóng kế tiếp và thân tàu cưỡi trong hõm sóng ở giữa: tốc độ đó là <b>tốc độ thân tàu</b>,</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>Với đường nước dài ${HL.L} m, <i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} hải lí/giờ (quy tắc của thủy thủ 1.34√<i>L</i><sub>ft</sub> cho ${f(HL.rule, 1)}). Chạy nhanh hơn nghĩa là phải trèo lên sóng mũi: lực cản tạo sóng tăng dốc, đó là lí do các tàu như vậy hiếm khi vượt qua nó, và là lí do các thân tàu lướt lại nâng mình lên khỏi mặt nước.</p>
      <p>Tỉ số <i>V</i>/√(<i>gL</i>) lại là <b>số Froude</b>, lần này với chiều dài của thân tàu.</p>
`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "Một thân tàu và sóng của chính nó",
  },
  {
    kicker: '3.3', title: "Điện trở", sub: "ma sát và tạo sóng",
    body: `
      <p class="lede">Lực cản của một con tàu được chia, theo William Froude, thành <b>ma sát bề mặt</b>, phụ thuộc vào số Reynolds, và phần <b>dư</b> (chủ yếu là tạo sóng), phụ thuộc vào số Froude:</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> là diện tích bề mặt ướt. Với <i>C</i><sub>F</sub>, các kiến trúc sư hải quân dùng đường tương quan ITTC 1957, một định luật tấm phẳng có thêm một biên an toàn:</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>Với thân tàu dài ${SP.L} m này ở ${SP.V} m/s trong nước biển, Re = ${sci(SP.Re)}, <i>C</i><sub>F</sub> = ${f(SP.CF, 5)} và, với <i>S</i> = ${SP.S} m², ma sát là ${f(SP.RF, 0)} N, tương ứng khoảng ${f(SP.PF / 1000, 2)} kW công suất đẩy. Ma sát tăng chậm hơn một chút so với <i>V</i>²; phần tạo sóng, nhỏ ở tốc độ thấp, vượt qua nó gần tốc độ thân tàu.</p>
`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "Ma sát bề mặt theo tốc độ",
  },
  {
    kicker: '3.4', title: "Thử mô hình", sub: "Tỉ lệ Froude trong bể thử kéo",
    body: `
      <p class="lede">Để dự đoán sóng của một con tàu, kéo một mô hình ở cùng số Froude: khi đó sóng của nó có cùng hình dạng, chỉ nhỏ hơn. Ở tỉ lệ 1 : ${MD.scale}, con tàu dài ${SP.L} m trở thành mô hình dài ${f(MD.L * 100, 0)} cm, và</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>Sóng của tàu dài ${f(MD.Lw, 2)} m, của mô hình dài ${f(MD.Lwm * 100, 1)} cm: đúng bằng 1/${MD.scale}. Lực tạo sóng tỉ lệ với lượng giãn nước, tức ${MD.scale}³ = ${MD.force.toLocaleString('en-US')} lần.</p>
      <p>Điểm vướng: số Reynolds không thể khớp cùng lúc. Số Reynolds của mô hình là ${sci(MD.Re)}, nhỏ hơn của tàu khoảng ${f(MD.reRatio, 0)} lần, nên hệ số ma sát bề mặt của nó lớn hơn (${f(MD.CFm, 5)} so với ${f(SP.CF, 5)}). <b>Phương pháp của Froude</b> xử lí việc này: đo tổng lực cản của mô hình, trừ đi ma sát của nó theo đường ITTC, nhân phần còn lại theo tỉ lệ Froude, rồi cộng ma sát của chính con tàu trở lại.</p>
`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "Một con tàu và mô hình 1 : 25 của nó, cùng một sóng",
  },
  {
    kicker: '3.5', title: "Xâm thực", sub: "khi nước sôi ở nhiệt độ thấp",
    body: `
      <p class="lede">Nơi nước tăng tốc qua một cánh chân vịt, áp suất của nó giảm, như Bernoulli đã nói. Nếu áp suất giảm xuống <b>áp suất hơi</b> (${f(M.P_VAP / 1000, 2)} kPa ở 20 °C), nước sôi ở nhiệt độ nước biển: các bọt hơi hình thành, rồi vỡ dữ dội ở phía sau, làm rỗ kim loại và gây tiếng ồn.</p>
      <p><b>Số xâm thực</b> so sánh biên độ dự trữ trên áp suất hơi với áp suất động:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>Xâm thực bắt đầu ở nơi hệ số áp suất trên cánh giảm xuống dưới −σ. Với một đầu cánh ở sâu ${PR.depth} m (<i>p</i> = ${f(PR.p / 1000, 1)} kPa) gặp nước ở ${PR.V} m/s, σ = ${f(PR.sigma, 3)}. Trên đường áp suất minh họa của mặt cắt này, đỉnh lực hút là ${f(M.CP_PEAK, 2)}, nên nó bị xâm thực trên khoảng ${f(PR.Vi, 1)} m/s.</p>
      <p>Nước sâu hơn (<i>p</i> cao hơn) hoặc đầu cánh chậm hơn (<i>V</i> thấp hơn) làm tăng σ: các chân vịt lớn, chạy chậm, và các chân vịt ở sâu dưới mặt nước, thì êm.</p>
`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "Đỉnh lực hút và σ đang giảm",
  },
];

export const PLATES = {
  crests: { text: `Mô hình sóng ổn định trong hệ quy chiếu của thuyền. Mỗi đường đỉnh sóng được vẽ từ nghiệm của Kelvin: các cung sóng ngang ngay phía sau, các đỉnh sóng tỏa vươn ra tới các điểm nhọn trên hình nêm.`,
    facts: () => [['V', `${K.V} m/s`], ["sóng ngang λ = 2πV²/g", `${f(K.L, 2)} m`], ["các sóng dọc theo điểm nhọn truyền với tốc độ", `${deg(K.cusp)}° so với hướng đi`]] },
  wedge: { text: `Nửa góc của hình nêm đến từ việc vận tốc nhóm của sóng nước sâu bằng một nửa vận tốc pha. Nó giống nhau ở mọi tốc độ.`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["góc vệt sóng toàn phần", `${deg(2 * K.half)}°`]] },
  boat: { text: `Chiếc thuyền vẽ từ trên cao. Trong hệ quy chiếu của nó, nước chảy ngang qua với tốc độ của thuyền.`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `Một thân tàu chuyển chỗ dài ${HL.L} m. Mũi tàu đẩy lên một đỉnh sóng; sóng ngang kéo theo phía sau.`,
    facts: () => [['L', `${HL.L} m`], ["tốc độ thân tàu √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["theo hải lí/giờ", f(HL.kn, 2)], ["Fn ở tốc độ thân tàu", f(HL.Fn, 3)]] },
  ownwave: { text: `Đoạn màu đỏ là một bước sóng của sóng thân tàu, 2πV²/g. Nó khớp với thân tàu ở tốc độ thân tàu.`,
    facts: () => [["λ tại 0.6 V_h", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["λ tại V_h", `${f(M.waveLen(HL.Vh), 2)} m`], ["λ tại 1.25 V_h", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `Ma sát bề mặt theo đường ITTC. C_F giảm chậm khi Re tăng, nên R_F tăng chậm hơn một chút so với V².`,
    facts: () => [["tại 1 m/s", `${f(M.friction(1), 0)} N`], ["tại 3 m/s", `${f(M.friction(3), 0)} N`], ["tại 6 m/s", `${f(M.friction(6), 0)} N`], ["C_F tại 3 m/s", f(SP.CF, 5)]] },
  hullspeed: { text: `Tốc độ thân tàu cho thân tàu dài ${HL.L} m. Dưới mức đó, ma sát là phần lớn lực cản; trên mức đó, tạo sóng chiếm ưu thế.`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `Con tàu kích thước thật. Sóng của nó phụ thuộc vào Fn; ma sát của nó phụ thuộc vào Re.`,
    facts: () => [["L, V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re ", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `Mô hình ở cùng số Froude. Mô hình sóng của nó là của con tàu, thu nhỏ 25 lần.`,
    facts: () => [["L, V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re ", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F (mô hình, tàu)", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `Một mặt cắt cánh (vẽ dày gấp đôi thực tế). Nước tăng tốc trên mặt hút cong của nó.`,
    facts: () => [["độ sâu đầu cánh", `${PR.depth} m`], ["áp suất tại đó", `${f(PR.p / 1000, 1)} kPa`], ["áp suất hơi", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `Mức mà bề mặt cánh thấp hơn áp suất dòng tự do, tính theo đơn vị ½ρV². Mang tính minh họa, đạt đỉnh gần mép trước như trên một mặt cắt thật.`,
    facts: () => [["đỉnh −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ là biên độ áp suất dự trữ mà nước có trước khi sôi, tính theo đơn vị ½ρV². Nơi lực hút vượt qua nó, một hốc khí hình thành.`,
    facts: () => [["σ tại 25 m/s, 3 m", f(PR.sigma, 3)], ["tốc độ bắt đầu xâm thực", `${f(PR.Vi, 1)} m/s`]] },
};
