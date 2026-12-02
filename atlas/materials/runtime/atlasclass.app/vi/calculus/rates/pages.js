// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Đạo hàm trong ngữ cảnh", sub: "những tốc độ biến thiên có ý nghĩa",
    body: `
      <p class="lede">Đạo hàm là một tốc độ biến thiên: một đại lượng thay đổi nhanh đến mức nào khi đại lượng khác thay đổi. Trong tình huống thực tế, nó có đơn vị và dấu, và nó trả lời được các câu hỏi.</p>
      <p>Nước đổ vào hình nón này đều đặn ${f(M.CONE.q, 1)} m³ mỗi phút, vậy mà mực nước dâng càng lúc càng chậm. Ở độ sâu ${M.CONE.at} m, nó dâng ${f(M.CONE_DH, 3)} m mỗi phút; đạo hàm cho biết chính xác nó nhanh đến đâu, và vì sao nó chậm lại.</p>
      <p>Chương này đọc đạo hàm như vận tốc của một chất điểm chuyển động và như tốc độ nguội đi, lớn lên và đầy lên. Chương nối các tốc độ cùng biến thiên (<b>tốc độ liên hệ</b>), dùng tiếp tuyến để ước lượng giá trị (<b>tuyến tính hóa</b>), và dùng đạo hàm để tìm giới hạn dạng 0/0 và ∞/∞ (<b>quy tắc L’Hôpital</b>).</p>
    `,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "Đổ đầy một bồn hình nón",
  },
  {
    kicker: '4.1', title: "Đạo hàm trong ngữ cảnh", sub: "đơn vị và dấu",
    body: `
      <p class="lede">Nếu <i>y</i> = <i>f</i>(<i>x</i>) thì <i>f</i> ′(<i>x</i>) là tốc độ biến thiên của <i>y</i> theo <i>x</i>. Đơn vị của nó là đơn vị của <i>y</i> trên mỗi đơn vị của <i>x</i>; dấu của nó cho biết <i>y</i> đang tăng hay giảm.</p>
      <p>Cà phê rót ra ở ${M.COFFEE.T0} °C nguội dần trong phòng ${M.COFFEE.room} °C: ${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)}, <i>t</i> tính bằng phút. Hệ số góc của tiếp tuyến màu đỏ là</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>Ý nghĩa:</b> tại <i>t</i> = ${T10} phút, nhiệt độ của cà phê đang <i>giảm</i> với tốc độ ${f(-M.DT_AT)} °C mỗi phút. Một câu trả lời đầy đủ nêu rõ đại lượng, thời điểm, chiều biến thiên và đơn vị.</p>
      <p>Nó không có nghĩa là cà phê mất ${f(-M.DT_AT)} °C trong ${T10} phút đầu: tốc độ trung bình đó là (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/phút. Và vì ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)}, bản thân quá trình nguội đi đang chậm lại.</p>
    `,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "Một cốc cà phê nguội dần",
  },
  {
    kicker: '4.2', title: "Vị trí, vận tốc, gia tốc", sub: "chuyển động dọc theo một đường thẳng",
    body: `
      <p class="lede">Với một chất điểm chuyển động trên một đường thẳng có vị trí <i>x</i>(<i>t</i>), vận tốc là <i>v</i> = <i>x</i>′ và gia tốc là <i>a</i> = <i>v</i>′ = <i>x</i>″.</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>nên <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3) và <i>a</i> = 6<i>t</i> − 12. Chất điểm <b>đứng yên</b> khi <i>v</i> = 0: tại <i>t</i> = 1 và <i>t</i> = 3. Nó <b>đổi chiều</b> chỉ tại nơi <i>v</i> đổi dấu, điều này xảy ra ở cả hai thời điểm. Nó chuyển động sang phải (<i>v</i> &gt; 0) trên 0 &lt; <i>t</i> &lt; 1 và <i>t</i> &gt; 3, và sang trái trên 1 &lt; <i>t</i> &lt; 3. Vệt đường đi bên cạnh đường thẳng cho thấy mỗi chặng trên một làn riêng.</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>Từ 0 đến 4 s, độ dời của nó là ${f(M.px(4), 0)} m, nhưng quãng đường nó đi là ${f(M.pdist(4), 0)} m: đi ra, quay lại, rồi lại đi ra.</p>
    `,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "Một chất điểm và các đồ thị của nó",
  },
  {
    kicker: '4.3', title: "Nhanh dần hay chậm dần", sub: "so sánh dấu của v và a",
    body: `
      <p class="lede">Tốc độ là |<i>v</i>|. Chất điểm <b>chuyển động nhanh dần</b> khi <i>v</i> và <i>a</i> cùng dấu, và <b>chuyển động chậm dần</b> khi hai dấu trái nhau.</p>
      <p>Chỉ riêng gia tốc âm không có nghĩa là chậm dần: trên 1 &lt; <i>t</i> &lt; 2 cả hai đều âm, nên chất điểm chuyển động sang trái càng lúc càng nhanh. Các dải được tô bóng đánh dấu nơi nó nhanh dần.</p>
      <table class="data">
        <tr><th>khoảng</th><th><i>v</i></th><th><i>a</i></th><th>tốc độ</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>chậm dần</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>nhanh dần</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>chậm dần</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>nhanh dần</td></tr>
      </table>
      <p>Tại <i>t</i> = 2, <i>a</i> = 0 và tốc độ sang trái đạt cực đại ${f(-M.pv(2), 0)} m/s. Trên đồ thị vận tốc, quy tắc này nhìn là thấy ngay: chất điểm nhanh dần ở bất cứ đâu đồ thị đi ra xa trục <i>t</i>.</p>
    `,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "Cùng dấu hay trái dấu",
  },
  {
    kicker: '4.4', title: "Tốc độ biến thiên trong các ngữ cảnh khác", sub: "theo bất kì đại lượng nào",
    body: `
      <p class="lede">Tốc độ biến thiên không nhất thiết phải theo thời gian. Đạo hàm của một đại lượng bất kì theo một đại lượng khác có đơn vị là đơn vị của đại lượng thứ nhất trên mỗi đơn vị của đại lượng thứ hai.</p>
      <p>Thể tích của một quả bóng phụ thuộc vào bán kính của nó: ${tex.inline(String.raw`V = \tfrac43\pi r^3`)}, tính bằng cm³ với <i>r</i> tính bằng cm.</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>Ý nghĩa:</b> khi bán kính là ${M.BAL.at} cm, thể tích đang tăng khoảng ${f(M.DV_AT, 1)} cm³ trên mỗi centimet bán kính.</p>
      <p>4π<i>r</i>² là diện tích bề mặt của quả bóng, và lớp vỏ màu đỏ cho thấy lí do: một lớp mỏng dày Δ<i>r</i> chứa khoảng (diện tích)·Δ<i>r</i>. Với Δ<i>r</i> = ${M.BAL.dr}, đó là ${f(M.bdvol(3) * M.BAL.dr)} cm³; phần tăng thực tế là ${f(M.SHELL)} cm³.</p>
      <p>Kinh tế học đọc theo cách tương tự: nếu <i>C</i>(<i>x</i>) là chi phí tính bằng đô la để làm <i>x</i> sản phẩm, thì <i>C</i>′(<i>x</i>) tính bằng đô la trên mỗi sản phẩm xấp xỉ chi phí để làm thêm một sản phẩm.</p>
    `,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "Thể tích và bán kính của một quả bóng bay",
  },
  {
    kicker: '4.5', title: "Tốc độ biến thiên từ bảng số liệu", sub: "ước lượng đạo hàm từ dữ liệu",
    body: `      <p class="lede">Khi một đại lượng chỉ được biết tại vài thời điểm, hãy ước lượng đạo hàm của nó bằng thương sai phân trên khoảng gần nhất chứa điểm đó.</p>
      <table class="data">
        <tr><th><i>t</i> (giờ)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>) (gallon)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p>Để ước lượng <i>W</i> ′(${TAB.at}), dùng <i>t</i> = 5 và <i>t</i> = 9, hai điểm kẹp giá trị này:</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>tức là ${f(M.TAB_EST)} gal/h.</p>
      <p><b>Ý nghĩa:</b> tại <i>t</i> = ${TAB.at} giờ, lượng nước đang tăng với tốc độ khoảng ${f(M.TAB_EST)} gallon mỗi giờ. Hệ số góc của cát tuyến là tốc độ <b>trung bình</b> trên [5, 9], là giá trị thay thế tốt nhất cho tốc độ tức thời.</p>
      <p>Trong cả 12 giờ, tốc độ trung bình là (248 − 120)/12 = ${f(M.TAB_AVG)} gal/h. Các hệ số góc giảm dần theo từng khoảng (20, 15, 7.75, 4), nên bể đầy chậm dần.</p>`,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "Các cát tuyến qua dữ liệu",
  },
  {
    kicker: '4.6', title: "Tốc độ biến thiên liên hệ", sub: "các đại lượng cùng biến đổi",
    body: `      <p class="lede">Khi hai đại lượng liên hệ với nhau bằng một phương trình và cùng thay đổi theo thời gian, lấy đạo hàm phương trình theo <i>t</i> sẽ liên kết các tốc độ của chúng.</p>
      <p>Một hòn đá rơi xuống ao và bán kính của gợn sóng tăng với tốc độ ${M.POND.drdt} m/s. Diện tích bên trong là <i>A</i> = π<i>r</i>². Cả <i>A</i> và <i>r</i> đều là hàm của <i>t</i>, nên quy tắc dây chuyền cho</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p>Khi <i>r</i> = ${M.POND.at} m, ${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}.</p>
      <p>Bán kính tăng đều, nhưng diện tích tăng ngày càng nhanh: mỗi khoảnh khắc nó thêm một dải dài bằng chu vi, 2π<i>r</i> (vòng đỏ sẫm).</p>
      <p>Chỉ thay <i>r</i> = ${M.POND.at} <b>sau khi</b> lấy đạo hàm. Nếu thay trước thì <i>A</i> = 16π là hằng số, có đạo hàm bằng 0.</p>`,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "Gợn sóng lan rộng",
  },
  {
    kicker: '4.7', title: "Chiếc thang trượt", sub: "giải một bài toán tốc độ biến thiên liên hệ",
    body: `      <p class="lede">Phương pháp: vẽ hình, đặt tên cho các đại lượng thay đổi, viết phương trình liên hệ chúng, lấy đạo hàm theo <i>t</i>, rồi mới thay giá trị tại thời điểm đó.</p>
      <p>Một chiếc thang dài ${M.LAD.L} m dựa vào tường. Chân thang bị kéo ra với tốc độ ${M.LAD.dxdt} m/s. Đầu trên trượt xuống nhanh thế nào khi chân thang cách tường ${M.LAD.at} m?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>nên d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>). Tại <i>x</i> = ${M.LAD.at}, <i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>Đầu trên trượt xuống với tốc độ ${f(-M.LAD_DY, 1)} m/s; dấu trừ nghĩa là “xuống”. Chân thang chuyển động đều, nhưng đầu trên nhanh dần khi rơi, vì <i>x</i>/<i>y</i> tăng: tại <i>x</i> = ${M.LAD.x1} tốc độ đã là ${f(-M.ladDY(M.LAD.x1))} m/s.</p>`,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "Chiếc thang trượt xuống dọc theo bức tường",
  },
  {
    kicker: '4.8', title: "Hình nón đang được đổ đầy", sub: "khử biến thừa",
    body: `      <p class="lede">Khi phương trình có thừa một biến, hãy tìm một hệ thức khác (thường là tam giác đồng dạng) và dùng nó để loại biến mà bạn không biết tốc độ.</p>
      <p>Một cái phễu hình nón ngược bán kính ${M.CONE.R} m, sâu ${M.CONE.H} m được rót đầy với tốc độ ${M.CONE.q} m³/min. Mực nước dâng nhanh thế nào khi nước sâu ${M.CONE.at} m?</p>
      <p>Khối nước cũng là một hình nón: ${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}. Theo tam giác đồng dạng, <i>r</i>/<i>h</i> = 2/4, nên <i>r</i> = <i>h</i>/2 và</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p>Tại <i>h</i> = ${M.CONE.at}: ${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)}, nên</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 là diện tích mặt nước, π<i>r</i>². Cùng một lưu lượng chảy vào trải ra trên mặt ngày càng rộng, nên mực nước dâng ngày càng chậm.</p>`,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "Một hình nón ngược đang được đổ đầy",
  },
  {
    kicker: '4.9', title: "Cái bóng dài ra", sub: "lại là các tam giác đồng dạng",
    body: `      <p class="lede">Ánh sáng truyền theo đường thẳng, nên ngọn đèn, một người và đỉnh bóng của người đó tạo thành các tam giác đồng dạng.</p>
      <p>Một người cao ${M.SHA.tall} m đi ra xa cột đèn đường cao ${M.SHA.lamp} m với tốc độ ${M.SHA.v} m/s. Gọi <i>x</i> là khoảng cách từ người đó đến chân cột và <i>s</i> là độ dài bóng. Tam giác lớn (đèn) và tam giác nhỏ (người) có chung góc ở đỉnh bóng:</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>nên 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>, 4.2<i>s</i> = 1.8<i>x</i> và <i>s</i> = (3/7)<i>x</i>. Lấy đạo hàm:</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>Bóng dài ra với tốc độ ${f(M.SHA_DS, 3)} m/s, dù người đi ở đâu: tốc độ này không phụ thuộc vào <i>x</i>. Đỉnh bóng chuyển động với tốc độ ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s, nhanh hơn người đi. Hãy đọc kĩ đề: “độ dài của bóng” và “đỉnh của bóng” là hai tốc độ khác nhau.</p>`,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "Đi xa khỏi ngọn đèn",
  },
  {
    kicker: '4.10', title: "Tính tuyến tính cục bộ", sub: "tiếp tuyến dùng làm giá trị ước lượng",
    body: `      <p class="lede">Phóng đại đủ gần một hàm khả vi thì đồ thị của nó trông như đường thẳng: nó gần như trùng với tiếp tuyến của chính nó.</p>
      <p>Vì vậy gần <i>x</i> = <i>a</i>, tiếp tuyến, hay còn gọi là <b>xấp xỉ tuyến tính</b>, xấp xỉ hàm số:</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p>Với ${tex.inline(String.raw`f(x) = \sqrt{x}`)} tại <i>a</i> = 4: <i>f</i>(4) = 2 và ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)}, nên <i>f</i> ′(4) = 1/4 và</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>Giá trị đúng là ${f(M.LIN_TRUE, 5)}: sai lệch ${f(M.LIN_EST - M.LIN_TRUE, 5)}. Hình phóng đại cửa sổ quanh (4, 2) một trăm lần; đường cong duỗi thẳng và trùng với đường màu đỏ. Càng xa <i>a</i> thì ước lượng càng kém, nên hãy dùng một điểm đã biết gần với điểm cần tính.</p>`,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "Phóng to quanh √x",
  },
  {
    kicker: '4.11', title: "Ước lượng thừa hay thiếu?", sub: "tính lồi lõm quyết định",
    body: `      <p class="lede">Ước lượng bằng tiếp tuyến là quá lớn hay quá nhỏ tùy thuộc vào việc tiếp tuyến nằm ở phía nào của đường cong, và đó chính là độ lồi lõm.</p>
      <p>Nếu <i>f</i> ″ &lt; 0 gần <i>a</i> (lõm xuống), đường cong cong xuống dưới tiếp tuyến: <i>L</i>(<i>x</i>) là <b>ước lượng thừa</b>. Nếu <i>f</i> ″ &gt; 0 (lõm lên), đường cong cong lên trên tiếp tuyến: là <b>ước lượng thiếu</b>.</p>
      <p>Với √<i>x</i>, ${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)}, nên ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} là ước lượng thừa (khoảng hở màu đỏ).</p>
      <p>Với e<sup><i>x</i></sup> tại 0, tiếp tuyến là <i>L</i>(<i>x</i>) = 1 + <i>x</i>, và ${tex.inline(String.raw`(e^x)'' = e^x > 0`)}, nên</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>là ước lượng thiếu: giá trị đúng là ${f(M.EX_TRUE, 4)} (khoảng hở màu xanh). Trong kì thi AP, hãy lập luận bằng dấu của <i>f</i> ″ trên khoảng giữa <i>a</i> và <i>x</i>.</p>`,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "Tiếp tuyến nằm trên, tiếp tuyến nằm dưới",
  },
  {
    kicker: '4.12', title: "Quy tắc L’Hôpital", sub: "dạng 0/0",
    body: `      <p class="lede">Nếu <i>f</i>(<i>x</i>) và <i>g</i>(<i>x</i>) cùng tiến về 0 (hoặc cùng tiến về ±∞) khi <i>x</i> → <i>a</i>, thì giới hạn của <i>f</i>/<i>g</i> bằng giới hạn của <i>f</i> ′/<i>g</i> ′, nếu giới hạn này tồn tại.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p>Tại <i>x</i> = 1, ln <i>x</i>/(<i>x</i>² − 1) có dạng 0/0. Hãy lấy đạo hàm tử và mẫu <b>riêng rẽ</b> (đây không phải quy tắc đạo hàm của thương):</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>Vì sao quy tắc này đúng: gần <i>a</i>, cả hai hàm gần như trùng với tiếp tuyến của chúng, <i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) và <i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>), và thừa số (<i>x</i> − <i>a</i>) được triệt tiêu. Trong hình, cả hai độ cao co về 0 trong khi tỉ số của chúng ổn định ở tỉ số các hệ số góc, 1 trên 2.</p>
      <p>Hãy kiểm tra dạng trước: nếu không phải 0/0 hoặc ∞/∞ thì quy tắc không áp dụng được.</p>`,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "Hai hàm số cùng tiến về 0",
  },
  {
    kicker: '4.13', title: "L’Hôpital tại vô cực", sub: "dạng ∞/∞, dùng hai lần",
    body: `      <p class="lede">Quy tắc này áp dụng tương tự cho dạng ∞/∞, và có thể dùng lại nhiều lần miễn là kết quả vẫn còn là dạng vô định.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>Cả hai bước đều bắt đầu từ dạng ∞/∞. Mỗi bước đổi hàm số nhưng không đổi giới hạn: ba đường cong khác nhau, nhưng đều cùng giảm về 0.</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>Dừng lại khi dạng không còn vô định: 2/e<sup><i>x</i></sup> có dạng 2/∞, rõ ràng bằng 0. Lặp lại các bước này cho thấy e<sup><i>x</i></sup> tăng nhanh hơn mọi lũy thừa của <i>x</i>.</p>`,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "Ba tỉ số, một giới hạn",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "Nhiệt độ của cốc cà phê, T(t) = 20 + 70e^(−0.08t). Ban đầu nhiệt độ giảm nhanh, sau đó dần ổn định về mức 20 °C của căn phòng.", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "Hệ số góc của tiếp tuyến là tốc độ biến thiên tức thời, T′(t). Đơn vị của nó là đơn vị độ tăng chia cho đơn vị độ dời ngang của đồ thị: °C trên phút.", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "Nhiệt kế được vẽ theo thang chiều cao của đồ thị: cột màu đỏ ngang bằng với điểm chuyển động.", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "Vị trí theo thời gian. Hệ số góc của nó là vận tốc: tại nơi tiếp tuyến nằm ngang (t = 1 và t = 3), chất điểm dừng lại trong khoảnh khắc.", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["hệ số góc = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "Vận tốc theo thời gian. Dấu của nó cho biết chiều chuyển động; hệ số góc là gia tốc; khoảng cách từ đồ thị đến trục là tốc độ.", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["hệ số góc = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "Gia tốc theo thời gian: a = 6t − 12, bằng 0 tại t = 2. Hãy so sánh dấu của nó với dấu của vận tốc để phân biệt chuyển động nhanh dần với chậm dần.", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0: đang tăng tốc" : "< 0: chậm dần"]] },
  line: { text: "Trục số mà chất điểm chuyển động trên đó. Vết đi được chia thành các làn, mỗi làn một chặng: sang phải đến t = 1, sang trái đến t = 3, rồi lại sang phải.", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["quãng đường đã đi", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "Mũi tên đen là vận tốc, mũi tên đỏ là gia tốc. Khi chúng cùng chiều, chất điểm chuyển động nhanh dần.", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "Thể tích theo bán kính, V = (4/3)πr³. Không có trục nào là thời gian: hệ số góc là tốc độ thay đổi của thể tích trên mỗi đơn vị bán kính.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "Hệ số góc dV/dr = 4πr², chính là diện tích mặt cầu. Nó tăng theo r: mỗi centimet bán kính thêm vào làm tăng thể tích nhiều hơn centimet trước.", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "Một quả cầu bán kính r, đang phình to.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `Một lớp vỏ dày ${M.BAL.dr} cm. Thể tích của nó xấp xỉ diện tích mặt nhân với độ dày: ΔV ≈ 4πr²·Δr.`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "Năm số đo của W(t). Giữa các lần đo ta không biết chắc điều gì; các đoạn màu xám chỉ nối các điểm lại.", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "Cát tuyến đi qua hai số đo kề nhau. Hệ số góc của nó, ΔW/Δt, là tốc độ trung bình trên khoảng đó và ước lượng W′ bên trong khoảng.", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] h`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "Bể chứa mà các số đo được lấy từ đó, đầy chậm dần theo thời gian.", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W (đã nối liền)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "Mặt nước phẳng lặng. Hòn đá vừa rơi xuống ở chính giữa.", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "Gợn sóng và diện tích bên trong nó. Vòng đỏ sẫm là diện tích tăng thêm trong một phần tư giây tiếp theo: xấp xỉ chu vi nhân với độ tăng của bán kính.", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "Bán kính tăng với tốc độ không đổi 0.5 m/s. Tốc độ này đã cho; tốc độ của diện tích là điều ta cần tìm.", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "Tường vuông góc với sàn, nên x² + y² = 5² tại mọi thời điểm.", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "Cả hai đầu đều chuyển động; chiều dài thì không đổi. Chiều dài cố định đó liên hệ dx/dt với dy/dt.", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "Chân thang bị kéo ra với tốc độ không đổi.", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "Vận tốc của đầu trên, dy/dt = −(x/y)·dx/dt. Khi thang đổ thấp dần, x/y tăng và đầu trên rơi nhanh hơn.", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `Một hình nón ngược, rộng ${M.CONE.R} m ở miệng (bán kính) và sâu ${M.CONE.H} m. Mỗi lát cắt ngang là một hình tròn có bán kính bằng một nửa độ cao của lát so với đỉnh nón.`, facts: () => [["thể tích khi đầy", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "Khối nước là hình nón đồng dạng với bể: r = h/2, nên V = πh³/12 chỉ phụ thuộc vào h.", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "Tốc độ thay đổi của mực nước, dh/dt = 1.5 / (πr²): lượng nước chảy vào chia cho diện tích mặt nước.", facts: s => { const h = M.coneHt(s.cone.t); return [["diện tích mặt cầu", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "Ngọn đèn, cao 6 m. Tia đỏ từ đèn sượt qua đầu người đi bộ và chạm đất tại đầu mút của bóng.", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "Người đi bộ, đi ra xa cột đèn với tốc độ đều.", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "Cái bóng, s = (3/7)x. Chiều dài của nó tăng với tốc độ (3/7)(1.2) m/s, không đổi; đầu mút của bóng chuyển động với tốc độ (10/7)(1.2) m/s.", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["tốc độ đầu mút", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "Toàn bộ đồ thị của √x. Khung đỏ là cửa sổ được phóng to ở bên phải, tiến sát đến (4, 2).", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "Cửa sổ quanh (4, 2), được phóng to để luôn lấp đầy cùng một hình vuông. Khi cửa sổ thu nhỏ, đường cong dần không thể phân biệt với tiếp tuyến của nó.", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["√x ở mép cửa sổ", `${r(M.sq(4 + 2 * k), 4)}`], ["L(x) tại đó", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "Tiếp tuyến tại x = 4, L(x) = 2 + (x − 4)/4.", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x lõm xuống: f″(x) = −x^(−3/2)/4 < 0. Nó cong rời xa tiếp tuyến về phía dưới.", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ lõm lên: đạo hàm cấp hai của nó là eˣ > 0. Nó cong rời xa tiếp tuyến về phía trên.", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "Sai số L(x) − √x, dương: giá trị ước lượng bằng tiếp tuyến lớn hơn giá trị thực.", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "Sai số L(x) − eˣ, âm: giá trị ước lượng bằng tiếp tuyến nhỏ hơn giá trị thực.", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "Hàm ở tử số, ln x. Nó đi qua (1, 0) với hệ số góc 1.", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "Hàm ở mẫu số, x² − 1. Nó đi qua (1, 0) với hệ số góc 2.", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "Hai tiếp tuyến tại x = 1, y = x − 1 và y = 2(x − 1). Gần 1, các đường cong bám sát chúng, nên f/g ≈ (x − 1)/(2(x − 1)) = 1/2.", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "f(x) và g(x) tại x đang chuyển động, vẽ dưới dạng độ cao. Cả hai tiến đến 0, nhưng một hàm vẫn xấp xỉ bằng một nửa hàm kia.", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ: cả tử và mẫu đều tăng không giới hạn, dạng ∞/∞.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "Sau một bước, 2x/eˣ. Vẫn là ∞/∞, nên áp dụng quy tắc một lần nữa.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "Sau hai bước, 2/eˣ: tử số là hằng số, mẫu số tăng không giới hạn, nên giới hạn bằng 0.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
