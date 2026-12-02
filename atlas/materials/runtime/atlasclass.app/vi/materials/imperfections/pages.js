// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Khuyết tật và sự khuếch tán", sub: "không tinh thể nào hoàn hảo, và các nguyên tử chuyển động",
    body: `
      <p class="lede">Những tinh thể hoàn hảo của Chương 1 không tồn tại. Mọi tinh thể thật đều có nguyên tử bị thiếu, nguyên tử thừa, nguyên tử lạ và các mặt phẳng lệch chỗ, và những khiếm khuyết đó quyết định phần lớn cách nó ứng xử.</p>
      <p>Hình cho thấy hai trong số đó đang hoạt động. Ở bên trái, một nút mạng bị trống: một <b>nút khuyết</b>. Hết lần này đến lần khác, một nguyên tử lân cận (đỏ) nhảy vào đó, và nút khuyết di chuyển theo hướng ngược lại. Ở bên phải, một nguyên tử nhỏ (xanh) nằm trong các khoảng trống giữa những nguyên tử lớn hơn và nhảy từ khoảng trống này sang khoảng trống khác.</p>
      <p>Cả hai đều là <b>khuếch tán</b>: các nguyên tử chuyển động trong một chất rắn. Đó là cách thép được tôi cứng bề mặt, cách các chất pha tạp đi vào silicon, và là lí do các kim loại nóng thay đổi chậm chạp.</p>
      <p>Chương này liệt kê các khuyết tật, điểm, đường và biên, rồi đo sự khuếch tán: các định luật Fick, và cách khuếch tán tăng tốc rất dốc theo nhiệt độ.</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "Một nút khuyết và một nguyên tử xen kẽ đang chuyển động",
  },
  {
    kicker: '2.1', title: "Nút khuyết", sub: "có bao nhiêu nút mạng bị trống",
    body: `
      <p class="lede"><b>Nút khuyết</b> là một nút mạng không có nguyên tử. Nút khuyết không phải là lỗi sản xuất: mọi tinh thể trên không độ tuyệt đối đều phải có một số nút khuyết, vì sự mất trật tự mà chúng thêm vào làm giảm năng lượng tự do của nó. Số lượng cân bằng của chúng tăng rất dốc theo nhiệt độ:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> là số nút mạng nguyên tử, <i>Q<sub>v</sub></i> là năng lượng để tạo một nút khuyết, <i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(nguyên tử·K) là hằng số Boltzmann, và <i>T</i> tính bằng kelvin.</p>
      <p><b>Ví dụ: đồng ở ${V.tC} °C.</b> <i>Q<sub>v</sub></i> = ${V.Qv} eV/nguyên tử; ở nhiệt độ này ρ = ${V.rho} g/cm<sup>3</sup>, <i>A</i> = ${V.A} g/mol. Số nút mạng trong mỗi mét khối:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>Khoảng ${sci(M.VAC_FR)} số nút mạng bị trống, xấp xỉ một trên ${Math.round(1 / M.VAC_FR / 100) * 100}. Ở nhiệt độ phòng, tỉ lệ cân bằng gần ${sci(M.VAC_RT, 1)}. Một nguyên tử cũng có thể bị ép vào khoảng trống giữa các nút: một <b>nguyên tử tự xen kẽ</b>, hiếm hơn nhiều trong kim loại vì nó làm méo mạng quá nhiều.</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "Nút khuyết theo nhiệt độ",
  },
  {
    kicker: '2.2', title: "Tạp chất trong chất rắn", sub: "dung dịch rắn, và cách tính thành phần",
    body: `
      <p class="lede">Kim loại nguyên chất ít khi được dùng; phần lớn là <b>hợp kim</b>, với các nguyên tố khác được hòa tan có chủ đích. Khi các nguyên tử thêm vào vừa với tinh thể của chất nền mà không tạo ra cấu trúc mới, kết quả là một <b>dung dịch rắn</b>.</p>
      <p>Trong dung dịch rắn <b>thay thế</b>, các nguyên tử chất tan (đỏ, bên trái) chiếm chỗ của các nguyên tử chất nền. Các <b>quy tắc Hume-Rothery</b> cho biết khi nào điều đó xảy ra trong khoảng rộng: bán kính nguyên tử chênh lệch trong khoảng ±${M.HR.size}%, cùng cấu trúc tinh thể, độ âm điện tương tự, và hóa trị tương tự.</p>
      <table class="data">
        <tr><th>chất nền, chất tan</th><th>chênh lệch bán kính</th><th>cấu trúc</th><th>độ âm điện</th><th>kết quả</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Trong dung dịch rắn <b>xen kẽ</b>, các nguyên tử nhỏ (đỏ, bên phải) nằm trong các khoảng trống giữa các nguyên tử chất nền. Carbon trong sắt là trường hợp then chốt: nó làm mạng bị căng, nên hòa tan rất ít, và chút ít đó chính là thứ làm nên thép.</p>
      <p>Thành phần được cho theo <b>phần trăm khối lượng</b> hoặc <b>phần trăm nguyên tử</b>. Để đổi từ phần trăm khối lượng sang phần trăm nguyên tử,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>Với ${M.ALCU.C}% khối lượng đồng trong nhôm: ${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} % nguyên tử Cu: ít nguyên tử hơn so với khối lượng gợi ý, vì nguyên tử đồng nặng hơn.</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "Dung dịch rắn thay thế và xen kẽ",
  },
  {
    kicker: '2.3', title: "Lệch mạng", sub: "khuyết tật đường, và cách kim loại bị uốn",
    body: `
      <p class="lede"><b>Lệch mạng</b> là một khuyết tật đường: một hàng nguyên tử mà quanh đó mạng bị lệch khỏi vị trí. Trong một <b>lệch biên</b>, một nửa mặt phẳng nguyên tử thừa (đỏ) bị chèn vào tinh thể, kết thúc ở đường lệch, kí hiệu ⊥.</p>
      <p>Đẩy phần trên của tinh thể về một phía và phần dưới về phía kia (xanh). Lệch mạng không cần cả nửa trên trượt cùng lúc. Thay vào đó, các liên kết cạnh nửa mặt phẳng thừa đổi cặp từng hàng một, và lệch mạng trượt dọc theo <b>mặt trượt</b>. Khi nó rời khỏi tinh thể, phần trên đã dịch chuyển một khoảng cách nguyên tử.</p>
      <p>Khoảng cách đó là <b>vectơ Burgers</b> <b><i>b</i></b>: độ lớn và hướng của sự méo mạng. Trong lệch biên, <b><i>b</i></b> vuông góc với đường lệch; trong <b>lệch xoắn</b>, nó song song, và các mặt phẳng xoắn quanh đường như một đường dốc. Hầu hết lệch mạng thật là <b>lệch hỗn hợp</b>. Trong đồng FCC, <b><i>b</i></b> bằng nửa đường chéo mặt: <i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm.</p>
      <p>Dịch chuyển từng hàng một chỉ cần một phần nhỏ lực cần để trượt cả mặt phẳng, đó là lí do kim loại thật chảy ở ứng suất thấp hơn hàng trăm đến hàng nghìn lần so với một tinh thể hoàn hảo cần. Biến dạng dẻo <i>chính là</i> chuyển động của lệch mạng (Chương 4).</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "Một lệch biên đang trượt",
  },
  {
    kicker: '2.4', title: "Biên hạt và kích thước hạt", sub: "khuyết tật mặt phân cách, và cách quan sát chúng",
    body: `
      <p class="lede">Các khuyết tật mặt có nhiều loại: <b>bề mặt</b> tự do, nơi nguyên tử thiếu lân cận ở một phía; <b>biên hạt</b>, nơi hai hạt có định hướng khác nhau gặp nhau; và <b>biên song tinh</b>, nơi mạng ở một phía là ảnh phản chiếu của phía kia.</p>
      <p>Các nguyên tử ở biên hạt liên kết kém chặt hơn, nên biên có năng lượng và phản ứng mạnh hơn hạt bên trong. Đánh bóng một kim loại rồi ăn mòn bằng acid thì các biên bị tấn công trước: dưới kính hiển vi chúng hiện ra như những đường tối (hình), mỗi hình khép kín là một hạt.</p>
      <p>Kích thước hạt được báo cáo bằng <b>chỉ số kích thước hạt ASTM</b> <i>G</i>: ở độ phóng đại 100× có <i>n</i> hạt trên mỗi inch vuông ảnh, trong đó</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p><i>G</i> lớn hơn nghĩa là nhiều hạt hơn, nhỏ hơn. Với <i>G</i> = ${M.ASTM.G}, <i>n</i> = ${M.ASTM_N} hạt/in<sup>2</sup> ở 100×. Ở một độ phóng đại khác <i>M</i>, nhân với (100/<i>M</i>)<sup>2</sup>: ở ${M.ASTM.mag}×, ${f(M.ASTM_NM, 1)} hạt/in<sup>2</sup>.</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "Biên hạt trong một ảnh hiển vi",
  },
  {
    kicker: '2.5', title: "Cơ chế khuếch tán", sub: "một nguyên tử đi từ nút này sang nút kế tiếp bằng cách nào",
    body: `
      <p class="lede">Một nguyên tử dao động quanh nút của nó hàng tỉ lần mỗi giây. Thỉnh thoảng nó nhận đủ năng lượng để phá vỡ các liên kết và nhảy. Hai cơ chế đảm nhiệm phần lớn sự khuếch tán trong kim loại.</p>
      <p><b>Khuếch tán nút khuyết</b> (bên trái): một nguyên tử đổi chỗ với một nút khuyết lân cận. Nguyên tử và nút khuyết chảy theo hai hướng ngược nhau. Đó là cách các nguyên tử chất nền di chuyển (<b>tự khuếch tán</b>) và cách các chất tan thay thế di chuyển, nên tốc độ của nó phụ thuộc vào số nút khuyết, mà số này tăng theo nhiệt độ (2.1).</p>
      <p><b>Khuếch tán xen kẽ</b> (bên phải): một nguyên tử nhỏ (xanh) như carbon, hydrogen hoặc nitrogen nhảy từ khoảng trống xen kẽ này sang khoảng trống kế tiếp. Luôn có sẵn các khoảng trống để nhảy vào, và các nguyên tử nhỏ chui qua dễ hơn, nên khuếch tán xen kẽ thường nhanh hơn nhiều so với khuếch tán nút khuyết.</p>
      <p>Cả hai đều cần một <b>năng lượng hoạt hóa</b>: năng lượng để chen qua các nguyên tử lân cận trên đường đi. Chỉ riêng điều đó đã giải thích vì sao khuếch tán phụ thuộc rất dốc vào nhiệt độ (2.8).</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "Khuếch tán nút khuyết và khuếch tán xen kẽ",
  },
  {
    kicker: '2.6', title: "Khuếch tán ở trạng thái dừng", sub: "Định luật Fick thứ nhất",
    body: `
      <p class="lede">Các nguyên tử nhảy theo mọi hướng, nhưng ở phía nào có nhiều nguyên tử hơn thì có nhiều nguyên tử nhảy rời khỏi phía đó hơn là nhảy về phía đó. Dòng thuần chạy xuôi theo građien nồng độ.</p>
      <p><b>Thông lượng khuếch tán</b> <i>J</i> là khối lượng (hoặc số nguyên tử) đi qua một đơn vị diện tích trong một đơn vị thời gian. Khi mặt cắt nồng độ không thay đổi theo thời gian, tức <b>trạng thái dừng</b>, thì <b>định luật Fick thứ nhất</b> đúng:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> là <b>hệ số khuếch tán</b> (m<sup>2</sup>/s). Dấu trừ: các nguyên tử chảy về phía nồng độ thấp hơn.</p>
      <p><b>Ví dụ.</b> Carbon khuếch tán qua một tấm thép ở 700 °C, tại đó <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s. Ở các độ sâu ${F1.x[0] * 1e3} và ${F1.x[1] * 1e3} mm dưới bề mặt giàu carbon, nồng độ lần lượt là ${F1.C[0]} và ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>Việc tinh chế hydrogen hoạt động theo cách này: chỉ hydrogen khuếch tán nhanh qua một tấm palladium mỏng, nên khí ở phía bên kia là khí tinh khiết.</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "Khuếch tán ở trạng thái dừng qua một tấm",
  },
  {
    kicker: '2.7', title: "Khuếch tán ở trạng thái không dừng", sub: "định luật Fick thứ hai, và tôi cứng bề mặt",
    body: `
      <p class="lede">Phần lớn sự khuếch tán trong thực tế không dừng: mặt cắt nồng độ thay đổi theo thời gian. Khi đó <b>định luật Fick thứ hai</b> chi phối nó,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>Với một chất rắn dày bắt đầu ở <i>C</i><sub>0</sub>, bề mặt được giữ ở <i>C<sub>s</sub></i>, nghiệm dùng <b>hàm sai số</b>, erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>Thấm carbon</b> làm cứng bề mặt thép bằng cách ngâm nó trong một loại khí giàu carbon. <b>Ví dụ.</b> Một thép ${CB.C0}% khối lượng C ở ${CB.tC} °C, bề mặt được giữ ở ${CB.Cs}% khối lượng C. Mất bao lâu để đạt ${CB.Cx}% khối lượng C ở độ sâu ${CB.x * 1e3} mm? Với carbon trong sắt FCC ở ${CB.tC} °C, <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s (từ 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Hình chạy đồng hồ: mặt cắt đỏ ăn sâu vào, và vượt ${CB.Cx}% khối lượng ở độ sâu ${CB.x * 1e3} mm (xanh) lúc ${f(M.CARB_T / 3600, 1)} h. Độ sâu tăng như √(<i>Dt</i>): gấp đôi độ sâu mất thời gian gấp bốn lần.</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "Carbon khuếch tán vào thép",
  },
  {
    kicker: '2.8', title: "Nhiệt độ và hệ số khuếch tán", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">Mỗi bước nhảy cần một năng lượng hoạt hóa, nên hệ số khuếch tán tăng theo hàm mũ với nhiệt độ:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>Vẽ log <i>D</i> theo 1/<i>T</i> thì mỗi cặp cho một đường thẳng có độ dốc −<i>Q<sub>d</sub></i>/2.3<i>R</i>: đường dốc hơn ứng với năng lượng hoạt hóa lớn hơn.</p>
      <table class="data">
        <tr><th>chất khuếch tán</th><th>chất nền</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th><i>D</i> ở 900 °C</th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>Carbon, ở dạng xen kẽ, khuếch tán nhanh hơn sắt trong mạng của chính nó nhiều bậc độ lớn. Và carbon di chuyển trong sắt BCC nhanh hơn trong FCC: mạng BCC xếp kém chặt hơn. (Ở 900 °C sắt là FCC; các hàng BCC ở nhiệt độ đó là ngoại suy từ các đường của chúng.)</p>
      <p><b>Ví dụ.</b> Carbon trong sắt FCC ở ${CB.tC} °C:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "Đồ thị Arrhenius của sự khuếch tán",
  },
];

export const PLATES = {
  vacancy: { text: "Một mạng gồm các nguyên tử giống hệt nhau với một nút bị trống. Nút trống di chuyển mỗi khi một nguyên tử lân cận nhảy vào đó.", facts: () => [["tỉ lệ nút khuyết, Cu ở 1000 °C", sci(M.VAC_FR)]] },
  jumper: { text: "Nguyên tử đang nhảy: nó phá vỡ các liên kết, chen giữa hai nguyên tử lân cận, và đáp xuống nút khuyết.", facts: () => [['mechanism', "khuếch tán nút khuyết"]] },
  interstitial: { text: "Một nguyên tử nhỏ trong các khoảng trống của một mạng gồm các nguyên tử lớn hơn, nhảy từ khoảng trống này sang khoảng trống khác. Không cần nút khuyết.", facts: () => [['mechanism', "khuếch tán xen kẽ"], ['examples', "C, H, N trong kim loại"]] },
  vcurve: { text: "Tỉ lệ nút khuyết cân bằng, exp(−Q_v/kT), của đồng (Q_v = 0.9 eV), trên thang logarit.", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "Ví dụ đã giải: đồng ở 1000 °C.", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "Niken trong đồng: kích thước tương tự, cùng FCC, độ âm điện và hóa trị tương tự. Chúng trộn lẫn theo mọi tỉ lệ.", facts: () => [["chênh lệch bán kính", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "Carbon trong sắt BCC: các nguyên tử carbon ở trong các khoảng trống. Các khoảng trống nhỏ hơn một nguyên tử carbon, nên hòa tan rất ít.", facts: () => [["độ tan tối đa", "0.022% khối lượng C"]] },
  crystal: { text: "Một tinh thể nhìn từ đầu mút dọc theo đường lệch: mỗi chấm là một cột nguyên tử.", facts: () => [] },
  halfplane: { text: "Nửa mặt phẳng nguyên tử thừa. Nơi nó kết thúc là đường lệch; mạng xung quanh nó bị nén ở trên và bị kéo giãn ở dưới.", facts: () => [["Vectơ Burgers", "⊥ với đường lệch (lệch biên)"], ["b, đồng", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "Một ứng suất cắt tác dụng lên tinh thể. Nó đẩy lệch mạng dọc theo mặt trượt, từng hàng liên kết một.", facts: () => [] },
  micro: { text: "Một bề mặt kim loại đã ăn mòn dưới kính hiển vi. Các biên bị ăn mòn nhanh hơn, nên chúng hiện ra như những đường tối.", facts: () => [["ASTM G", "n = 2^(G−1) trên mỗi in² ở 100×"]] },
  onegrain: { text: "Một hạt: một đơn tinh thể, bị các hạt có định hướng khác bao quanh mọi phía.", facts: () => [] },
  plate: { text: "Một tấm thép với khí giàu carbon ở một phía và khí nghèo carbon ở phía kia, được giữ như vậy cho đến khi mặt cắt nồng độ ngừng thay đổi.", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "Các nguyên tử carbon trong tấm thép, nhiều hơn ở bên trái. Mỗi nguyên tử chuyển động ngẫu nhiên; dòng thuần chạy sang bên phải.", facts: () => [] },
  profile: { text: "Ở trạng thái dừng, nồng độ giảm theo một đường thẳng qua tấm thép. Hai chấm là các điểm đo được.", facts: () => [['dC/dx', `${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³ trên mỗi mm`]] },
  flux: { text: "Thông lượng: như nhau ở mọi độ sâu khi ở trạng thái dừng.", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "Carbon đi vào thép từ một bề mặt được giữ ở 1.20% khối lượng C. Mặt cắt nồng độ là một hàm sai số giãn ra theo √(Dt).", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["C ở 0.5 mm", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "Mục tiêu: 0.80% khối lượng C ở độ sâu 0.5 mm. Đường cong xanh là mặt cắt nồng độ vào lúc đạt được mục tiêu.", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["D ở 950 °C", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} khuếch tán trong ${d[1]}: ${d[4] ? 'interstitial' : "bằng nút khuyết"}.`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["D ở 900 °C", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
