// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Hàm lượng giác và hàm trong tọa độ cực", sub: "đi vòng quanh, rồi lại vòng tiếp",
    body: `
      <p class="lede">Một điểm đi vòng quanh một đường tròn. Độ cao của nó tăng, giảm, rồi lại tăng, lặp đi lặp lại mãi. Các hàm số mô tả độ cao và độ rộng ấy là <b>sin</b> và <b>cos</b>, và mọi thứ trong chương này đều nảy sinh từ chúng.</p>
      <p>Hình cho một điểm quay quanh <b>đường tròn đơn vị</b> (bán kính 1). Độ cao của nó, đưa sang bên phải, vẽ đồ thị của ${tex.inline(String.raw`y = \sin\theta`)} theo góc θ: lên đến 1 sau một phần tư vòng, về 0 sau nửa vòng, xuống −1, và trở về điểm đầu sau một vòng trọn, θ = 2π.</p>
      <p>Chương này xây dựng các hàm lượng giác từ đường tròn (3.1–3.4), định hình chúng thành các <b>hàm hình sin</b> mô hình hóa thủy triều, bánh xe và các mùa (3.5–3.7), thêm tang, các hàm ngược và các hàm nghịch đảo (3.8–3.11), và các đẳng thức liên kết chúng (3.12). Chương kết thúc với <b>tọa độ cực</b>, nơi một điểm được gọi tên bằng khoảng cách và góc của nó, và các đường cong do chúng vẽ ra (3.13–3.15).</p>
      <p>Đây là Unit 3 của AP Precalculus, chiếm khoảng 30–35% kì thi.</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Đường tròn đơn vị và đường sin",
  },
  {
    kicker: '3.1', title: "Các hiện tượng tuần hoàn", sub: "cùng một quy luật, lặp đi lặp lại",
    body: `
      <p class="lede">Một hàm số là <b>tuần hoàn</b> nếu các đầu ra của nó lặp lại ở những khoảng đều đặn: có một số dương <i>k</i> sao cho <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>) với mọi <i>x</i>. Số <i>k</i> nhỏ nhất như vậy là <b>chu kì</b>.</p>
      <p>Thủy triều, số giờ ban ngày, nhịp tim và một bánh xe đang quay đều là tuần hoàn. Một chu kì của đồ thị, một <b>vòng lặp</b>, xác định toàn bộ hàm số: mọi vòng lặp khác là một bản sao dịch đi một bội của chu kì.</p>
      <p>Hình vẽ đồ thị ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)}, có chu kì ${M.PER.P}. Đoạn đỏ là một vòng lặp; hai điểm đỏ, cách nhau ${M.PER.P}, luôn ở cùng một độ cao:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>Điều gì xảy ra trong một vòng lặp thì xảy ra trong mọi vòng lặp. <i>g</i> đạt giá trị lớn nhất ${g(M.G1MAX)} tại <i>x</i> = 2/3, nên cũng đạt tại 2/3 + 4<i>k</i> với mọi số nguyên <i>k</i>. Các khoảng nó đồng biến hoặc nghịch biến, và nơi nó lõm lên hoặc lõm xuống, cũng lặp lại theo cách ấy. Tốc độ thay đổi trung bình cũng vậy: trên bất kì khoảng nào dài đúng một chu kì nó bằng 0, vì hàm kết thúc ở chỗ nó bắt đầu.</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "Một vòng lặp, được lặp lại",
  },
  {
    kicker: '3.2', title: "Sin, cos và tang", sub: "một góc, đo bằng bán kính",
    body: `
      <p class="lede">Một góc ở <b>vị trí chuẩn</b> bắt đầu từ trục <i>x</i> dương và quay ngược chiều kim đồng hồ (thuận chiều kim đồng hồ với góc âm) đến <b>tia cuối</b> của nó. Độ lớn của nó theo <b>radian</b> là cung mà nó chắn, đo bằng bán kính.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>Trên đường tròn đơn vị, độ dài cung xanh lam chính là θ; trên đường tròn bán kính ${R2}, cung đỏ dài gấp ${R2} lần. Với <b>θ = ${X2}</b> radian, cung đỏ là ${g(M.arc(R2, X2))}, và ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°.</p>
      <p>Nơi tia cuối gặp một đường tròn bán kính <i>r</i>, tại điểm (<i>x</i>, <i>y</i>), ba tỉ số không phụ thuộc vào <i>r</i>, vì các tam giác đồng dạng:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>Tại θ = ${X2} trên bán kính ${R2}, điểm là (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}), nên sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)} và cos ${X2} = ${f(Math.cos(X2), 3)}. Trên đường tròn đơn vị, <i>r</i> = 1 và điểm chỉ là (cos θ, sin θ). Tang là hệ số góc của tia cuối.</p>
      <p>Các góc hơn kém nhau một số nguyên vòng, θ và θ + 2π<i>k</i>, có chung tia cuối, nên chúng có cùng sin, cos và tang.</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "Một góc là một cung, tính bằng bán kính",
  },
  {
    kicker: '3.3', title: "Giá trị của hàm sin và cos", sub: "các góc đặc biệt, và dấu của chúng",
    body: `
      <p class="lede">Với một vài góc, các giá trị chính xác đến từ hai tam giác: tam giác 45°–45°–90° (các cạnh 1, 1, √2) và tam giác 30°–60°–90° (các cạnh 1, √3, 2), vẽ với cạnh huyền 1 bên trong đường tròn đơn vị.</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>Mọi góc đặc biệt khác dùng lại các số này. <b>Góc tham chiếu</b> của nó là góc nhọn giữa tia cuối của nó và trục <i>x</i>; các giá trị có độ lớn của góc đó, và dấu của các tọa độ của điểm trong góc phần tư của nó.</p>
      <p><b>Ví dụ.</b> θ = ${p(M.VAL_EX)} kết thúc ở góc phần tư II, với góc tham chiếu ${p(M.refAngle(M.VAL_EX))}. Ở đó <i>x</i> &lt; 0 và <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>Dấu theo góc phần tư: ở I cả ba đều dương; ở II chỉ có sin; ở III chỉ có tang; ở IV chỉ có cos. Và vì điểm nằm trên đường tròn đơn vị, mọi góc đều có ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)}, nên cả hai giá trị nằm trong [−1, 1].</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "Các điểm đặc biệt của đường tròn đơn vị",
  },
  {
    kicker: '3.4', title: "Đồ thị hàm sin và cos", sub: "đường tròn, được trải ra",
    body: `
      <p class="lede">Khi θ tăng, điểm trên đường tròn đơn vị đi vòng quanh mãi. Tung độ <i>y</i> của nó, vẽ theo θ, là đường sin; hoành độ <i>x</i> của nó là đường cos.</p>
      <p>Cả hai hàm nhận mọi đầu vào thực và cho đầu ra trong [−1, 1]. Cả hai có chu kì 2π. Chúng khác nhau ở chỗ một vòng lặp bắt đầu:</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sin <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>Hãy đọc lát cắt của hình tại <i>x</i> bất kì: chấm đỏ là sin <i>x</i>, chấm xanh lam là cos <i>x</i>. Khi một hàm đạt cực đại hoặc cực tiểu thì hàm kia bằng 0.</p>
      <ul class="rules">
        <li><b>Sin là hàm lẻ</b>: sin(−<i>x</i>) = −sin <i>x</i>, đồ thị đối xứng qua gốc tọa độ.</li>
        <li><b>Cos là hàm chẵn</b>: cos(−<i>x</i>) = cos <i>x</i>, đồ thị đối xứng qua trục <i>y</i>.</li>
        <li>Sin đồng biến trên (−π/2, π/2), khi điểm leo lên bên phải đường tròn, và nghịch biến trên (π/2, 3π/2); cos nghịch biến trên (0, π) và đồng biến trên (π, 2π).</li>
      </ul>
      <p>Mỗi hàm đều tuần hoàn: các không điểm của sin ở <i>k</i>π, các cực đại ở π/2 + 2<i>k</i>π; các không điểm của cos ở π/2 + <i>k</i>π, các cực đại ở 2<i>k</i>π.</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sin x và cos x, cạnh nhau",
  },
  {
    kicker: '3.5', title: "Các hàm hình sin", sub: "biên độ, đường trung bình, chu kì",
    body: `
      <p class="lede">Một <b>hàm hình sin</b> là bất kì phép biến đổi nào của sin. Cos là một hàm như vậy: nó là sin dịch sang trái π/2, ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}.</p>
      <p>Mọi hàm hình sin dao động giữa một giá trị lớn nhất và một giá trị nhỏ nhất. Các đặc điểm của nó:</p>
      <ul class="rules">
        <li><b>Đường trung bình</b>: đường thẳng ngang nằm ở giữa, ${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}.</li>
        <li><b>Biên độ</b>: khoảng cách từ đường trung bình đến một cực đại, ${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}.</li>
        <li><b>Chu kì</b>: độ dài của một vòng lặp; <b>tần số</b> là 1/chu kì, số vòng lặp trên mỗi đơn vị đầu vào.</li>
      </ul>
      <p><b>Ví dụ.</b> Hàm hình sin trong hình có giá trị lớn nhất ${M.SIN5.max} và giá trị nhỏ nhất ${M.SIN5.min}, và lặp lại sau mỗi ${M.SIN5.P}. Vậy đường trung bình là <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}, biên độ (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}, tần số 1/${M.SIN5.P}, và</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>Hãy theo tiếp tuyến màu đỏ. Phía trên đường trung bình đồ thị lõm xuống; phía dưới, lõm lên. Nó đổi độ lõm, tại một <b>điểm uốn</b>, mỗi lần cắt đường trung bình, đó cũng là nơi nó dốc nhất.</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "Đường trung bình, biên độ và chu kì của một hàm hình sin",
  },
  {
    kicker: '3.6', title: "Các phép biến đổi của hàm hình sin", sub: "bốn số tạo hình cho mọi sóng",
    body: `
      <p class="lede">Mọi hàm hình sin đều có thể viết là ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)} (hoặc tương tự với cos). Mỗi số đảm nhận một việc:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> là biên độ, một phép giãn dọc; <i>a</i> &lt; 0 còn làm đồ thị đối xứng qua đường trung bình của nó.</li>
        <li><b><i>b</i></b> là một phép ép ngang: chu kì trở thành ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}.</li>
        <li><b><i>h</i></b> là độ lệch pha: một vòng lặp từng bắt đầu ở 0 thì nay bắt đầu ở <i>x</i> = <i>h</i>.</li>
        <li><b><i>d</i></b> là phép dịch dọc: đường trung bình là <i>y</i> = <i>d</i>.</li>
      </ul>
      <p>CED viết cùng điều đó là ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)}, với <i>c</i> = −<i>h</i>. Hình biến ${tex.inline(String.raw`\sin x`)} màu xám thành đường cong đỏ, từng số một:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>Biên độ ${M.EX6.a}, chu kì 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}, độ lệch pha ${p(M.EX6.c)} sang phải, đường trung bình <i>y</i> = ${M.EX6.d}. Vậy tập giá trị là [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}], một vòng lặp bắt đầu tại (${p(M.EX6.c)}, ${M.EX6.d}), và cực đại đầu tiên cách đó một phần tư chu kì, tại <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}: <i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}.</p>
      <p>Chú ý thứ tự bên trong: ${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} dịch π/4, không phải π/2. Hãy đặt <i>b</i> ra ngoài trước.</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sin x, được giãn, ép, trượt và nâng lên",
  },
  {
    kicker: '3.7', title: "Bối cảnh hình sin và mô hình hóa dữ liệu", sub: "một bánh xe, viết thành hàm số",
    body: `
      <p class="lede">Bất cứ thứ gì lặp lại một cách trơn tru đều có thể được mô hình hóa bằng một hàm hình sin. Hãy đọc giá trị lớn nhất, giá trị nhỏ nhất, chu kì và nơi một vòng lặp bắt đầu, thì bốn số sẽ tìm được.</p>
      <p><b>Ví dụ.</b> Một vòng đu quay bán kính ${W.R} m có tâm cách mặt đất ${W.C} m và quay một vòng sau mỗi ${W.P} phút. Một người lên xe ở điểm thấp nhất tại <i>t</i> = 0.</p>
      <ul class="rules">
        <li>Thấp nhất ${W.C - W.R} m, cao nhất ${W.C + W.R} m: đường trung bình ${W.C}, biên độ ${W.R}.</li>
        <li>Chu kì ${W.P} phút, nên <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}.</li>
        <li>Chuyến đi bắt đầu từ một cực tiểu, dạng của −cos, nên không cần dịch pha.</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>Sau ${W.EX} phút, <i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m. Người ngồi ở trên ${W.LEVEL} m khi ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)}, từ <i>t</i> = ${g(M.ABOVE7[0])} đến ${g(M.ABOVE7[1])} phút: ${g(M.ABOVE7[1] - M.ABOVE7[0])} phút trong mỗi vòng quay.</p>
      <p>Từ <b>dữ liệu</b>, đọc cùng các số đó từ một bảng: một nửa khoảng cách giữa giá trị cao nhất và thấp nhất là biên độ, trung bình của chúng là đường trung bình, thời gian giữa hai đỉnh là chu kì. Hồi quy hình sin của máy tính khớp chúng bằng phương pháp bình phương nhỏ nhất.</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "Độ cao của người ngồi, theo thời gian",
  },
  {
    kicker: '3.8', title: "Hàm tang", sub: "một hệ số góc tiến đến vô cực",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} là hệ số góc của tia cuối. Kéo dài tia cho đến khi nó gặp đường thẳng đứng <i>x</i> = 1: nó gặp tại độ cao tan θ.</p>
      <p>Khi θ tiến tới π/2, tia dựng đứng lên, giao điểm leo lên không giới hạn, và đồ thị có một <b>tiệm cận đứng</b>. Ở đâu cos θ = 0, tại θ = π/2 + <i>k</i>π, tang không xác định.</p>
      <ul class="rules">
        <li>Chu kì π, không phải 2π: θ và θ + π nằm trên một đường thẳng qua gốc tọa độ, nên chúng có cùng hệ số góc.</li>
        <li>Các không điểm tại <i>k</i>π, nơi sin θ = 0; tập giá trị là mọi số thực.</li>
        <li>Đồng biến trên mỗi khoảng giữa các tiệm cận; là hàm lẻ, giống sin.</li>
      </ul>
      <p><b>Ví dụ.</b> ${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}.</p>
      <p>Tang biến đổi giống sin: ${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} có chu kì ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}. Vậy ${tex.inline(String.raw`y = 2\tan(3x)`)} có chu kì π/3 và các tiệm cận tại <i>x</i> = π/6 + <i>k</i>π/3.</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "Tia gặp x = 1 tại tan θ",
  },
  {
    kicker: '3.9', title: "Các hàm lượng giác ngược", sub: "từ một giá trị trở lại một góc",
    body: `
      <p class="lede">Sin nhận mọi giá trị trong [−1, 1] vô số lần, nên nó không có hàm ngược như hiện tại. Giữ lại một đoạn nhận mỗi giá trị đúng một lần, thì đoạn đó có thể đảo ngược.</p>
      ${rows(['', "tập xác định bị thu hẹp", 'inverse', "tập xác định của nó", "tập giá trị của nó"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "mọi số thực", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)} (còn viết là ${tex.inline(String.raw`\sin^{-1}x`)}) là góc trong [−π/2, π/2] có sin bằng <i>x</i>. Đồ thị của nó là đoạn được giữ của sin, đối xứng qua <i>y</i> = <i>x</i>: trong hình mỗi điểm đen (θ, sin θ) có một điểm sinh đôi màu đỏ (sin θ, θ).</p>
      <p><b>Ví dụ.</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>Một hàm ngược chỉ hoàn tác trong tập giá trị của chính nó: ${tex.inline(String.raw`\sin(\arcsin x) = x`)} với mọi <i>x</i> trong [−1, 1], nhưng ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)}, không phải 5π/6.</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "arcsin là một đoạn của sin được lấy đối xứng",
  },
  {
    kicker: '3.10', title: "Phương trình và bất phương trình lượng giác", sub: "mọi góc thỏa mãn",
    body: `
      <p class="lede">Một phương trình như sin <i>x</i> = <i>k</i> hỏi đường cong cắt mức <i>y</i> = <i>k</i> ở đâu. Trên một chu kì thường có hai đáp án; trên toàn bộ số thực, có vô số.</p>
      <p><b>Ví dụ.</b> Giải ${tex.inline(String.raw`2\sin x - 1 = 0`)} trên [0, 2π). Khi đó sin <i>x</i> = ${M.EQ.EX}. Hàm ngược cho một đáp án, arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))}; tính đối xứng của đường tròn cho đáp án còn lại, π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>Trên toàn bộ số thực, cộng thêm các vòng trọn: ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} hoặc ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)} với mọi số nguyên <i>k</i>.</p>
      <p>Một <b>bất phương trình</b> hỏi đường cong nằm trên hay dưới mức đó ở đâu. Giữa hai giao điểm, sin nằm trên ${M.EQ.EX}, nên trên [0, 2π)</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>Trong hình, mức đó di chuyển; các chấm đỏ là nghiệm của sin <i>x</i> = <i>k</i>, các thanh xanh lam là nghiệm của sin <i>x</i> ≥ <i>k</i>.</p>
      <p>Các phương trình bậc hai theo sin được phân tích thành nhân tử như mọi phương trình bậc hai: ${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)}, nên sin <i>x</i> = 1 (<i>x</i> = π/2) hoặc sin <i>x</i> = −1/2 (<i>x</i> = 7π/6, 11π/6): ba nghiệm trong [0, 2π).</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k, và sin x ≥ k",
  },
  {
    kicker: '3.11', title: "Các hàm sec, cosec và cot", sub: "một chia cho mỗi hàm",
    body: `
      <p class="lede">Các hàm nghịch đảo của ba hàm hoàn chỉnh bộ này:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>Một hàm nghịch đảo không xác định ở nơi hàm gốc bằng 0, và lớn ở nơi hàm gốc nhỏ. Vì vậy sec có các tiệm cận đứng ở mọi nơi cos θ = 0, và nơi cos θ = ±1 hai đồ thị chạm nhau. Vì |cos θ| ≤ 1 nên |sec θ| ≥ 1: sec không bao giờ nhận giá trị nằm hẳn giữa −1 và 1.</p>
      ${rows(['', "không xác định tại", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "mọi số thực", 'π']])}
      <p><b>Ví dụ.</b> ${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}, ${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}, ${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}. Và ${tex.inline(String.raw`\sec\theta = 2`)} có cùng nghiệm với cos θ = 1/2: θ = π/3 + 2π<i>k</i> hoặc 5π/3 + 2π<i>k</i>.</p>
      <p>Cosec là sec dịch π/2, như sin là cos dịch đi. Cot nghịch biến trên mỗi khoảng giữa các tiệm cận, ngược với tang.</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "Các biểu diễn tương đương của hàm lượng giác", sub: "đẳng thức: cùng một hàm số, được viết lại",
    body: `
      <p class="lede">Một <b>đẳng thức</b> là phương trình đúng với mọi đầu vào mà hai vế đều xác định. Đẳng thức đầu tiên đến thẳng từ đường tròn đơn vị: điểm (cos θ, sin θ) cách gốc tọa độ một khoảng 1.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(Chia đẳng thức đầu cho cos² θ, hoặc cho sin² θ, để được hai đẳng thức còn lại.) Trong hình, sin² <i>x</i> màu đỏ và cos² <i>x</i> màu xanh lam đổi chỗ cho nhau, nhưng thanh chồng luôn đạt tới 1.</p>
      <p>Các <b>đẳng thức cộng</b> và các đẳng thức <b>góc nhân đôi</b> suy ra từ chúng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>Ví dụ.</b> sin θ = 3/5 với θ ở góc phần tư II. Khi đó cos² θ = 1 − 9/25 = 16/25, và cos âm ở đó, nên cos θ = ${g(M.ID.c)} = −4/5. Khi đó sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}, và cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}.</p>
      <p>Và sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}. Các đẳng thức cũng viết lại phương trình thành dạng giải được: ${tex.inline(String.raw`\cos 2x = \sin x`)} trở thành ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)}, một phương trình bậc hai theo sin <i>x</i>.</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "Lượng giác và tọa độ cực", sub: "một khoảng cách và một góc",
    body: `
      <p class="lede">Một điểm có thể được gọi tên bằng khoảng cách từ gốc (<b>cực</b>) và góc của tia chứa nó: <b>tọa độ cực</b> (<i>r</i>, θ). Lượng giác của 3.2 chuyển đổi giữa hai hệ.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>Từ tọa độ cực sang tọa độ vuông góc.</b> (3, ${p(M.POL.EX)}) là (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)}).</p>
      <p><b>Từ tọa độ vuông góc sang tọa độ cực.</b> (${M.RECT13[0]}, ${M.RECT13[1]}): <i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}; tan θ = −1, và điểm ở góc phần tư II, nên θ = ${p(M.toPolar(...M.RECT13)[1])}, không phải −π/4. Luôn kiểm tra góc phần tư.</p>
      <p>Một điểm có nhiều tên: (<i>r</i>, θ + 2π<i>k</i>) là cùng một điểm, và (−<i>r</i>, θ + π) cũng vậy. Một <b><i>r</i> âm</b> nghĩa là lùi về phía sau, lên tia đối của θ: trong hình, điểm xanh lam (${M.POL.NEG}, θ) luôn nằm đối diện cực so với điểm đỏ.</p>
      <p><b>Số phức.</b> <i>a</i> + <i>bi</i> là điểm (<i>a</i>, <i>b</i>) trong mặt phẳng phức, nên nó cũng có dạng cực, ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}. Ví dụ ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}: <i>r</i> = √(1 + 3) = 2 và θ = arctan √3 = π/3.</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "Các điểm (3, θ) và (−2, θ)",
  },
  {
    kicker: '3.14', title: "Đồ thị hàm trong tọa độ cực", sub: "r như một hàm của θ",
    body: `
      <p class="lede">Một hàm trong tọa độ cực <i>r</i> = <i>f</i>(θ) cho một khoảng cách ứng với mỗi góc. Vẽ đồ thị của nó bằng cách quét θ và đi ra <i>r</i> dọc theo mỗi tia, hoặc đọc nó từ đồ thị thông thường của <i>r</i> theo θ bên cạnh.</p>
      <p><b>Ví dụ.</b> ${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>Từ θ = 0 đến π/2, <i>r</i> tăng từ 0 lên 3 (tại θ = π/4) rồi co lại: một cánh hoa, ở góc phần tư I. Từ π/2 đến π, <i>r</i> âm, nên mỗi điểm rơi lên tia đối: cánh hoa thứ hai ở góc phần tư IV, không phải II. Tổng cộng bốn cánh hoa, từ 0 đến 2π.</p>
      <p>Các họ đường cong cần biết:</p>
      <ul class="rules">
        <li><b>Đường tròn</b>: <i>r</i> = <i>a</i> (tâm tại cực), <i>r</i> = <i>a</i> cos θ hoặc <i>a</i> sin θ (đi qua cực).</li>
        <li><b>Đường hoa hồng</b>: <i>r</i> = <i>a</i> sin <i>n</i>θ hoặc <i>a</i> cos <i>n</i>θ, cánh hoa dài |<i>a</i>|: <i>n</i> cánh khi <i>n</i> lẻ, 2<i>n</i> cánh khi <i>n</i> chẵn.</li>
        <li><b>Đường limaçon</b>: <i>r</i> = <i>a</i> + <i>b</i> cos θ: có một chỗ lõm hoặc là hình oval khi |<i>a</i>| &gt; |<i>b</i>|, là đường tim khi |<i>a</i>| = |<i>b</i>|, có một vòng trong khi |<i>a</i>| &lt; |<i>b</i>| (3.15).</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "Đường hoa hồng r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "Tốc độ thay đổi của hàm trong tọa độ cực", sub: "về phía cực, hoặc ra xa",
    body: `
      <p class="lede">Với <i>r</i> = <i>f</i>(θ), dấu của <i>r</i> và chiều thay đổi của nó cho biết điểm đang di chuyển về phía cực hay ra xa cực.</p>
      <ul class="rules">
        <li><i>r</i> dương và tăng, hoặc âm và giảm: khoảng cách |<i>r</i>| tới cực đang <b>tăng</b>.</li>
        <li><i>r</i> dương và giảm, hoặc âm và tăng: khoảng cách đang <b>giảm</b>.</li>
      </ul>
      <p>Mũi tên đỏ trong hình cho thấy điều đó: chỉ ra ngoài khi khoảng cách tăng, chỉ vào trong khi nó co lại. Nơi <i>r</i> có một cực đại tương đối (dương) hoặc cực tiểu tương đối (âm), điểm ở khoảng cách lớn nhất tương đối.</p>
      <p><b>Tốc độ thay đổi trung bình</b> của <i>r</i> trên [<i>a</i>, <i>b</i>] là hệ số góc của cát tuyến trên đồ thị <i>r</i>–θ, tính theo đơn vị <i>r</i> trên mỗi radian. Trên ${tex.inline(String.raw`r = 1 + 2\cos\theta`)}:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>Đó là khoảng ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)} trên mỗi radian. Trên [0, π/2], <i>r</i> dương và giảm: điểm di chuyển về phía cực. Trên [2π/3, π], <i>r</i> giảm từ 0 xuống −1, tốc độ trung bình −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}: âm và giảm, nên điểm di chuyển <i>ra xa</i> cực, vẽ nên vòng trong.</p>
      <p>Một tốc độ trung bình cũng ước lượng được các giá trị: gần θ = 0, <i>r</i> thay đổi khoảng −4/π trên mỗi radian trên khoảng đó, nên <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2. (Giá trị thật là 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)}; tốc độ không phải là hằng số.)</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ: về phía cực, hoặc ra xa",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "Đường tròn đơn vị: mọi điểm trên nó cách gốc tọa độ 1, nên x² + y² = 1. Chu vi của nó là 2π, nên một góc tính bằng radian là cung mà nó chắn.", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "Điểm ở góc θ trên đường tròn đơn vị là (cos θ, sin θ). Cạnh đỏ là độ cao của nó, sin θ.", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "Hàm sin: góc vào, độ cao ra. Một vòng trọn của điểm, 2π, là một vòng lặp của đồ thị.", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "Đường màu xám đưa độ cao của điểm sang: chấm đỏ trên đồ thị ở (θ, sin θ).", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx): không phải sóng sin đơn giản, nhưng tuần hoàn. Cứ 4 đơn vị nó lặp lại chính xác.", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "Một vòng lặp: đồ thị trên bất kì khoảng nào dài 4. Hai điểm đỏ cách nhau 4, nên chúng luôn ở cùng một độ cao.", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "Chu kì là số k nhỏ nhất sao cho g(x + k) = g(x) với mọi x. Ở đây k = 4: dịch đồ thị 4 đơn vị thì nó trùng với chính nó.", facts: () => [['period', `${M.PER.P}`], ["tốc độ trung bình trên một chu kì", '0']] },
  // 3.2
  radCircles: { text: "Các đường tròn bán kính 1 và 2.5 quanh cùng một tâm. Một góc chắn các cung có độ dài khác nhau trên chúng, tỉ lệ với bán kính.", facts: () => [['radii', `1 và ${R2}`]] },
  radRay: { text: "Tia cuối của góc. Nơi nó gặp đường tròn bán kính r, điểm (x, y) cho sin θ = y/r, cos θ = x/r và tan θ = y/x.", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "Các cung mà góc chắn. Trên đường tròn đơn vị (xanh lam), độ dài cung là θ; trên bán kính 2.5 (đỏ), nó là 2.5θ. Radian đo một góc bằng bán kính: θ = s/r.", facts: s => [['θ', ang(s.rad)], ["theo độ", `${f(M.deg(s.rad), 1)}°`], ["cung đỏ", f(M.arc(R2, s.rad))]] },
  radTri: { text: "Tam giác vuông dưới điểm: các cạnh góc vuông |x| và |y|, cạnh huyền r. Đồng dạng với mọi bán kính, nên các tỉ số chỉ phụ thuộc vào θ.", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "Đường tròn đơn vị. Một điểm trên nó ở góc θ là (cos θ, sin θ), đó là lí do cả hai giá trị nằm trong [−1, 1].", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "Mười sáu góc đặc biệt: các bội của π/6 và π/4. Tọa độ của chúng được xây từ 1/2, √2/2 và √3/2, với dấu do góc phần tư quyết định.", facts: () => [['count', `${M.SPECIAL.length}`], ["ở góc phần tư I", "π/6, π/4, π/3"]] },
  valPt: { text: "Điểm ở góc θ. Góc tham chiếu của nó, góc nhọn mà tia của nó tạo với trục x, quyết định độ lớn của các tọa độ.", facts: s => [['θ', ang(s.val)], ["góc tham chiếu", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ là x của điểm (xanh lam), sin θ là y của nó (đỏ). Mỗi giá trị âm khi cạnh chỉ sang trái hoặc xuống dưới.", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x: không điểm tại kπ, cực đại 1 tại π/2 + 2kπ, cực tiểu −1 tại 3π/2 + 2kπ. Hàm lẻ: đối xứng qua gốc tọa độ.", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x: đường sin dịch sang trái π/2. Cực đại 1 tại 2kπ, không điểm tại π/2 + kπ. Hàm chẵn: đối xứng qua trục y.", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "Một lát cắt thẳng đứng tại một đầu vào: chấm đỏ là sin x, chấm xanh lam là cos x. Bình phương của chúng luôn cộng lại bằng 1.", facts: s => [['x', f(s.graph)], ["sin x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4, một hàm hình sin có giá trị lớn nhất 7, giá trị nhỏ nhất 1 và chu kì 6.", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "Đường trung bình y = 4, nằm giữa 7 và 1. Đồ thị cắt nó sau mỗi nửa chu kì, tại các điểm uốn, nơi nó dốc nhất.", facts: () => [['midline', `y = ${M.SIN5.D}`], ["các điểm uốn", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "Biên độ là khoảng cách từ đường trung bình đến một cực đại, 3; chu kì là độ dài của một vòng lặp, 6.", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "Tiếp tuyến chạy dọc theo đường cong. Phía trên đường trung bình nó nằm trên đường cong (lõm xuống); phía dưới, nằm dưới (lõm lên).", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x, hàm gốc: biên độ 1, chu kì 2π, đường trung bình y = 0, một vòng lặp bắt đầu tại 0.", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "Hàm hình sin đã biến đổi. a đặt biên độ, b đặt chu kì 2π/b, h đặt nơi một vòng lặp bắt đầu, d đặt đường trung bình.", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "Đường trung bình y = d, và điểm (h, d) nơi một vòng lặp bắt đầu: trên đường trung bình, đang đi lên (với a > 0).", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "Một bánh xe bán kính 20 m, tâm cách mặt đất 22 m, quay một vòng sau mỗi 8 phút. Độ cao của người ngồi là một hàm hình sin theo thời gian.", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "Người ngồi, lên xe ở điểm thấp nhất. Thanh đỏ là độ cao h(t), được đưa sang đồ thị.", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8): đường trung bình 22, biên độ 20, chu kì 8. Dấu trừ trước cos vì chuyến đi bắt đầu từ một cực tiểu.", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "Các điểm xác định mô hình: một cực tiểu và một cực đại cho đường trung bình và biên độ, hai cực tiểu cho chu kì.", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "Đường tròn đơn vị và đường thẳng đứng x = 1, tiếp xúc với nó tại (1, 0): đường thẳng đã đặt tên cho hàm tang.", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "Tia cuối, kéo dài để gặp x = 1. Hệ số góc của nó, và độ cao nơi nó gặp đường thẳng, là tan θ = sin θ / cos θ.", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x: chu kì π, không điểm tại kπ, đồng biến trên mỗi nhánh, nhận mọi giá trị thực đúng một lần trên mỗi nhánh.", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "Các tiệm cận đứng tại cos x = 0: x = ±π/2, ±3π/2, …. Ở đó tia thẳng đứng và không bao giờ gặp x = 1.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "Sin thu hẹp về [−π/2, π/2] (đen) nhận mỗi giá trị trong [−1, 1] đúng một lần, nên nó có hàm ngược. Phần còn lại (xám) bị bỏ ra.", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x: góc trong [−π/2, π/2] có sin bằng x. Đoạn được giữ của sin, lấy đối xứng qua y = x.", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "Đường thẳng y = x. Đổi chỗ tọa độ của mỗi điểm là lấy đối xứng qua đường này: đó là điều mà việc lấy hàm ngược làm với đồ thị.", facts: () => [['line', "y = x"]] },
  iPair: { text: "Một điểm (θ, sin θ) của sin và điểm sinh đôi (sin θ, θ) của nó trên arcsin, đối xứng nhau qua y = x.", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "Một chu kì của sin, [0, 2π]. Một mức giữa −1 và 1 cắt nó hai lần trong chu kì đó.", facts: () => [['period', '2π']] },
  eLevel: { text: "Mức y = k, và các nghiệm của sin x = k: arcsin k và π − arcsin k, đưa về [0, 2π).", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "Nghiệm của sin x ≥ k: các đầu vào mà đường cong nằm trên hoặc chạm mức, hiển thị bằng các khoảng xanh lam trên trục x.", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x, giữa −1 và 1. Các không điểm của nó trở thành tiệm cận của sec; các đỉnh và đáy của nó là nơi hai đồ thị chạm nhau.", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x. Nơi cos x nhỏ, sec x lớn; nó không bao giờ nằm hẳn giữa −1 và 1.", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "Các tiệm cận đứng tại x = π/2 + kπ, nơi cos x = 0 và 1/cos x không xác định.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "Tại một đầu vào, cos x (xanh lam) và nghịch đảo của nó sec x (đỏ). Tích của chúng luôn bằng 1.", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x: luôn giữa 0 và 1, chu kì π. Các đỉnh của nó ở π/2 + kπ.", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x: sin² x dịch π/2. Khi một hàm bằng 1 thì hàm kia bằng 0.", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1: tổng sin² x + cos² x, tại mọi x. Đó là đường tròn đơn vị, x² + y² = 1, dưới dạng ngụy trang.", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x (xanh lam) với sin² x (đỏ) chồng lên: thanh luôn đạt đúng 1.", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "Điểm (3, θ): 3 đơn vị dọc theo tia ở góc θ. Trong tọa độ vuông góc, (3 cos θ, 3 sin θ).", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "Điểm (−2, θ): r âm lùi về phía sau, lên tia đối của θ. Đó là cùng một điểm với (2, θ + π).", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "Góc θ, đo ngược chiều kim đồng hồ từ trục cực (trục x dương). Cộng thêm 2π là gọi tên cùng một tia.", facts: s => [['θ', ang(s.coord)], ["theo độ", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ: một đường hoa hồng bốn cánh dài 3, vẽ một lần khi θ đi từ 0 đến 2π.", facts: () => [['petals', '4'], ["r lớn nhất", `${M.ROSE.A} tại θ = π/4`]] },
  roseTrace: { text: "Điểm ở góc θ, cùng đoạn mà nó vừa vẽ. Khi r âm, nó nằm trên tia đối của θ (xám).", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "r theo θ trên các trục thường: một sóng sin chu kì π. Mỗi vòm phía trên trục là một cánh hoa trên tia của nó; mỗi chỗ trũng phía dưới là một cánh hoa ở phía đối diện.", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ, một đường limaçon. r = 3 tại θ = 0; r = 0 tại θ = 2π/3 và 4π/3; giữa hai giá trị đó r âm và vẽ nên vòng trong.", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "Điểm và khoảng cách |r| của nó tới cực. Mũi tên đỏ chỉ ra ngoài khi |r| tăng, chỉ vào trong khi |r| giảm.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "r = 1 + 2 cos θ theo θ. Nơi nó nằm trên trục và đang tăng, hoặc nằm dưới và đang giảm, điểm di chuyển ra xa cực.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "Cát tuyến từ θ = 0 đến π/2: r đi từ 3 xuống 1, nên tốc độ thay đổi trung bình là −2/(π/2) = −4/π trên mỗi radian.", facts: () => [["tốc độ thay đổi trung bình", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
