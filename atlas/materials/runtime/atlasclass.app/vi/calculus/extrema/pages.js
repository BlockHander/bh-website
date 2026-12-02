// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(3);      // short exact-looking numbers: 4.125, 5, 0.845
const sgn = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '0';
const I = s => tex.inline(s);
const D = s => `<div class="eq">${tex(s)}</div>`;
const R = String.raw;
const [c1, c2] = M.MC;
const hmin = M.h(M.HC);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Khảo sát hàm số", sub: "đạo hàm cho ta biết điều gì",
    body: `
      <p class="lede">Đạo hàm là hệ số góc của hàm số. Đọc dấu của nó, bạn biết hàm số tăng và giảm ở đâu; đọc dấu của đạo hàm cấp hai, bạn biết hàm số cong về phía nào.</p>
      <p>Phần lớn chương này khảo sát một hàm số, đặt phía trên đạo hàm cấp một và cấp hai của nó:</p>
      ${D(R`\begin{aligned} f(x) &= x^3 - 6x^2 + 9x + 1 \\ f'(x) &= 3(x - 1)(x - 3) \\ f''(x) &= 6x - 12 \end{aligned}`)}
      <p>Tại nơi ${I(R`f'`)} bằng không, ${I('f')} nằm ngang: một đỉnh tại (${M.MAX[0]}, ${M.MAX[1]}) và một đáy tại (${M.MIN[0]}, ${M.MIN[1]}). Tại nơi ${I(R`f''`)} đổi dấu, ${I('f')} đổi hướng cong: tại (${M.INFL[0]}, ${M.INFL[1]}). Các đường thẳng đứng nối mỗi đặc điểm với nguyên nhân của nó.</p>
      <p>Chương kết thúc với phần thưởng: thửa ruộng lớn nhất mà một hàng rào có thể bao quanh, chiếc hộp lớn nhất có thể gấp từ một tấm giấy, và điểm cao nhất trên một đường cong không phải là hàm số.</p>`,
    cam: { target: [SC.stack + 0.3, 7.2, 0], az: -24, el: 8, dist: 46 }, lit: 'stackNow', look: {}, scene: 'stack',
    fig: "Một hàm số cùng các đạo hàm của nó",
  },
  {
    kicker: '5.1', title: "Định lí giá trị trung bình", sub: "ở đâu đó, giá trị tức thời bằng giá trị trung bình",
    body: `
      <p class="lede">Nếu ${I('f')} liên tục trên ${I("[a, b]")} và khả vi trên ${I("(a, b)")}, thì tại some ${I('c')} nào đó ở giữa, tiếp tuyến song song với cát tuyến:</p>
      ${D(R`f'(c) = \frac{f(b) - f(a)}{b - a}`)}
      <p>Trên ${I(`[${M.MA}, ${M.MB}]`)}, cát tuyến màu xanh đi từ (${M.MA}, ${M.f(M.MA)}) đến (${M.MB}, ${M.f(M.MB)}), với hệ số góc ${I(R`\tfrac{${M.f(M.MB)} - ${M.f(M.MA)}}{${M.MB} - ${M.MA}} = ${M.MS}`)}. Đặt ${I(R`3c^2 - 12c + 9 = ${M.MS}`)}:</p>
      ${D(R`c = 2 \pm \tfrac{2}{\sqrt3} \approx ${f2(c1, 3)},\ ${f2(c2, 3)}`)}
      <p>Cả hai đều nằm bên trong, nên ở đây có hai điểm. Định lí đảm bảo có ít nhất một điểm; nó không nói điểm đó ở đâu.</p>
      <p><b>Định lí Rolle</b> là trường hợp nằm ngang: nếu thêm ${I('f(a) = f(b)')}, thì có ${I(R`f'(c) = 0`)}. Ở đây ${I(`f(${M.RA}) = f(${M.RB}) = ${M.f(M.RA)}`)}, và ${I(R`f'(1) = 0`)}.</p>
      <p>Các điều kiện rất quan trọng: ${I('|x|')} trên ${I('[-1, 1]')} có hai đầu bằng nhau nhưng có một điểm gấp khúc, và không có tiếp tuyến nằm ngang nào cả.</p>`,
    cam: { target: [SC.mvt, 3.1, 0], az: -8, el: 5, dist: 25 }, lit: 'mvtTan', look: {}, scene: 'mvt',
    fig: "Cát tuyến và các tiếp tuyến song song",
  },
  {
    kicker: '5.2', title: "Giá trị cực trị", sub: "toàn cục và cục bộ, và tìm ở đâu",
    body: `
      <p class="lede">Giá trị lớn nhất <b>tuyệt đối</b> (toàn cục) là giá trị lớn nhất trên toàn bộ miền đang xét. Giá trị cực đại <b>tương đối</b> (cục bộ) chỉ lớn nhất so với các giá trị lân cận. Giá trị nhỏ nhất cũng tương tự.</p>
      <p><b>Định lí giá trị cực trị.</b> Một hàm số liên tục trên đoạn đóng ${I("[a, b]")} có giá trị lớn nhất tuyệt đối và giá trị nhỏ nhất tuyệt đối trên đó. Cả hai điều kiện đều cần: trên toàn bộ trục số thực, ${I('f')} này không có giá trị nào trong hai giá trị đó, vì nó tiến đến ${I(R`\pm\infty`)}.</p>
      <p>Cực trị chỉ có thể xảy ra tại một <b>điểm tới hạn</b>, tức một ${I('x')} nằm bên trong mà tại đó ${I(R`f'(x) = 0`)} hoặc ${I(R`f'(x)`)} không tồn tại, hoặc tại một đầu mút. Với ${I('f')} của chúng ta:</p>
      ${D(R`f'(x) = 3(x - 1)(x - 3)`)}
      <p>bằng không tại ${I("x = 1")} và ${I("x = 3")}, là các điểm tới hạn. Trên ${I(`[${M.EA}, ${M.EB}]`)}, đường màu xanh đi xuống chạm đồ thị lần đầu ở độ cao ${M.f(M.C1)} (giá trị lớn nhất tuyệt đối, tại ${I("x = 1")}) và lần cuối ở ${M.f(M.C2)} (giá trị nhỏ nhất tuyệt đối, tại ${I("x = 3")}). Mỗi giá trị cũng là một cực trị tương đối.</p>
      <p>Điểm tới hạn chỉ là một ứng viên: ${I(R`f'`)} có thể bằng không mà không có cực trị (5.4).</p>`,
    cam: { target: [SC.evt, 3.1, 0], az: 7, el: 5, dist: 25 }, lit: 'interval', look: {}, scene: 'evt',
    fig: `f trên [${M.EA}, ${M.EB}]`,
  },
  {
    kicker: '5.3', title: "Đồng biến và nghịch biến", sub: "dấu của f′",
    body: `
      <p class="lede">Nếu ${I(R`f'(x) > 0`)} trên một khoảng thì ${I('f')} đồng biến trên khoảng đó; nếu ${I(R`f'(x) < 0`)} thì nghịch biến. Tiếp tuyến dốc lên hoặc dốc xuống, và hệ số góc của nó là độ cao của ${I(R`f'`)}.</p>
      <p>Để tìm các khoảng này, hãy tìm chỗ ${I(R`f'`)} bằng 0 hoặc không xác định, rồi thử một điểm trong mỗi khoảng. ${I(R`f'`)} chỉ có thể đổi dấu tại những điểm đó.</p>
      <table class="data">
        <tr><th>khoảng</th><th>điểm thử</th><th>${I(R`f'`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>${I(`f'(0) = ${M.df(0)}`)}</td><td>+</td><td>đồng biến</td></tr>
        <tr><td>${I("1 < x < 3")}</td><td>${I(`f'(2) = ${M.df(2)}`)}</td><td>−</td><td>nghịch biến</td></tr>
        <tr><td>${I("x > 3")}</td><td>${I(`f'(4) = ${M.df(4)}`)}</td><td>+</td><td>đồng biến</td></tr>
      </table>
      <p>Vậy ${I('f')} đồng biến trên ${I(R`(-\infty, 1]`)} và ${I(R`[3, \infty)`)}, và nghịch biến trên ${I('[1, 3]')}. Màu xanh là lên, màu đỏ là xuống, ở phía trên và phía dưới.</p>
      <p>Trong kì thi AP, hãy lập luận bằng dấu: “${I('f')} nghịch biến trên ${I('(1, 3)')} vì ${I(R`f'(x) < 0`)} trên khoảng đó.”</p>`,
    cam: { target: [SC.inc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'incNow', look: {}, scene: 'inc',
    fig: "Dấu của f′",
  },
  {
    kicker: '5.4', title: "Phép thử đạo hàm bậc nhất", sub: "dấu có đổi không?",
    body: `
      <p class="lede">Tại một điểm tới hạn ${I('c')}, hãy xét dấu của ${I(R`f'`)} ở hai phía. Từ + sang −, ${I('f')} có cực đại tương đối; từ − sang +, có cực tiểu tương đối; không đổi dấu thì không có cực trị.</p>
      <p>Xét ${I(R`g(x) = \tfrac{x^4 - 4x^3}{9}`)}, nên</p>
      ${D(R`g'(x) = \frac{4x^2(x - 3)}{9}`)}
      <p>bằng 0 tại ${I("x = 0")} và ${I("x = 3")}. Thử từng khoảng:</p>
      <table class="data">
        <tr><th></th><th>${I("x < 0")}</th><th>${I("0 < x < 3")}</th><th>${I("x > 3")}</th></tr>
        <tr><td>${I(R`g'`)}</td><td>${I(`g'(-1) = ${g(M.dg(-1))}`)}</td><td>${I(`g'(1) = ${g(M.dg(1))}`)}</td><td>${I(`g'(4) = ${g(M.dg(4))}`)}</td></tr>
        <tr><td>dấu</td><td>−</td><td>−</td><td>+</td></tr>
      </table>
      <p>Tại ${I("x = 0")} tiếp tuyến nằm ngang, nhưng ${I('g')} giảm cả trước và sau đó: không có cực trị. Tại ${I("x = 3")}, ${I(R`g'`)} đổi từ − sang +, nên ${I('g')} có cực tiểu tương đối, ${I(`g(3) = ${M.g(3)}`)}.</p>
      <p>Hãy lập luận đúng như vậy: “${I('g')} có cực tiểu tương đối tại ${I("x = 3")} vì ${I(R`g'`)} đổi dấu từ âm sang dương tại đó.” Chỉ nói “${I(R`g'(3) = 0`)}” là chưa đủ.</p>`,
    cam: { target: [SC.fdt + 0.1, 4.9, 0], az: 6, el: 4, dist: 35 }, lit: 'fdtMin', look: {}, scene: 'fdt',
    fig: "Các lần đổi dấu của g′",
  },
  {
    kicker: '5.5', title: "Phép thử các điểm ứng viên", sub: "cực trị tuyệt đối trên một đoạn đóng",
    body: `
      <p class="lede">Trên một đoạn đóng, Định lí giá trị cực trị đảm bảo có giá trị lớn nhất và nhỏ nhất tuyệt đối, và chúng chỉ có thể nằm tại các điểm tới hạn hoặc hai đầu mút. Vì vậy hãy liệt kê các điểm ứng viên đó, tính giá trị rồi so sánh.</p>
      <p>Xét ${I(R`h(x) = x - 2\sin x`)} trên ${I(R`[0, \pi]`)}. Khi đó ${I(R`h'(x) = 1 - 2\cos x = 0`)} khi ${I(R`\cos x = \tfrac12`)}, tại ${I(R`x = \tfrac{\pi}{3}`)}.</p>
      <table class="data">
        <tr><th>điểm ứng viên</th><th>${I('h(x)')}</th></tr>
        <tr><td>${I("x = 0")} (đầu mút)</td><td>${I(`${g(M.h(0))}`)}</td></tr>
        <tr><td>${I(R`x = \tfrac{\pi}{3}`)} (tới hạn)</td><td>${I(R`\tfrac{\pi}{3} - \sqrt3 \approx ${f2(hmin, 3)}`)}</td></tr>
        <tr><td>${I(R`x = \pi`)} (đầu mút)</td><td>${I(R`\pi \approx ${f2(M.HB, 3)}`)}</td></tr>
      </table>
      <p>Giá trị lớn nhất tuyệt đối là ${I(R`\pi`)}, tại đầu mút ${I(R`x = \pi`)}, nơi ${I(R`h'`)} hoàn toàn không bằng 0. Giá trị nhỏ nhất tuyệt đối là ${I(R`\tfrac{\pi}{3} - \sqrt3`)}, tại ${I(R`x = \tfrac{\pi}{3}`)}. Các cột là ba độ cao đó.</p>
      <p>Không cần bảng xét dấu: chỉ cần các giá trị. Quên một đầu mút là lỗi kinh điển.</p>`,
    cam: { target: [SC.cand + 0.2, 1.5, 0], az: -10, el: 8, dist: 26 }, lit: 'candidates', look: {}, scene: 'cand',
    fig: "Ba điểm ứng viên",
  },
  {
    kicker: '5.6', title: "Độ lồi lõm", sub: "đồ thị cong về phía nào",
    body: `
      <p class="lede">${I('f')} <b>lồi lên</b> (đồ thị nằm phía trên các tiếp tuyến) ở nơi ${I(R`f'`)} đồng biến: các hệ số góc tăng dần. Nó <b>lõm xuống</b> ở nơi ${I(R`f'`)} nghịch biến. Vì vậy dấu của ${I(R`f''`)} quyết định điều này.</p>
      ${D(R`f''(x) = 6x - 12\ \begin{cases} < 0, & x < 2 \\ > 0, & x > 2 \end{cases}`)}
      <p>nên ${I('f')} lõm xuống trên ${I(R`(-\infty, 2)`)} và lồi lên trên ${I(R`(2, \infty)`)}.</p>
      <p>Một <b>điểm uốn</b> là nơi ${I('f')} liên tục và chiều lõm đổi hướng: ở đây là ${I(`(${M.INFL[0]}, ${M.INFL[1]})`)}. Khoảng tô màu giữa đường cong và tiếp tuyến đổi phía khi đi qua điểm đó.</p>
      <p>Chỉ riêng ${I(R`f''(c) = 0`)} là chưa đủ. Với ${I("y = x^4")}, ${I(R`y''(0) = 0`)}, nhưng ${I(R`y'' = 12x^2 \ge 0`)} ở cả hai phía: lồi lên suốt, không có điểm uốn. Cũng như với cực trị, hãy tìm <b>sự đổi dấu</b>.</p>`,
    cam: { target: [SC.conc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'concNow', look: {}, scene: 'conc',
    fig: "Lõm xuống, rồi lõm lên",
  },
  {
    kicker: '5.7', title: "Phép thử đạo hàm bậc hai", sub: "hình mũ hay hình chén",
    body: `
      <p class="lede">Nơi ${I(R`f'(c) = 0`)}, độ cong quyết định: nếu ${I(R`f''(c) < 0`)} thì đồ thị có dạng chỏm (∩) và ${I('f(c)')} là cực đại tương đối; nếu ${I(R`f''(c) > 0`)} thì có dạng chén (∪) và là cực tiểu tương đối.</p>
      ${D(R`\begin{aligned} f''(1) &= ${M.d2f(1)} < 0 &&\Rightarrow \text{max} \\ f''(3) &= ${M.d2f(3)} > 0 &&\Rightarrow \text{min} \end{aligned}`)}
      <p>nên ${I(`f(1) = ${M.f(1)}`)} là cực đại tương đối và ${I(`f(3) = ${M.f(3)}`)} là cực tiểu tương đối.</p>
      <p>Parabol đỏ có cùng độ cao, hệ số góc và đạo hàm cấp hai với điểm này. Nó mở xuống ở nơi ${I(R`f'' < 0`)}, mở lên ở nơi ${I(R`f'' > 0`)}, và nằm áp sát trên đỉnh.</p>
      <p>Nếu ${I(R`f''(c) = 0`)} thì phép thử không cho kết luận. Với ${I('g')} ở trang 5.4, ${I(R`g''(0) = 0`)} và ${I("x = 0")} không phải là cực trị, nhưng ${I('x^4')} có ${I(R`y''(0) = 0`)} và một cực tiểu. Hãy quay về phép thử đạo hàm cấp một.</p>
      <p>Nếu một hàm liên tục chỉ có một điểm tới hạn trên một khoảng và đó là cực trị tương đối, thì nó cũng là cực trị tuyệt đối trên khoảng đó. Bài toán tối ưu hóa dùng điều này.</p>`,
    cam: { target: [SC.sdt, 3.1, 0], az: 6, el: 5, dist: 25 }, lit: 'sdtNow', look: {}, scene: 'sdt',
    fig: "Parabol tương ứng",
  },
  {
    kicker: '5.8', title: "Phác họa f, f′ và f″", sub: "một bảng, ba đồ thị",
    body: `
      <p class="lede">Mỗi đồ thị là hệ số góc của đồ thị ngay phía trên nó. Đặt dấu của chúng vào một bảng và hình dạng của ${I('f')} sẽ hiện ra.</p>
      <table class="data">
        <tr><th></th><th>${I(R`f'`)}</th><th>${I(R`f''`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>+</td><td>−</td><td>đi lên, lõm xuống</td></tr>
        <tr><td>${I("1 < x < 2")}</td><td>−</td><td>−</td><td>đi xuống, lõm xuống</td></tr>
        <tr><td>${I("2 < x < 3")}</td><td>−</td><td>+</td><td>đi xuống, lồi lên</td></tr>
        <tr><td>${I("x > 3")}</td><td>+</td><td>+</td><td>đi lên, lồi lên</td></tr>
      </table>
      <p>Hãy gióng các đặc điểm theo cột:</p>
      <ul class="rules">
        <li>không điểm của ${I(R`f'`)} có đổi dấu ↔ cực trị của ${I('f')}</li>
        <li>cực trị của ${I(R`f'`)} (không điểm của ${I(R`f''`)} có đổi dấu) ↔ điểm uốn của ${I('f')}</li>
        <li>${I(R`f'`)} dương ↔ ${I('f')} đi lên; ${I(R`f'`)} đi lên ↔ ${I('f')} lồi lên</li>
      </ul>
      <p>Phác họa ${I(R`f'`)} từ ${I('f')}: đánh dấu nơi ${I('f')} nằm ngang (các không điểm), rồi nơi nó dốc nhất (các đỉnh và đáy của ${I(R`f'`)}).</p>`,
    cam: { target: [SC.stack, 6.9, 0], az: 0, el: 3, dist: 48 }, lit: 'stackD', look: {}, scene: 'stack',
    fig: "f, f′ và f″",
  },
  {
    kicker: '5.9', title: "Đọc f từ f′", sub: "khi bạn chỉ có đạo hàm",
    body: `
      <p class="lede">Câu hỏi AP thường chỉ cho đồ thị của đạo hàm. Mọi điều về nơi ${I('p')} tăng và uốn đều đọc được từ đó; chỉ có độ cao của ${I('p')} cần thêm một giá trị, ở đây là ${I(`p(0) = ${M.P0}`)}.</p>
      ${D(R`p'(x) = \tfrac14\,x(x - 3)^2`)}
      <ul class="rules">
        <li>${I(R`p' < 0`)} với ${I("x < 0")} và ${I(R`p' > 0`)} sau đó, trừ ${I(R`p'(3) = 0`)}: ${I('p')} giảm rồi tăng.</li>
        <li>Tại ${I("x = 0")}, ${I(R`p'`)} đổi từ − sang +: cực tiểu tương đối.</li>
        <li>Tại ${I("x = 3")}, ${I(R`p'`)} chạm 0 mà không cắt: không có cực trị.</li>
        <li>${I(R`p'`)} tăng trên ${I(R`(-\infty, 1)`)} và ${I(R`(3, \infty)`)}: ${I('p')} lồi lên ở đó, lõm xuống trên ${I('(1, 3)')}.</li>
        <li>${I(R`p'`)} có cực đại tại ${I("x = 1")} và cực tiểu tại ${I("x = 3")}: ${I('p')} có điểm uốn tại cả hai.</li>
      </ul>
      <p>Vậy điểm phẳng tại ${I("x = 3")} không phải là đỉnh mà là điểm uốn có tiếp tuyến nằm ngang. Tiếp tuyến đỏ trên ${I('p')} luôn có hệ số góc bằng giá trị mà chấm đỏ trên ${I(R`p'`)} cho thấy.</p>`,
    cam: { target: [SC.read, 4.8, 0], az: 6, el: 4, dist: 34 }, lit: 'readKey', look: {}, scene: 'read',
    fig: "Cho p′, tìm p",
  },
  {
    kicker: '5.10', title: "Giới thiệu về tối ưu hóa", sub: "một đại lượng cần làm lớn nhất",
    body: `
      <p class="lede">Bài toán tối ưu hóa hỏi giá trị lớn nhất hoặc nhỏ nhất của một đại lượng. Hãy viết nó thành hàm một biến, tìm miền xác định của biến đó, rồi dùng phép thử các điểm ứng viên.</p>
      <p>Một người nông dân có ${M.FENCE} m hàng rào để rào một hình chữ nhật dọc bờ sông; phía bờ sông không cần rào. Gọi hai cạnh vuông góc với bờ sông là ${I('x')}. Cạnh đối diện bờ sông được phần còn lại, ${I(R`${M.FENCE} - 2x`)}:</p>
      ${D(R`A(x) = x(${M.FENCE} - 2x) = ${M.FENCE}x - 2x^2`)}
      <p>với ${I(R`0 \le x \le ${M.FENCE / 2}`)}. Khi đó</p>
      ${D(R`A'(x) = ${M.FENCE} - 4x = 0 \implies x = ${M.FX}`)}
      <table class="data">
        <tr><th>${I('x')} (m)</th><td>0</td><td>${M.FX}</td><td>${M.FENCE / 2}</td></tr>
        <tr><th>${I('A')} (m²)</th><td>0</td><td>${M.FAREA}</td><td>0</td></tr>
      </table>
      <p>Thửa ruộng lớn nhất là ${M.FX} m nhân ${M.FENCE - 2 * M.FX} m, tức ${M.FAREA} m². Hãy để ý cạnh dọc bờ sông dài gấp đôi các cạnh kia. Thửa ruộng và chấm trên đồ thị chuyển động cùng nhau.</p>`,
    cam: { target: [SC.fence, 1.4, 0.4], az: -6, el: 26, dist: 31 }, lit: 'field', look: {}, scene: 'fence',
    fig: `${M.FENCE} m hàng rào`,
  },
  {
    kicker: '5.11', title: "Giải bài toán tối ưu hóa", sub: "hộp không nắp",
    body: `
      <p class="lede">Một tấm bìa hình vuông cạnh ${M.SHEET} cm bị cắt đi một hình vuông cạnh ${I('x')} ở mỗi góc, rồi các cạnh được gấp lên thành một chiếc hộp không nắp. ${I('x')} nào chứa được nhiều nhất?</p>
      <p>Đáy có cạnh ${I(R`${M.SHEET} - 2x`)} và chiều cao là ${I('x')}, nên</p>
      ${D(R`V(x) = x(${M.SHEET} - 2x)^2, \quad 0 \le x \le ${M.SHEET / 2}`)}
      <p>Theo quy tắc tích và quy tắc dây chuyền,</p>
      ${D(R`\begin{aligned} V'(x) &= (${M.SHEET} - 2x)^2 - 4x(${M.SHEET} - 2x) \\ &= (${M.SHEET} - 2x)(${M.SHEET} - 6x) \end{aligned}`)}
      <p>${I(R`V' = 0`)} tại ${I(`x = ${M.BX}`)} và ${I(`x = ${M.SHEET / 2}`)}, là một đầu mút. Các điểm ứng viên:</p>
      <table class="data">
        <tr><th>${I('x')} (cm)</th><td>0</td><td>${M.BX}</td><td>${M.SHEET / 2}</td></tr>
        <tr><th>${I('V')} (cm³)</th><td>0</td><td>${M.BVOL}</td><td>0</td></tr>
      </table>
      <p>Chiếc hộp lớn nhất: sâu ${M.BX} cm, đáy vuông cạnh ${M.SHEET - 2 * M.BX} cm, thể tích ${M.BVOL} cm³. Để kiểm tra, ${I(R`V' > 0`)} trước ${I(`x = ${M.BX}`)} và ${I(R`V' < 0`)} sau đó, nên đây là cực đại tương đối duy nhất và do đó là cực đại tuyệt đối.</p>
      <p>Quá nông thì hộp chỉ như cái khay; quá sâu thì đáy biến mất.</p>`,
    cam: { target: [SC.box, 2.6, -0.8], az: -18, el: 20, dist: 31 }, lit: 'box', look: {}, scene: 'box',
    fig: "Hộp không nắp lớn nhất",
  },
  {
    kicker: '5.12', title: "Quan hệ ẩn", sub: "tiếp tuyến và cực trị khi không có y = f(x)",
    body: `
      <p class="lede">Một đường cong như ${I(R`x^2 - xy + y^2 = ${M.K}`)} không phải là đồ thị của hàm số nào, nhưng đạo hàm ẩn vẫn cho hệ số góc của nó, và hệ số góc vẫn giúp tìm các điểm có tiếp tuyến nằm ngang và thẳng đứng.</p>
      ${D(R`2x - y - xy' + 2yy' = 0`)}
      ${D(R`\frac{dy}{dx} = \frac{y - 2x}{2y - x}`)}
      <p><b>Tiếp tuyến nằm ngang</b>: tử số bằng 0, nên ${I("y = 2x")}. Thay vào, ${I(R`x^2 - 2x^2 + 4x^2 = 3`)}, nên ${I(R`x = \pm 1`)}: (1, 2) và (−1, −2).</p>
      <p><b>Tiếp tuyến thẳng đứng</b>: mẫu số bằng 0 (và tử số khác 0), nên ${I("x = 2y")}: ${I(R`y = \pm1`)}, tại (2, 1) và (−2, −1).</p>
      <p>(1, 2) có phải là điểm cao nhất không? Hãy lấy đạo hàm ${I(R`\frac{dy}{dx}`)} lần nữa bằng quy tắc thương. Tại (1, 2) cả ${I(R`y'`)} và ${I("y - 2x")} đều bằng 0, nên chỉ còn một số hạng:</p>
      ${D(R`\frac{d^2y}{dx^2} = \frac{(y' - 2)(2y - x)}{(2y - x)^2}`)}
      ${D(R`= \frac{(0 - 2)(4 - 1)}{(4 - 1)^2} = ${M.d2yTop < 0 ? '-' : ''}\tfrac{${Math.round(Math.abs(M.d2yTop) * 3)}}{3}`)}
      <p>Một chỏm (∩): ${I('y')} có cực đại tương đối bằng 2 tại đó, theo phép thử đạo hàm cấp hai, trên một đường cong.</p>`,
    cam: { target: [SC.impl, 0, 0], az: -6, el: 5, dist: 27 }, lit: 'implNow', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3",
  },
];

const at = (fn, x) => `${f2(fn(x))}`;
const now = (name, x, fn, dfn) => [[name, f2(x)], ['height', at(fn, x)], ['slope', at(dfn, x)]];
export const PLATES = {
  stackF: { text: `Hàm số f(x) = x³ − 6x² + 9x + 1. Đồ thị đi lên đến cực đại tương đối (${M.MAX[0]}, ${M.MAX[1]}), đi xuống đến cực tiểu tương đối (${M.MIN[0]}, ${M.MIN[1]}), và đổi chiều lõm tại (${M.INFL[0]}, ${M.INFL[1]}).`, facts: s => now('x', M.stackX(s.c), M.f, M.df) },
  stackD: { text: "f′ là hệ số góc của f. Nó bằng 0 ở nơi f nằm ngang (x = 1, 3), dương ở nơi f đi lên và âm ở nơi f đi xuống. Điểm thấp nhất của nó, tại x = 2, là nơi f giảm nhanh nhất: điểm uốn.", facts: s => [['x', f2(M.stackX(s.c))], ['f′(x)', at(M.df, M.stackX(s.c))], ["vậy f", M.df(M.stackX(s.c)) > 0 ? 'increasing' : 'decreasing']] },
  stackDD: { text: "f″ là hệ số góc của f′. Âm ở bên trái x = 2, nơi f lõm xuống; dương ở bên phải, f lõm lên.", facts: s => [['x', f2(M.stackX(s.c))], ['f″(x)', at(M.d2f, M.stackX(s.c))], ["vậy f", M.d2f(M.stackX(s.c)) > 0 ? "lõm lên" : "lõm xuống"]] },
  stackNow: { text: "Cùng một giá trị x trên cả ba đồ thị. Tiếp tuyến màu đỏ của f có hệ số góc bằng độ cao của chấm trên f′; tiếp tuyến màu xanh của f′ có hệ số góc bằng độ cao của chấm trên f″.", facts: s => { const x = M.stackX(s.c); return [['x', f2(x)], ['f(x)', at(M.f, x)], ['f′(x)', at(M.df, x)], ['f″(x)', at(M.d2f, x)]]; } },
  mvtF: { text: "f là đa thức nên liên tục trên [0, 4] và khả vi trên (0, 4): định lí giá trị trung bình áp dụng được.", facts: () => [['f(0)', `${M.f(0)}`], ['f(4)', `${M.f(4)}`]] },
  secant: { text: `Cát tuyến nối hai đầu mút của khoảng. Hệ số góc của nó là tốc độ thay đổi trung bình, (${M.f(M.MB)} − ${M.f(M.MA)})/(${M.MB} − ${M.MA}) = ${M.MS}.`, facts: () => [["tốc độ thay đổi trung bình", `${M.MS}`]] },
  mvtC: { text: "Tại hai điểm này tốc độ tức thời bằng tốc độ trung bình: f′(c) = 1. Định lí đảm bảo có ít nhất một điểm; hàm f này có hai điểm.", facts: () => M.MC.map((c, i) => [`c${i + 1}`, `${f2(c, 3)}: f′ = ${f2(M.df(c), 3)}`]) },
  rolle: { text: "Định lí Rolle: f(0) = f(3) = 1, nên ở đâu đó trong (0, 3) tiếp tuyến nằm ngang. Đó là tại x = 1, đỉnh của đồ thị.", facts: () => [['f(0) = f(3)', `${M.f(0)}`], ['f′(1)', `${M.df(1)}`]] },
  mvtTan: { text: "Tiếp tuyến trượt dọc theo khoảng. Hệ số góc của nó tăng rồi giảm; hai lần nó bằng hệ số góc của cát tuyến, và tại đó nó song song với đường màu xanh.", facts: s => { const x = M.mvtX(s.c); return [['x', f2(x)], ['f′(x)', f2(M.df(x))], ["hệ số góc cát tuyến", `${M.MS}`]]; } },
  interval: { text: `Trên đoạn [${M.EA}, ${M.EB}], f liên tục, nên định lí giá trị cực trị đảm bảo có giá trị lớn nhất và nhỏ nhất tuyệt đối. Chúng nằm trong số các đầu mút và các điểm tới hạn.`, facts: () => M.ECAND.map(([x, y]) => [`f(${x})`, g(y)]) },
  outside: { text: "Ngoài khoảng này f vẫn tiếp tục: tăng không giới hạn về bên phải và giảm không giới hạn về bên trái, nên trên toàn bộ tập số thực nó không có giá trị lớn nhất hay nhỏ nhất tuyệt đối.", facts: () => [['f(−0.5)', g(M.f(-0.5))], ['f(4.5)', g(M.f(4.5))]] },
  crit: { text: "Điểm tới hạn: nơi f′ = 0 (hoặc f′ không xác định) bên trong miền xác định. Ở đây f′ = 3(x − 1)(x − 3), bằng 0 tại 1 và 3. Cả hai đều là cực trị địa phương; trên khoảng này chúng cũng là cực trị tuyệt đối.", facts: () => [['f′(1)', `${M.df(1)}`], ['f(1)', `${M.f(1)}`], ['f′(3)', `${M.df(3)}`], ['f(3)', `${M.f(3)}`]] },
  level: { text: "Một đường nằm ngang hạ xuống qua khoảng. Độ cao đầu tiên nó gặp đồ thị là giá trị lớn nhất tuyệt đối; độ cao cuối cùng là giá trị nhỏ nhất tuyệt đối.", facts: s => { const y = M.evtY(s.c); return [["đường thẳng tại y", f2(y)], ["cắt đồ thị", y <= M.f(M.C1) && y >= M.f(M.C2) ? 'yes' : 'no']]; } },
  incr: { text: "Nơi f′ > 0 (miền màu xanh phía trên trục), f đồng biến (đường cong màu xanh).", facts: () => [['f′(0)', `${M.df(0)}`], ['f′(4)', `${M.df(4)}`]] },
  decr: { text: "Nơi f′ < 0 (miền màu đỏ phía dưới trục), f nghịch biến (đường cong màu đỏ).", facts: () => [['f′(2)', `${M.df(2)}`]] },
  incD: { text: "f′(x) = 3(x − 1)(x − 3) bằng 0 tại 1 và 3, và chỉ có thể đổi dấu ở đó. Mỗi khoảng chỉ cần thử một giá trị là xác định được dấu.", facts: s => [['x', f2(M.incX(s.c))], ['f′(x)', at(M.df, M.incX(s.c))]] },
  incNow: { text: "Tiếp tuyến của f và chấm trên f′ có cùng x. Tiếp tuyến hướng lên thì chấm nằm trên trục; tiếp tuyến hướng xuống thì chấm nằm dưới trục.", facts: s => { const x = M.incX(s.c), d = M.df(x); return [['x', f2(x)], ['f′(x)', f2(d)], ["f là", d > 0 ? 'increasing' : 'decreasing']]; } },
  fdtG: { text: "g(x) = (x⁴ − 4x³)/9. Màu đỏ khi nghịch biến, màu xanh khi đồng biến. Nó có hai điểm phẳng nhưng chỉ có một cực trị.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  fdtD: { text: "g′(x) = 4x²(x − 3)/9. Thừa số x² không bao giờ đổi dấu, nên g′ chạm 0 tại 0 rồi vẫn âm; thừa số (x − 3) đổi dấu tại 3.", facts: s => [['x', f2(M.fdtX(s.c))], ['g′(x)', at(M.dg, M.fdtX(s.c))]] },
  shelf: { text: "Tại x = 0 tiếp tuyến nằm ngang, nhưng g′ âm ở cả hai phía: g vẫn tiếp tục giảm qua một bậc phẳng. Đây là điểm tới hạn, không phải cực trị.", facts: () => [['g′(−1)', g(M.dg(-1))], ['g′(0)', '0'], ['g′(1)', g(M.dg(1))]] },
  fdtMin: { text: "Tại x = 3, g′ đổi từ âm sang dương: g ngừng giảm và bắt đầu tăng. Đó là cực tiểu địa phương, g(3) = −3.", facts: () => [['g′(2)', g(M.dg(2))], ['g′(3)', '0'], ['g′(4)', g(M.dg(4))], ['g(3)', g(M.g(3))]] },
  fdtNow: { text: "Tiếp tuyến của g và chấm trên g′ có cùng x.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  candH: { text: "h(x) = x − 2 sin x trên [0, π]: nó giảm xuống rồi tăng lên. Liên tục trên một đoạn đóng, nên các cực trị tuyệt đối của nó tồn tại.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  candidates: { text: "Ba ứng viên: các đầu mút 0 và π, và điểm tới hạn π/3 nơi h′ = 0. So sánh các độ cao; giá trị lớn nhất và nhỏ nhất sẽ thắng.", facts: () => [['h(0)', f2(M.h(0), 3)], ['h(π/3)', f2(hmin, 3)], ['h(π)', f2(M.h(Math.PI), 3)]] },
  candNow: { text: "Tiếp tuyến chỉ nằm ngang tại π/3. Ở đầu mút bên phải nó vẫn đang dốc lên mạnh, nhưng giá trị lớn nhất lại nằm ở đó.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  concF: { text: "Màu đỏ nơi f lõm xuống (f″ < 0), màu xanh nơi f lõm lên (f″ > 0).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ['concave', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  inflect: { text: `Tại (${M.INFL[0]}, ${M.INFL[1]}) f″ đổi dấu, nên chiều lõm đổi hướng. Đây cũng là nơi f′ nhỏ nhất: f giảm nhanh nhất ở đây.`, facts: () => [['f″(2)', `${M.d2f(2)}`], ['f′(2)', `${M.df(2)}`]] },
  concD: { text: "f″(x) = 6x − 12: âm ở bên trái 2, dương ở bên phải.", facts: s => [['x', f2(M.concX(s.c))], ['f″(x)', at(M.d2f, M.concX(s.c))]] },
  concNow: { text: "Phần tô bóng nằm giữa đường cong và tiếp tuyến của nó. Khi lõm lên, đường cong nằm trên tiếp tuyến (xanh); khi lõm xuống, nằm dưới (đỏ).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ["đường cong", M.d2f(x) > 0 ? "nằm trên tiếp tuyến" : "nằm dưới tiếp tuyến"]]; } },
  sdtF: { text: "f có các điểm tới hạn tại 1 và 3, nơi f′ = 0. Phép thử đạo hàm bậc hai quyết định từng điểm chỉ dựa vào độ cong.", facts: () => [['f″(1)', `${M.d2f(1)}`], ['f″(3)', `${M.d2f(3)}`]] },
  sdtCrit: { text: "Tại x = 1, f″ < 0: hình chóp úp, nên là cực đại địa phương. Tại x = 3, f″ > 0: hình chén, là cực tiểu địa phương.", facts: () => [['f(1)', `${M.f(1)} (max)`], ['f(3)', `${M.f(3)} (min)`]] },
  sdtNow: { text: "Parabol màu đỏ có cùng độ cao, hệ số góc và đạo hàm bậc hai với f tại chấm: q(x) = f(a) + f′(a)(x − a) + ½f″(a)(x − a)². Chiều mở của nó là dấu của f″.", facts: s => { const x = M.sdtX(s.c); return [['a', f2(x)], ['f′(a)', at(M.df, x)], ['f″(a)', at(M.d2f, x)], ['opens', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  readD: { text: "Đồ thị của p′(x) = x(x − 3)²/4. Dưới trục thì p giảm; trên trục thì p tăng. Nơi p′ đi lên, p lõm lên; nơi p′ đi xuống, p lõm xuống.", facts: s => [['x', f2(M.readX(s.c))], ['p′(x)', at(M.dp, M.readX(s.c))]] },
  readF: { text: "p được vẽ từ trái sang phải, luôn đi theo hệ số góc mà p′ cho và bắt đầu từ p(0) = 1. Mọi chỗ ngoặt và chỗ uốn đều do p′ quyết định.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  readKey: { text: "x = 0: p′ đổi từ − sang +, p có cực tiểu địa phương. x = 1: p′ đạt đỉnh, nên p chuyển từ lõm lên sang lõm xuống. x = 3: p′ giảm xuống 0 rồi tăng lên, nên p có một điểm uốn phẳng, không phải cực trị.", facts: () => [['p′(0)', '0'], ['p′(1)', f2(M.dp(1))], ['p′(3)', '0'], ["p″(1), p″(3)", '0, 0']] },
  readNow: { text: "Chấm trên p′ và tiếp tuyến của p có cùng x: độ cao của cái này là hệ số góc của cái kia.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  river: { text: "Con sông chắn một cạnh, nên chỉ ba cạnh cần hàng rào.", facts: () => [['fence', `${M.FENCE} m`]] },
  field: { text: `Hai cạnh dài x và một cạnh dài ${M.FENCE} − 2x. Diện tích x(${M.FENCE} − 2x) bằng 0 ở cả hai giá trị biên của x và lớn nhất ở giữa.`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ["phía bên kia", `${f2(M.FENCE - 2 * x, 1)} m`], ['area', `${f2(M.area(x), 0)} m²`]]; } },
  fence: { text: `Dù ${M.FENCE} m được chia thế nào, 2x + (${M.FENCE} − 2x) = ${M.FENCE}. Ràng buộc đó biến hai ẩn thành một.`, facts: s => { const x = M.fenceX(s.c); return [['sides', `2 × ${f2(x, 1)} m`], ['front', `${f2(M.FENCE - 2 * x, 1)} m`]]; } },
  areaGraph: { text: `A(x) = ${M.FENCE}x − 2x² là một parabol quay xuống. Tiếp tuyến của nó nằm ngang tại x = ${M.FX}, ở đỉnh: ${M.FAREA} m².`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ['A(x)', `${f2(M.area(x), 0)} m²`], ["A′(x)", `${f2(M.darea(x), 1)} m²/m`]]; } },
  sheet: { text: `Tấm bìa ${M.SHEET} cm với một hình vuông cạnh x màu đỏ cắt ở mỗi góc. Phần còn lại được gấp lên: x trở thành chiều cao, ${M.SHEET} − 2x là cạnh đáy.`, facts: s => [['x', `${f2(M.boxX(s.c), 2)} cm`]] },
  box: { text: "Cái hộp: đáy (30 − 2x) nhân (30 − 2x), chiều cao x. Hộp nông có đáy lớn và chiều cao nhỏ; hộp sâu thì ngược lại.", facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['base', `${f2(M.SHEET - 2 * x)} cm`], ['volume', `${f2(M.vol(x), 0)} cm³`]]; } },
  volGraph: { text: `V(x) = x(30 − 2x)². Tiếp tuyến của nó nằm ngang tại x = ${M.BX} (cực đại, ${M.BVOL} cm³) và lần nữa tại x = 15, nơi hộp không còn đáy.`, facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['V(x)', `${f2(M.vol(x), 0)} cm³`], ['V′(x)', `${f2(M.dvol(x), 1)} cm³/cm`]]; } },
  implC: { text: "x² − xy + y² = 3, một ellipse nghiêng. Không có một hàm y = f(x) nào vẽ được nó, nhưng đạo hàm ẩn cho ta hệ số góc tại mọi điểm.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)); return [['point', `(${f2(x)}, ${f2(y)})`], ["x² − xy + y²", f2(M.F(x, y))]]; } },
  implH: { text: "Tiếp tuyến nằm ngang khi dy/dx = 0: y − 2x = 0. Đường thẳng y = 2x cắt đường cong tại (1, 2), điểm cao nhất, và (−1, −2), điểm thấp nhất.", facts: () => [["tại (1, 2)", "dy/dx = 0"], ['d²y/dx²', "−2/3: cực đại"]] },
  implV: { text: "Tiếp tuyến thẳng đứng khi mẫu số 2y − x = 0 (và tử số khác 0): đường thẳng x = 2y cắt đường cong tại (2, 1) và (−2, −1), điểm ngoài cùng bên phải và bên trái.", facts: () => [["tại (2, 1)", "dy/dx không xác định"], ["tử số y − 2x", `${M.VR[1] - 2 * M.VR[0]}`]] },
  implNow: { text: "Một điểm chạy quanh đường cong cùng với tiếp tuyến của nó. Hệ số góc (y − 2x)/(2y − x) bằng 0 ở đỉnh và đáy, và tăng vô hạn ở hai bên.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)), d = 2 * y - x; return [['point', `(${f2(x)}, ${f2(y)})`], ['dy/dx', Math.abs(d) < 0.02 ? 'vertical' : f2(M.slope(x, y))]]; } },
};
