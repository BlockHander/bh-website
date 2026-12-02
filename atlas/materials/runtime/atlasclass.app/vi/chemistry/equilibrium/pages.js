// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "Chương 7", title: "Vị trí cân bằng", sub: "chiều thuận và chiều nghịch, cân bằng nhau",
    body: `
      <p class="lede">Nhiều phản ứng không xảy ra hoàn toàn. Chúng diễn ra theo cả hai chiều cùng lúc và dừng lại ở trạng thái mà tốc độ hai chiều bằng nhau: <b>cân bằng hóa học</b>.</p>
      <p>Chiếc hộp chứa ${AB.N} phân tử, ban đầu đều là A (màu xanh). A biến thành B (màu đỏ), và B lại biến thành A: A ⇌ B. Lúc đầu chỉ có phản ứng thuận xảy ra. Khi B tăng lên, phản ứng nghịch nhanh dần, cho đến khi A biến thành B đúng bằng số lần B biến thành A.</p>
      <p>Từ đó, số lượng phân tử gần như không đổi, khoảng ${AB.N * AE} A so với ${AB.N * BE} B, nhưng từng phân tử vẫn tiếp tục chuyển đổi. Nhìn từ bên ngoài không thấy gì thay đổi, nhưng các phản ứng vẫn chưa dừng lại.</p>
      <p>Chương này mô tả cân bằng, đo cân bằng bằng <i>Q</i> và <i>K</i>, tính lượng chất ở trạng thái cân bằng, dự đoán cân bằng phản ứng thế nào với một tác động, rồi áp dụng các ý tưởng đó cho muối tan trong nước.</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "A ⇌ B trong hộp kín",
  },
  {
    kicker: '7.1', title: "Cân bằng là cân bằng động", sub: "tốc độ bằng nhau, lượng không đổi",
    body: `
      <p class="lede">Một quá trình thuận nghịch đạt tới <b>cân bằng</b> khi tốc độ thuận và tốc độ nghịch bằng nhau. Khi đó lượng các chất không đổi, dù cả hai quá trình vẫn tiếp diễn.</p>
      <p>Nước trong chai kín bay hơi rồi ngưng tụ; muối trong dung dịch bão hòa tan ra rồi kết tủa; chất khí trên mặt chất lỏng hòa tan rồi thoát ra. Mỗi trường hợp chỉ đạt trạng thái ổn định trong hệ kín, nơi không có gì thoát ra ngoài.</p>
      <p>Trong hình, A ⇌ B xảy ra theo chiều thuận với tốc độ <i>k</i><sub>f</sub>[A] và theo chiều nghịch với tốc độ <i>k</i><sub>r</sub>[B], với</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>Tại <i>t</i> = 0, [A] = ${AB.total.toFixed(2)} M và [B] = 0: tốc độ thuận là ${f(M.rateF(AB.total), 3)} M/s và tốc độ nghịch bằng 0. Khi A bị tiêu hao, tốc độ thuận giảm; khi B tăng lên, tốc độ nghịch tăng. Hai tốc độ gặp nhau tại ${f(M.RATE_EQ, 3)} M/s, với [A] = ${f(AE)} M và [B] = ${f(BE)} M.</p>
      <p>Bằng nhau là <i>tốc độ</i>, không phải <i>nồng độ</i>: ở đây B nhiều gấp ba lần A. Ở trạng thái cân bằng, mọi chất phản ứng và sản phẩm đều có mặt, và các tính chất quan sát được (màu sắc, áp suất, khối lượng chất rắn) không còn thay đổi.</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "Các tốc độ gặp nhau, nồng độ ổn định",
  },
  {
    kicker: '7.2', title: "Phản ứng diễn ra theo chiều nào", sub: "chiều nhanh hơn sẽ thắng, cho đến khi hai tốc độ bằng nhau",
    body: `
      <p class="lede">Nếu tốc độ thuận lớn hơn tốc độ nghịch, nhìn chung chất phản ứng chuyển thành sản phẩm. Nếu tốc độ nghịch lớn hơn, sản phẩm chuyển thành chất phản ứng. Nếu hai tốc độ bằng nhau, không có thay đổi ròng: hệ ở trạng thái cân bằng.</p>
      <p>Hình chạy cùng một phản ứng hai lần, từ hai phía ngược nhau:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>tốc độ thuận</th><th>tốc độ nghịch</th><th>thay đổi ròng</th></tr>
        <tr><td>lần 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>lần 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>Tốc độ tính bằng M/s. Lần 1 tạo ra B, lần 2 tạo ra A, và cả hai kết thúc ở [A] = ${f(AE)} M và [B] = ${f(BE)} M. Có thể đạt cùng một cân bằng từ cả hai phía, miễn là cùng các nguyên tử, cùng thể tích và cùng nhiệt độ.</p>
      <p>Trên đồ thị nồng độ–thời gian, cân bằng là lúc mọi đường cong trở nên nằm ngang. Các đường cong không nhất thiết phải cắt nhau: giao điểm chỉ đánh dấu thời điểm hai nồng độ tình cờ bằng nhau.</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "Hai lần chạy, một trạng thái cân bằng",
  },
  {
    kicker: '7.3', title: "Thương số phản ứng và K", sub: "hỗn hợp đang ở đâu và đang đi về đâu",
    body: `
      <p class="lede">Với phản ứng <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D, <b>thương số phản ứng</b> là tích của sản phẩm chia cho tích của chất phản ứng, mỗi chất được nâng lên lũy thừa bằng hệ số của nó:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p>Có thể tính <i>Q</i> tại bất kì thời điểm nào. Ở trạng thái cân bằng, nó có giá trị cố định, gọi là <b>hằng số cân bằng</b> <i>K</i>, chỉ phụ thuộc vào phản ứng và nhiệt độ. Với chất khí, áp suất riêng phần cho <i>Q</i><sub>p</sub> và <i>K</i><sub>p</sub>.</p>
      <p><b>Chất rắn tinh khiết và chất lỏng tinh khiết không được viết vào biểu thức</b>, nước làm dung môi cũng vậy: nồng độ của chúng không đổi. Với CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), <i>K</i><sub>c</sub> = [CO<sub>2</sub>] và <i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>.</p>
      <p>So sánh <i>Q</i> với <i>K</i> cho biết hỗn hợp chuyển dịch theo chiều nào:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>quá ít sản phẩm: chuyển dịch theo chiều thuận</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>quá nhiều sản phẩm: chuyển dịch theo chiều nghịch</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>ở trạng thái cân bằng: không có thay đổi ròng</td></tr>
      </table>
      <p>Trong hình (thang logarit), lần 1 bắt đầu tại <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} và tăng; lần 2 bắt đầu tại ${f(M.Qab(S2), 0)} và giảm. Cả hai dừng ở <i>K</i> = [B]/[A] = ${M.K_AB}. Giá trị của <i>K</i> được viết không kèm đơn vị.</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q tiến đến K",
  },
  {
    kicker: '7.4', title: "Tính K", sub: "từ lượng đo được lúc cân bằng",
    body: `
      <p class="lede">Đo mọi nồng độ (hoặc áp suất riêng phần) khi hệ đã ở trạng thái cân bằng, thay vào biểu thức, kết quả chính là <i>K</i>.</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g) ở 430 °C, ba thí nghiệm với các lượng ban đầu khác nhau (M):</p>
      <table class="data">
        <tr><th></th><th>ban đầu [${H2}], [${I2}], [HI]</th><th>cân bằng [${H2}], [${I2}], [HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>Với thí nghiệm 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>Mọi thí nghiệm đều cho cùng một <i>K</i>, trong phạm vi độ chính xác của số liệu, bất kể lượng ban đầu, kể cả khi chỉ bắt đầu từ HI. Các cột trong hình ổn định tại những giá trị này.</p>
      <p><b>Từ áp suất.</b> Một bình chứa ${N2O4} và ${NO2} ở trạng thái cân bằng có <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm và <i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm, nên <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}.</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "Ba trạng thái đầu, một giá trị K",
  },
  {
    kicker: '7.5', title: "Độ lớn của K", sub: "vế nào được ưu tiên",
    body: `
      <p class="lede"><i>K</i> lớn nghĩa là ở trạng thái cân bằng sản phẩm được ưu tiên; <i>K</i> nhỏ nghĩa là chất phản ứng được ưu tiên.</p>
      <p>Với A ⇌ B, <i>K</i> = [B]/[A] là tỉ lệ số phân tử ở trạng thái cân bằng. Mỗi hộp chứa ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>Các phân tử liên tục đổi chỗ cho nhau, một A thành một B, nên tỉ lệ này được giữ nguyên. Giá trị thực của <i>K</i> trải rộng hơn nhiều:</p>
      <table class="data">
        <tr><th>phản ứng, 25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>Khi <i>K</i> ≫ 1, phản ứng gần như xảy ra hoàn toàn; khi <i>K</i> ≪ 1, hầu như không tạo ra sản phẩm.</p>
      <p><i>K</i> không cho biết gì về tốc độ. Hydrogen và oxygen có thể trộn lẫn nhiều năm mà không phản ứng; <i>K</i> chỉ cho biết chúng sẽ kết thúc ở trạng thái nào.</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9, 1 và 1/9",
  },
  {
    kicker: '7.6', title: "Kết hợp các cân bằng", sub: "đảo, nhân, cộng",
    body: `
      <p class="lede">Khi các phản ứng bị đảo chiều, nhân hệ số hoặc cộng lại, hằng số cân bằng của chúng thay đổi theo ba quy tắc:</p>
      <table class="data">
        <tr><th>thay đổi đối với phương trình</th><th><i>K</i> mới</th></tr>
        <tr><td>đảo chiều</td><td>1/<i>K</i></td></tr>
        <tr><td>nhân mọi hệ số với <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>cộng hai phương trình</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>Mỗi quy tắc đều suy ra từ biểu thức hằng số cân bằng. Đảo chiều làm phân số bị lật ngược. Nhân đôi hệ số làm bình phương mọi số hạng. Cộng hai phương trình thì ghép hai phân số lại với nhau, và chất chung được triệt tiêu.</p>
      <p><b>Ví dụ.</b> (1) A ⇌ B, <i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}; (2) B ⇌ C, <i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}.</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>Trên thang logarit của hình, cộng các phản ứng là cộng các mũi tên của chúng, đảo chiều là lật một mũi tên, và nhân đôi là xếp chồng thêm một bản sao.</p>
    `,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "K trên thang logarit",
  },
  {
    kicker: '7.7', title: "Nồng độ lúc cân bằng", sub: "bảng ICE",
    body: `
      <p class="lede">Biết <i>K</i> và lượng ban đầu, <b>bảng ICE</b> (đầu, biến đổi, cân bằng) cho ta tìm được lượng chất ở trạng thái cân bằng.</p>
      <p>Thí nghiệm 1 của 7.4 bắt đầu với ${HX[0][0].toFixed(3)} M của mỗi chất ${H2} và ${I2}. Gọi <i>x</i> M ${H2} phản ứng; hệ số tỉ lượng cho biết các biến đổi:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>Vậy [${H2}] = [${I2}] = ${p3(eh)} M và [HI] = ${p3(ec)} M, đúng với các giá trị đo được ở 7.4.</p>
      <p><b>Khi <i>K</i> nhỏ.</b> ${N2O4}(g) ⇌ 2${NO2}(g), <i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}, từ ${M.SMALL.n0.toFixed(2)} M ${N2O4}: 4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>. Phản ứng xảy ra rất ít, nên lấy ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}: <i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}. Đó là ${f(M.SMALL.pct, 1)}% của ${M.SMALL.n0.toFixed(2)}, đủ nhỏ để tin cậy (đáp án chính xác là ${f(M.SMALL.xExact, 4)}).</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "Ban đầu, thay đổi, cân bằng",
  },
  {
    kicker: '7.8', title: "Hình dung cân bằng", sub: "đếm các hạt",
    body: `
      <p class="lede">Có thể đọc sơ đồ hạt của một hộp kín như đọc số liệu: đếm từng loại hạt rồi tính <i>Q</i>.</p>
      <p>Với A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g), <i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>]). Mỗi nồng độ bằng số hạt chia cho thể tích. Hai vế có số phân tử bằng nhau nên thể tích triệt tiêu, do đó có thể thay thẳng số hạt vào:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "một hỗn hợp khác"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>Hộp ở giữa đang cân bằng: ${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>. Mỗi hộp đều có cùng ${2 * M.PART.boxes[0][0]} nguyên tử A và ${2 * M.PART.boxes[0][1]} nguyên tử B, chỉ sắp xếp khác nhau.</p>
      <p>Hộp bên trái (<i>Q</i> = 0 &lt; <i>K</i>) sẽ tạo thêm AB. Hộp bên phải (<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>) sẽ chuyển AB trở lại thành A<sub>2</sub> và B<sub>2</sub>, mỗi lần mất một cặp AB, cho đến khi giống hộp ở giữa.</p>
      <p>Sơ đồ ở trạng thái cân bằng luôn có cả hạt chất phản ứng lẫn hạt sản phẩm; số lượng mỗi loại phản ánh độ lớn của <i>K</i>.</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB, đếm hạt",
  },
  {
    kicker: '7.9', title: "Nguyên lí Le Châtelier", sub: "cân bằng chống lại tác động",
    body: `
      <p class="lede"><b>Nguyên lí Le Châtelier</b>: nếu một hệ đang cân bằng bị tác động, nó chuyển dịch theo chiều làm giảm bớt một phần tác động đó.</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) có Δ<i>H</i>° = +57.2 kJ/mol: phản ứng thuận thu nhiệt. ${NO2} có màu nâu còn ${N2O4} không màu, nên mỗi sự chuyển dịch hiện ra thành một thay đổi màu. Hình áp dụng ba tác động (M):</p>
      <table class="data">
        <tr><th>tác động</th><th>chuyển dịch</th><th>[${N2O4}], [${NO2}] mới</th></tr>
        <tr><td>thêm ${NO2}</td><td>theo chiều tạo ${N2O4}</td><td>${f(NS.s1[0], 3)}, ${f(NS.s1[1], 3)}</td></tr>
        <tr><td>giảm một nửa thể tích</td><td>theo chiều ít phân tử khí hơn: ${N2O4}</td><td>${f(NS.s2[0], 3)}, ${f(NS.s2[1], 3)}</td></tr>
        <tr><td>tăng nhiệt độ</td><td>theo chiều thu nhiệt: ${NO2}</td><td>${f(NS.s3[0], 3)}, ${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>${NO2} được thêm vào chỉ bị dùng hết một phần: [${NO2}] ổn định ở mức cao hơn lúc đầu. Giảm một nửa thể tích làm cả hai nồng độ tăng gấp đôi, rồi sự chuyển dịch làm giảm bớt một phần sự chen chúc dư ra.</p>
      <p>Các tác động khác:</p>
      <table class="data">
        <tr><td>lấy bớt sản phẩm hoặc thêm chất phản ứng</td><td>chuyển dịch theo chiều tạo sản phẩm</td></tr>
        <tr><td>giảm nhiệt độ</td><td>chuyển dịch theo chiều tỏa nhiệt</td></tr>
        <tr><td>thêm chất xúc tác</td><td>không chuyển dịch; đạt cân bằng nhanh hơn</td></tr>
        <tr><td>thêm khí trơ ở thể tích không đổi</td><td>không chuyển dịch; nồng độ không đổi</td></tr>
        <tr><td>đổi thể tích khi hai vế có số mol khí bằng nhau</td><td>không chuyển dịch</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "Ba tác động, ba chiều chuyển dịch",
  },
  {
    kicker: '7.10', title: "Le Châtelier qua Q", sub: "một tác động làm Q hoặc K thay đổi, và hệ chuyển dịch theo",
    body: `
      <p class="lede">Mọi chuyển dịch ở 7.9 đều theo quy tắc của 7.3: một tác động làm <i>Q</i> ≠ <i>K</i>, và phản ứng diễn ra cho đến khi hai giá trị bằng nhau trở lại.</p>
      <p>Với ${N2O4} ⇌ 2${NO2}, <i>Q</i> = [${NO2}]²/[${N2O4}], và <i>K</i> = ${M.NO.K1.toFixed(2)} ở nhiệt độ ban đầu.</p>
      <table class="data">
        <tr><th>tác động</th><th><i>Q</i> ngay sau đó</th><th><i>K</i></th><th>do đó</th></tr>
        <tr><td>thêm ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: chiều nghịch</td></tr>
        <tr><td>giảm một nửa thể tích</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: chiều nghịch</td></tr>
        <tr><td>đun nóng</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>: chiều thuận</td></tr>
      </table>
      <p>Giảm một nửa thể tích làm mọi nồng độ tăng gấp đôi. Tử số được bình phương còn mẫu số thì không, nên <i>Q</i> tăng gấp đôi: (2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>.</p>
      <p>Thay đổi nồng độ hoặc thể tích làm đổi <i>Q</i> nhưng không đổi <i>K</i>. Chỉ thay đổi nhiệt độ mới làm đổi <i>K</i>. Ở đây đun nóng làm tăng <i>K</i>, vì phản ứng thuận thu nhiệt. Với phản ứng tỏa nhiệt, đun nóng làm giảm <i>K</i>.</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q bị đẩy lệch khỏi K rồi quay lại",
  },
  {
    kicker: '7.11', title: "Cân bằng hòa tan", sub: "tích số tan, Ksp",
    body: `
      <p class="lede">Trong <b>dung dịch bão hòa</b>, chất rắn tan nhanh bằng tốc độ các ion kết hợp lại trên nó. Hằng số cân bằng là <b>tích số tan</b>, <i>K</i><sub>sp</sub>.</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq). Chất rắn không có mặt trong biểu thức:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p><b>Độ tan mol</b> <i>s</i> là số mol chất rắn tan trong mỗi lít. Mỗi mol AgCl cho một ${AG} và một ${CL}, nên <i>s</i>² = <i>K</i><sub>sp</sub> và <i>s</i> = ${sci(M.S_AGCL, 3)} M.</p>
      <p><b>Tỉ lệ ion khác nhau.</b> Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq), <i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}. Với [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i> và [${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> có <i>K</i><sub>sp</sub> nhỏ hơn nhưng lại tan nhiều hơn. Chỉ xếp hạng độ tan theo <i>K</i><sub>sp</sub> với các muối có cùng tỉ lệ ion; nếu không thì hãy so sánh <i>s</i>.</p>
      <p>Chiều ngược lại cũng đúng: từ độ tan đo được có thể tính <i>K</i><sub>sp</sub>.</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "AgCl bão hòa",
  },
  {
    kicker: '7.12', title: "Hiệu ứng ion chung", sub: "một ion có sẵn trong dung dịch làm giảm độ tan",
    body: `
      <p class="lede">Một muối tan ít hơn trong dung dịch đã chứa sẵn một trong các ion của nó.</p>
      <p>Hòa tan AgCl trong NaCl ${M.KSP.NaCl.toFixed(2)} M thay vì trong nước. ${CL} từ NaCl đẩy cân bằng AgCl(s) ⇌ ${AG} + ${CL} về phía chất rắn, như Le Châtelier dự đoán. <i>K</i><sub>sp</sub> không đổi; độ tan thì có đổi:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> nhỏ đến mức ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}. Trong nước <i>s</i> = ${sci(M.S_AGCL, 2)} M, nên ion chung làm độ tan giảm khoảng ${Math.round(M.COMMON_RATIO / 100) * 100} lần.</p>
      <p>Trong hình, cốc bên phải đầy ${CL} và Na<sup>+</sup>, và ${AG} rời khỏi tinh thể sẽ sớm bị bắt lại.</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "AgCl trong nước và trong NaCl",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["thuận − nghịch", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `Một hộp kín: không có gì vào hay ra, nên các phân tử ${AB.N} chỉ có thể biến đổi qua lại thành nhau. Hệ kín giúp phản ứng thuận nghịch đạt đến cân bằng.`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "Các phân tử A, chất phản ứng. Mỗi phân tử biến thành B một cách ngẫu nhiên, với xác suất tỉ lệ với kf; càng nhiều A thì B tạo ra càng nhanh.", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["tốc độ thuận kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "Các phân tử B, sản phẩm. Mỗi phân tử biến trở lại thành A với xác suất tỉ lệ với kr. Phân tử vừa biến đổi sẽ phồng lên một lúc.", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["tốc độ nghịch kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] giảm và [B] tăng cho đến khi cả hai ổn định ở các đường nét đứt. Ở trạng thái cân bằng chúng không đổi nhưng không bằng nhau.", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["lúc cân bằng", `${f(AE)} M, ${f(BE)} M`]]; } },
  rates: { text: "Tốc độ thuận kf[A] giảm khi A bị dùng hết; tốc độ nghịch kr[B] tăng khi B tích lũy. Tại chỗ chúng gặp nhau, không còn thay đổi ròng: đó là cân bằng.", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["lúc cân bằng", `${f(M.RATE_EQ, 3)} M/s mỗi chiều`]]; } },
  run1: { text: "Lần chạy 1 bắt đầu với phần lớn là A. Tốc độ thuận lớn hơn, nên B tạo ra, cho đến khi hai tốc độ bằng nhau.", facts: s => dirQ(s.c, 0) },
  run2: { text: "Lần chạy 2 bắt đầu với phần lớn là B. Tốc độ nghịch lớn hơn, nên A tạo ra. Kết quả cuối cùng giống lần chạy 1.", facts: s => dirQ(s.c, 1) },
  kline: { text: `K, giá trị mà Q đạt được ở trạng thái cân bằng: ${M.K_AB} cho phản ứng này ở nhiệt độ này. Dưới đường này Q < K và phản ứng chạy theo chiều thuận; phía trên thì chạy theo chiều nghịch.`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["[B]/[A] lúc cân bằng", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "Thí nghiệm 1: lượng H₂ và I₂ bằng nhau, không có HI. HI tạo thành cho đến khi Q bằng K.", facts: hiF(0) },
  exp2: { text: "Thí nghiệm 2: lượng H₂ gấp đôi I₂. Gần như toàn bộ I₂ được dùng hết, nhưng vẫn cho cùng một giá trị K.", facts: hiF(1) },
  exp3: { text: "Thí nghiệm 3: chỉ có HI. Q ban đầu là vô cực và phản ứng chạy theo chiều nghịch, đến cùng giá trị K.", facts: hiF(2) },
  ice: { text: "Thí nghiệm 1 theo thời gian. H₂ và I₂ giảm cùng nhau (lượng đầu bằng nhau, hệ số bằng nhau); HI tăng nhanh gấp đôi.", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "Hàng C của bảng ICE: H₂ và I₂ mỗi chất mất x, còn HI thu được 2x, theo hệ số 1 : 1 : 2.", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["[H₂] lúc cân bằng", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9: ở trạng thái cân bằng, lượng B gấp chín lần lượng A. Sản phẩm được ưu tiên.", facts: magF(0) },
  oneK: { text: "K = 1: ở trạng thái cân bằng, lượng A và B bằng nhau.", facts: magF(1) },
  smallK: { text: "K = 1/9: lượng A gấp chín lần lượng B. Chất phản ứng được ưu tiên, nhưng luôn có một ít sản phẩm.", facts: magF(2) },
  step1: { text: "Phản ứng (1), A ⇌ B. Mũi tên của nó là log K₁: đảo chiều phản ứng thì đổi dấu, nhân đôi phản ứng thì nhân đôi giá trị.", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "Phản ứng (2), B ⇌ C, hoặc một bản sao thứ hai của phản ứng (1). Được nối tiếp sau phản ứng (1).", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "Phản ứng tổng. Trên thang logarit, K của nó là tổng các mũi tên phía trên: cộng các phản ứng thì nhân các K với nhau.", facts: s => [['now', ["A ⇌ C: K₁K₂", "B ⇌ A: 1/K₁", "2A ⇌ 2B: K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "Chỉ có A₂ và B₂: Q = 0, nhỏ hơn K, nên AB sẽ tạo thành.", facts: partF(0) },
  equil: { text: "Ở trạng thái cân bằng: số phân tử cho Q = K. Các phân tử vẫn phản ứng, nhưng AB tạo thành nhanh bằng tốc độ nó phân li.", facts: partF(1) },
  other: { text: "Cùng các nguyên tử nhưng có nhiều AB hơn lúc cân bằng: Q > K, nên AB sẽ phân li thành A₂ và B₂.", facts: partF(2) },
  n2o4: { text: "N₂O₄, không màu. Lượng của nó tăng khi thêm NO₂ và khi giảm thể tích một nửa; lượng của nó giảm khi đun nóng hỗn hợp.", facts: noF },
  no2: { text: "NO₂, màu nâu. Mỗi N₂O₄ tạo ra hai NO₂, hấp thụ nhiệt. Mỗi tác động đều làm nó thay đổi, và hệ làm giảm một phần sự thay đổi đó.", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]. Thêm NO₂ hoặc giảm thể tích một nửa làm Q vượt quá K; phản ứng khi đó chạy theo chiều nghịch cho đến khi Q = K.", facts: noF },
  kno: { text: "K không đổi khi nồng độ và thể tích thay đổi. Đun nóng làm K tăng, vì phản ứng thuận thu nhiệt; khi đó Q nhỏ hơn K và tạo thêm NO₂.", facts: () => [["K trước khi đun nóng", f(M.NO.K1)], ["K sau khi đun nóng", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "AgCl bão hòa trong nước tinh khiết: chất rắn ở đáy, các ion trong dung dịch, quá trình hòa tan và kết tủa có cùng tốc độ.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ["độ tan mol", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "AgCl rắn, một mạng tinh thể ion. \"Nồng độ\" của nó không bao giờ thay đổi, nên không có mặt trong Ksp; lượng chất rắn bao nhiêu cũng được, miễn là còn một ít.", facts: () => [["Ksp = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "Ag⁺ (xanh lam) và Cl⁻ (đỏ) trong dung dịch. Có ion rời khỏi tinh thể và có ion khác quay lại bám vào; trong dung dịch bão hòa, hai tốc độ này bằng nhau.", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "AgCl bão hòa trong NaCl 0.10 M. Cùng Ksp, nhưng lượng AgCl tan ít hơn nhiều.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "AgCl rắn trong dung dịch NaCl. Ít ion của nó rời đi hơn, vì bất kì Ag⁺ nào rời đi cũng nhanh chóng gặp một Cl⁻.", facts: () => [["độ tan ở đây", `${sciP(M.S_COMMON)} M`], ["trong nước", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "Một ít ion Ag⁺. Khi [Cl⁻] được NaCl giữ gần 0.10 M, [Ag⁺] phải bằng Ksp/0.10.", facts: () => [["[Ag⁺] = Ksp/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "Na⁺ (xám) và Cl⁻ từ NaCl đã tan. Cl⁻ là ion chung; Na⁺ không tham gia.", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["độ tan giảm", `khoảng ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
