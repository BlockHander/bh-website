// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole unit is AP Calculus BC only.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const T = s => tex(s), ti = s => tex.inline(s);
let HARM10 = 1; for (let s = 1; s <= 10; s += 1 / ++HARM10);   // the first n with Hₙ > 10

export const PAGES = [
  {
    kicker: "Chương 10", title: "Chuỗi vô hạn", sub: "cộng mãi mãi, mà vẫn đạt tới một giá trị",
    body: `
      <p class="lede">Chuỗi vô hạn là tổng của vô số số hạng. Nó vẫn có thể có tổng hữu hạn: khi các tổng riêng liên tiếp tiến về một số, số đó chính là tổng của chuỗi.</p>
      <p>Tòa tháp xếp các tấm ${M.GA}, 2, 4/3, 8/9, …, mỗi tấm cao bằng hai phần ba tấm bên dưới. Không có tấm cuối cùng, nhưng chồng tấm không bao giờ đạt đến ${M.GSUM}, và tiến gần ${M.GSUM} tùy ý.</p>
      <p>Chương này hỏi khi nào một tổng vô hạn tồn tại (các tiêu chuẩn hội tụ), tổng riêng lệch khỏi nó bao nhiêu (cận sai số), rồi đảo ngược ý tưởng: các hàm như e<sup><i>x</i></sup> và sin <i>x</i> được viết thành chuỗi lũy thừa, những đa thức không bao giờ kết thúc.</p>
      <p>Cả đơn vị kiến thức này chỉ dành cho AP Calculus BC.</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "Một tháp các số hạng, nằm dưới tổng của chúng",
  },
  {
    kicker: '10.1', title: "Chuỗi hội tụ và chuỗi phân kì", sub: "tổng chính là một giới hạn",
    body: `
      <p class="lede"><b>Tổng riêng</b> thứ <i>n</i> <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i> là một tổng thông thường. Chuỗi ${ti(String.raw`\sum a_n`)} <b>hội tụ</b> về <i>S</i> nếu ${ti(String.raw`\lim_{n\to\infty} S_n = S`)}; nếu các tổng riêng không có giới hạn hữu hạn, chuỗi <b>phân kì</b>.</p>
      <p>Xét ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)}. Mỗi số hạng tách thành ${ti(String.raw`\frac1n - \frac1{n+1}`)}, nên phần giữa của mọi tổng riêng triệt tiêu:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>Vậy <i>S</i><sub>4</sub> = ${f(M.teleS(4))}, <i>S</i><sub>99</sub> = ${f(M.teleS(99))}, và <i>S<sub>n</sub></i> → ${M.TELE_SUM}: chuỗi hội tụ về ${M.TELE_SUM}.</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} có các tổng riêng 1, 0, 1, 0, …, không bao giờ ổn định: nó phân kì. ${ti(String.raw`\sum n`)} cũng vậy, các tổng riêng của nó tăng không giới hạn.</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "Các tổng riêng tăng dần đến 1",
  },
  {
    kicker: '10.2', title: "Chuỗi hình học", sub: "lần nào cũng cùng một công bội",
    body: `
      <p class="lede"><b>Chuỗi cấp số nhân</b> nhân với cùng một công bội <i>r</i> từ mỗi số hạng sang số hạng kế tiếp: <i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯. Nó hội tụ khi và chỉ khi |<i>r</i>| &lt; 1, và khi đó</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>Lí do: ${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)}, và <i>r<sup>N</sup></i> → 0 chỉ khi |<i>r</i>| &lt; 1. Khi |<i>r</i>| ≥ 1, các số hạng không giảm về 0, và chuỗi phân kì.</p>
      <p>Tòa tháp là ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}: <i>a</i> = ${M.GA}, <i>r</i> = 2/3, nên tổng là ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}.</p>
      <table class="data">
        <tr><th><i>N</i> tấm</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> luôn là số hạng <b>đầu tiên</b>. ${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} bắt đầu từ 2, nên tổng của nó là ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}.</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "Kiểm tra số hạng thứ n", sub: "các số hạng không nhỏ dần",
    body: `
      <p class="lede">Nếu các số hạng của một chuỗi không tiến về 0, chuỗi phân kì: nếu ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} hoặc giới hạn không tồn tại, thì ${ti(String.raw`\sum a_n`)} phân kì.</p>
      <p>Lí do: nếu các tổng riêng hội tụ về <i>S</i>, thì ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}.</p>
      <p>Xét ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)}. Các số hạng của nó tiến về ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)}, nên nó phân kì. Trong hình, mỗi số hạng mới thêm gần ½ (các thanh xanh ổn định ở mức đó), và các tổng riêng tăng theo một đường dốc thẳng: <i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}, không có trần.</p>
      <p>Tiêu chuẩn này chỉ chứng minh được <b>sự phân kì</b>. Nếu <i>a<sub>n</sub></i> → 0 thì nó không kết luận được gì: 1/<i>n</i> → 0, nhưng ${ti(String.raw`\sum \frac1n`)} phân kì (10.5), trong khi 1/<i>n</i>² → 0 và ${ti(String.raw`\sum \frac1{n^2}`)} hội tụ. Hãy dùng nó trước, như một bước kiểm tra nhanh, rồi mới chuyển sang tiêu chuẩn khác.</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "Các số hạng dần ổn định ở ½",
  },
  {
    kicker: '10.4', title: "Kiểm định tích phân", sub: "một chuỗi và một diện tích",
    body: `
      <p class="lede">Nếu <i>f</i> dương, liên tục và giảm với <i>x</i> ≥ 1, và <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>), thì ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} và ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} cùng hội tụ hoặc cùng phân kì.</p>
      <p>Vẽ số hạng thứ <i>n</i> thành một thanh có chiều rộng 1 trên [<i>n</i> − 1, <i>n</i>]. Vì <i>f</i> giảm, các thanh 2, 3, 4, … nằm dưới đường cong kể từ 1, nên một diện tích hữu hạn chứa được tất cả; còn một diện tích vô hạn thì quá lớn đối với chúng.</p>
      <p>Xét ${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)}. Trên [1, ∞), <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) dương, liên tục và giảm, và</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>Tích phân hữu hạn, nên chuỗi hội tụ. Tích phân <b>không phải</b> là tổng: các thanh chỉ kẹp tổng giữa ${ti(String.raw`\frac{\pi}{4}`)} và ${ti(String.raw`\frac12 + \frac{\pi}{4}`)}, tức là ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}. (Thực ra <i>S</i> ≈ ${f(M.IT_SUM, 3)}.)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "Các thanh nằm dưới y = 1/(x² + 1)",
  },
  {
    kicker: '10.5', title: "Chuỗi điều hòa và chuỗi p", sub: "hội tụ khi p > 1",
    body: `
      <p class="lede"><b>Chuỗi <i>p</i></b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} hội tụ nếu <i>p</i> &gt; 1 và phân kì nếu <i>p</i> ≤ 1.</p>
      <p>Điều này suy ra từ tiêu chuẩn tích phân: ${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} hữu hạn khi và chỉ khi <i>p</i> &gt; 1.</p>
      <p><b>Chuỗi điều hòa</b> là trường hợp <i>p</i> = 1: ${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} phân kì, dù các số hạng của nó tiến về 0. Các tổng riêng của nó (đỏ) tăng như ln <i>n</i>, chậm đến mức <i>H</i><sub>40</sub> = ${f(M.harmS(40))} và để vượt quá 10 cần ${HARM10.toLocaleString('en-US')} số hạng. Nhưng chúng không bao giờ ngừng tăng.</p>
      <p><i>p</i> = 2 hội tụ (xanh): <i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}, và tổng là ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}.</p>
      <table class="data">
        <tr><th>chuỗi</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>phân kì</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>hội tụ</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>hội tụ</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 và p = 2, bốn mươi số hạng",
  },
  {
    kicker: '10.6', title: "Các kiểm định so sánh", sub: "so với một chuỗi đã biết",
    body: `
      <p class="lede"><b>So sánh trực tiếp.</b> Nếu 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>: khi ${ti(String.raw`\sum b_n`)} hội tụ thì ${ti(String.raw`\sum a_n`)} cũng hội tụ; khi ${ti(String.raw`\sum a_n`)} phân kì thì ${ti(String.raw`\sum b_n`)} cũng phân kì.</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)}, và ${ti(String.raw`\sum \frac{1}{n^2}`)} hội tụ (chuỗi <i>p</i>), nên ${ti(String.raw`\sum \frac{1}{n^2+3}`)} hội tụ: mọi cột đỏ đều nằm trong một cột xanh.</p>
      <p><b>So sánh giới hạn.</b> Nếu <i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0 và ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)} với 0 &lt; <i>L</i> &lt; ∞, thì hai chuỗi cùng hội tụ hoặc cùng phân kì.</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} <b>lớn hơn</b> ${ti(String.raw`\frac1{2^n}`)}, nên so sánh trực tiếp với chuỗi hội tụ ${ti(String.raw`\sum \frac{1}{2^n}`)} không chứng minh được gì. Nhưng</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>là số dương và hữu hạn, nên ${ti(String.raw`\sum \frac{1}{2^n-1}`)} cũng hội tụ. Hãy so sánh với phần trội của các số hạng: một chuỗi cấp số nhân hoặc một chuỗi <i>p</i>.</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) nằm trong 1/n²",
  },
  {
    kicker: '10.7', title: "Kiểm định chuỗi đan dấu", sub: "các dấu đan xen nhau",
    body: `
      <p class="lede">Chuỗi đan dấu ${ti(String.raw`\sum (-1)^{n+1} b_n`)} với <i>b<sub>n</sub></i> &gt; 0 hội tụ nếu <i>b<sub>n</sub></i> giảm dần và ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)}.</p>
      <p>Mỗi bước đi ngược hướng với bước trước và ngắn hơn, nên các tổng riêng dao động qua lại với biên độ thu hẹp dần quanh một số, rồi tiến sát đến số đó.</p>
      <p>Xét chuỗi điều hòa đan dấu 1 − ½ + ⅓ − ¼ + ⋯. Ở đây <i>b<sub>n</sub></i> = 1/<i>n</i> giảm dần về 0, nên chuỗi hội tụ. (Tổng của nó là ln 2 ≈ ${f(M.LN2, 4)}, từ chuỗi của ln(1 + <i>x</i>).)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>Kiểm tra cả ba điều kiện: dấu đan xen, độ lớn giảm dần (chỉ cần từ một <i>n</i> nào đó trở đi), giới hạn bằng 0. Nếu <i>b<sub>n</sub></i> không tiến về 0, đừng dùng tiêu chuẩn này: tiêu chuẩn số hạng thứ <i>n</i> cho biết chuỗi phân kì.</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "Chuỗi zigzag tiến tới ln 2",
  },
  {
    kicker: '10.8', title: "Tiêu chuẩn tỉ số", sub: "so sánh mỗi số hạng với số hạng trước",
    body: `
      <p class="lede">Cho ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}. Nếu <i>L</i> &lt; 1 thì chuỗi hội tụ (tuyệt đối); nếu <i>L</i> &gt; 1 hoặc <i>L</i> = ∞ thì chuỗi phân kì; nếu <i>L</i> = 1 thì tiêu chuẩn không kết luận được.</p>
      <p>Khi <i>L</i> &lt; 1, các số hạng cuối cùng giảm ít nhất nhanh như một cấp số nhân có công bội nhỏ hơn 1.</p>
      <p>Xét ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)}:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1, nên chuỗi hội tụ (tổng của nó là ${f(M.RAT_SUM)}). Các chấm đỏ là các tỉ số ${f(M.ratQ(1), 3)}, ${f(M.ratQ(2), 3)}, ${f(M.ratQ(3), 3)}, …, tiến dần về ⅓, thấp hơn nhiều so với đường xám tại 1.</p>
      <p>Tiêu chuẩn tỉ số phù hợp với giai thừa và lũy thừa như <i>n</i>! và 3<sup><i>n</i></sup>. Nó không dùng được với chuỗi <i>p</i>: ${ti(String.raw`\sum\frac1n`)} và ${ti(String.raw`\sum\frac1{n^2}`)} đều cho <i>L</i> = 1, nhưng một chuỗi phân kì còn chuỗi kia hội tụ.</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "Các tỉ số tiến dần tới ⅓",
  },
  {
    kicker: '10.9', title: "Hội tụ tuyệt đối hay hội tụ có điều kiện", sub: "có dấu và không có dấu",
    body: `
      <p class="lede">${ti(String.raw`\sum a_n`)} <b>hội tụ tuyệt đối</b> nếu ${ti(String.raw`\sum |a_n|`)} hội tụ. Hội tụ tuyệt đối kéo theo hội tụ. Một chuỗi hội tụ nhưng ${ti(String.raw`\sum |a_n|`)} phân kì thì <b>hội tụ có điều kiện</b>.</p>
      <p>Chuỗi điều hòa đan dấu hội tụ (tiêu chuẩn chuỗi đan dấu), nhưng các giá trị tuyệt đối của nó tạo thành chuỗi điều hòa, vốn phân kì: nên nó hội tụ có điều kiện.</p>
      <table class="data">
        <tr><th>sau 30 số hạng</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)} (xanh)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)} (đỏ)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} hội tụ tuyệt đối, vì ${ti(String.raw`\sum 1/n^2`)} hội tụ.</p>
      <p>Vì vậy hãy xét ${ti(String.raw`\sum |a_n|`)} trước. Nếu nó hội tụ: hội tụ tuyệt đối. Nếu không, xét chuỗi có dấu; nếu chuỗi đó hội tụ: hội tụ có điều kiện.</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "Có dấu và không có dấu",
  },
  {
    kicker: '10.10', title: "Cận sai số của chuỗi đan dấu", sub: "sai lệch không vượt quá số hạng kế tiếp",
    body: `
      <p class="lede">Nếu một chuỗi đan dấu thỏa mãn các điều kiện của tiêu chuẩn chuỗi đan dấu, thì dừng sau <i>n</i> số hạng sẽ sai lệch nhiều nhất bằng số hạng đầu tiên bị bỏ đi:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>Tổng luôn nằm giữa hai tổng riêng liên tiếp <i>S<sub>n</sub></i> và <i>S</i><sub><i>n</i>+1</sub> (dải xanh), và hai tổng này cách nhau đúng <i>b</i><sub><i>n</i>+1</sub>.</p>
      <p>Với 1 − ½ + ⅓ − ¼ + ⋯:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)}, và sai số thực là ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)}, nằm trong ${f(M.ERR_BOUND, 1)}. Số hạng tiếp theo, +⅕, là số dương, nên <i>S</i><sub>4</sub> là giá trị ước lượng thiếu.</p>
      <p>Để sai số nằm trong ${M.ERR_TOL}, bạn cần ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)}, nên <i>n</i> = ${M.ERR_NEED} số hạng.</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S nằm giữa S₄ và S₅",
  },
  {
    kicker: '10.11', title: "Đa thức Taylor", sub: "các đạo hàm trùng nhau tại một điểm",
    body: `
      <p class="lede">Đa thức Taylor bậc <i>n</i> của <i>f</i> tại <i>x</i> = <i>a</i> trùng với <i>f</i> và <i>n</i> đạo hàm đầu tiên của nó tại <i>a</i>:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>tức là ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}: hệ số của (<i>x</i> − <i>a</i>)<sup><i>k</i></sup> là đạo hàm cấp <i>k</i> chia cho <i>k</i>!. Tại <i>a</i> = 0 nó còn được gọi là đa thức Maclaurin.</p>
      <p>Xét <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> tại 0. Mọi đạo hàm đều là e<sup><i>x</i></sup>, nên mọi <i>f</i><sup>(<i>k</i>)</sup>(0) = 1:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p>Tại <i>x</i> = 1: <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)}, so với e ≈ ${f(M.TE, 4)}. Trong hình, mỗi bậc mới (màu đỏ) bám sát e<sup><i>x</i></sup> trên một khoảng rộng hơn quanh 0, và sai nhiều nhất ở xa 0.</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "Các đa thức Taylor của eˣ",
  },
  {
    kicker: '10.12', title: "Cận sai số Lagrange", sub: "Pₙ có thể sai lệch tối đa bao nhiêu",
    body: `
      <p class="lede">Nếu |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i> với mọi <i>z</i> nằm giữa <i>a</i> và <i>x</i>, thì</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>Hãy chặn sai số của <i>P</i><sub>3</sub>(1) = 8/3 so với e. Đạo hàm cấp bốn là e<sup><i>z</i></sup>, nhiều nhất là e &lt; ${M.LAG_M} trên [0, 1], nên lấy <i>M</i> = ${M.LAG_M}:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>Sai số thực, e − 8/3 = ${f(M.TE - M.TP, 4)}, nhỏ hơn cận này. Hình phóng đại cả hai trên [0, 1]: sai số thực e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>) (đỏ) luôn nằm dưới ${M.LAG_M}<i>x</i>⁴/4! (xanh).</p>
      <p>Hãy dùng đạo hàm cấp (<i>n</i> + 1) và (<i>n</i> + 1)!, đừng bao giờ dùng cấp <i>n</i>; <i>M</i> phải bao trùm toàn bộ khoảng từ <i>a</i> đến <i>x</i>.</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "Sai số nằm dưới cận của nó",
  },
  {
    kicker: '10.13', title: "Bán kính hội tụ và khoảng hội tụ", sub: "nơi chuỗi lũy thừa hội tụ",
    body: `
      <p class="lede">Chuỗi lũy thừa ${ti(String.raw`\sum c_n (x-a)^n`)} hội tụ khi |<i>x</i> − <i>a</i>| &lt; <i>R</i>, gọi là <b>bán kính hội tụ</b>, và phân kì khi |<i>x</i> − <i>a</i>| &gt; <i>R</i>. Mỗi đầu mút phải được xét riêng.</p>
      <p>Xét ${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}. Tiêu chuẩn tỉ số:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>Giá trị này nhỏ hơn 1 khi |<i>x</i> − 2| &lt; 3, nên <i>R</i> = ${M.IR}: chuỗi hội tụ trên (${M.IA}, ${M.IB}). Bây giờ xét các đầu mút:</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}, điều hòa</td><td>phân kì</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}, đan dấu</td><td>hội tụ</td></tr>
      </table>
      <p>Miền hội tụ là [${M.IA}, ${M.IB}). Bên trong miền này, các tổng riêng dần ổn định về tổng; bên ngoài, chúng chạy ra vô cùng.</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "Hội tụ trên [−1, 5)",
  },
  {
    kicker: '10.14', title: "Chuỗi Taylor và chuỗi Maclaurin", sub: "đa thức không bao giờ kết thúc",
    body: `
      <p class="lede"><b>Chuỗi Taylor</b> của <i>f</i> tại <i>a</i> giữ lại mọi số hạng: ${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}. Tại 0 nó là <b>chuỗi Maclaurin</b>.</p>
      <p>Với sin <i>x</i>, các đạo hàm tại 0 lặp lại 0, 1, 0, −1, nên chỉ còn các lũy thừa lẻ:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>Chuỗi hội tụ với mọi <i>x</i>. Hai số hạng cho sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)}, so với ${f(Math.sin(M.SIN_X), 6)}.</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>mọi <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>mọi <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "Chuỗi Maclaurin của sin x",
  },
  {
    kicker: '10.15', title: "Biểu diễn hàm số bằng chuỗi lũy thừa", sub: "tạo chuỗi mới từ chuỗi cũ",
    body: `
      <p class="lede">Các chuỗi đã biết tạo ra chuỗi mới: thế biến, nhân với lũy thừa của <i>x</i>, hoặc lấy đạo hàm hay tích phân từng số hạng. Bán kính giữ nguyên; các đầu mút có thể thay đổi.</p>
      <p>Với <i>u</i> = −<i>x</i>² trong ${ti(String.raw`\frac{1}{1-u} = \sum u^n`)}:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>Lấy tích phân từ 0 (arctan 0 = 0, nên hằng số bằng 0):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p>Tại <i>x</i> = ½, ba số hạng cho ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)} (arctan ½ = ${f(M.AT_TRUE, 4)}). Lấy đạo hàm ${ti(String.raw`\frac1{1-x}`)} cho ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}.</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "arctan x từ một chuỗi cấp số nhân",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `Mỗi lớp là một số hạng của Σ 3(2/3)ⁿ, cao bằng hai phần ba lớp bên dưới. Chiều cao của chồng sau N lớp là tổng riêng S_N.`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["tấm mới nhất", f(M.geo(N - 1), 3)], ["chiều cao S_N", f(M.geoS(N), 3)], ["phần còn phải lấp đầy", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `Giới hạn của các tổng riêng: a/(1 − r) = 3/(1 − 2/3) = 9. Mỗi lớp lấp một phần ba khoảng trống còn lại, nên khoảng trống co lại 2/3 mỗi lần và không bao giờ khép kín.`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["khoảng trống hiện tại", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `Cũng các tổng riêng đó được vẽ thành đồ thị: S_n theo n. Chúng tăng lên, mỗi bước bằng hai phần ba bước trước, và dần ổn định ở 9.`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `Các số hạng 1/(n(n + 1)) = 1/n − 1/(n + 1): 1/2, 1/6, 1/12, … Chúng giảm về 0 đủ nhanh để tổng hữu hạn.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1): phần giữa của mỗi tổng riêng triệt tiêu. Khi n → ∞ chúng tiến về 1, nên chuỗi hội tụ về 1.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2, không phải 0. Một chuỗi có các số hạng không tiến về 0 thì không thể hội tụ: tiêu chuẩn số hạng thứ n.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `Mỗi tổng riêng lớn hơn tổng trước gần 1/2, nên chúng tăng không giới hạn. Chuỗi phân kì.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `Diện tích dưới đường y = 1/(x² + 1) từ 1 đến b là arctan b − π/4, tiến về π/2 − π/4 = π/4 khi b → ∞. Diện tích hữu hạn: chuỗi hội tụ.`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["diện tích từ 1 đến b", f(M.itArea(b), 4)], ["diện tích từ 1 đến ∞", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `Cột n nằm trên [n − 1, n] với chiều cao 1/(n² + 1). Cột xám đầu tiên là 1/2; các cột xanh 2, 3, 4, … đều nằm dưới đường cong từ 1 trở đi, nên tổng nhỏ hơn 1/2 + π/4.`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["các cột từ 1 đến " + N, f(M.sum(M.itf, N), 4)], ["tổng đến ∞", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `Chuỗi điều hòa 1 + 1/2 + 1/3 + ⋯ (p = 1). Các tổng riêng của nó bám theo ln n + 0.577 (đường cong mờ) và tăng mãi mãi, chỉ là chậm.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯ (p = 2). Các tổng riêng của nó dần ổn định ở π²/6.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²: một chuỗi p với p = 2, nên hội tụ. Mọi chuỗi dương nằm dưới nó cũng hội tụ.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) luôn nhỏ hơn 1/n². Các cột của nó nằm bên trong các cột xanh, nên tổng của nó nhỏ hơn π²/6: chuỗi hội tụ.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `Mỗi bước là số hạng kế tiếp: xuống 1/2, lên 1/3, xuống 1/4, … Mỗi bước ngắn hơn bước trước và chúng giảm dần về 0, nên đường zigzag tiến sát đến ln 2.`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 và S₅ = 47/60 cách nhau b₅ = 1/5, và tổng ln 2 nằm giữa hai giá trị đó. Vậy sai số của S₄ nhiều nhất là 1/5.`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["cận b₅", f(M.ERR_BOUND, 4)], ["sai số thực", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ: 1/3, 2/9, 3/27, … Lũy thừa của 3 nhanh chóng lấn át n ở tử số.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `Mỗi chấm là tỉ số giữa một số hạng và số hạng đứng trước nó, (n + 1)/(3n). Chúng tiến về 1/3, nằm dưới đường thẳng ở mức 1, nên chuỗi hội tụ.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["giới hạn L", '1/3 < 1']]; } },
  absSums: { text: `Bỏ các dấu đi, chuỗi điều hòa đan dấu trở thành chuỗi điều hòa, là chuỗi phân kì. Vậy sự hội tụ này không phải là hội tụ tuyệt đối.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `Với các dấu của nó, chuỗi hội tụ (về ln 2) theo tiêu chuẩn chuỗi đan dấu. Chuỗi hội tụ nhưng không tuyệt đối: hội tụ có điều kiện.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ. Mọi đạo hàm của nó đều là eˣ, nên tại 0 mỗi đạo hàm đều bằng 1, và các hệ số Taylor là 1/k!.`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `Đa thức Taylor của eˣ tại 0. Mỗi bậc thêm vào xᵏ/k! và khớp thêm một đạo hàm tại 0, nên đa thức khớp với hàm trên một khoảng rộng hơn.`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `Cận Lagrange cho P₃ trên [0, 1]: M·x⁴/4! với M = 3, vì đạo hàm cấp bốn eˣ nhiều nhất là e < 3 trên đoạn đó. Sai số thực không bao giờ vượt quá cận này.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["cận 3x⁴/24", f(M.lagBound(x), 4)], ["tại x = 1", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `Sai số thực eˣ − P₃(x), được phóng đại. Nó bắt đầu từ 0, tăng như x⁴/24 gần 0, và tại x = 1 bằng e − 8/3, thấp hơn nhiều so với cận.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `Bên trong khoảng, chuỗi có tổng bằng −ln(1 − (x − 2)/3) = ln(3/(5 − x)). Phần mờ, bên trái −1, là hàm số ở nơi chuỗi không còn biểu diễn được nó.`,
    facts: () => [["tại x = −1", f(M.intF(-1), 4)], ["tại x = 2", '0'], ["tại x = 5", 'undefined']] },
  intSums: { text: `Các tổng riêng với N số hạng. Bên trong (−1, 5), thêm số hạng làm chúng tiến sát tổng; bên ngoài, |x − 2|/3 > 1 và các số hạng tăng lên, nên chúng dao động ngày càng xa.`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["tại x = 4", f(M.intP(N, 4), 4)], ["tổng tại x = 4", f(M.intF(4), 4)], ["tại x = 6", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `Tâm 2, bán kính 3, theo tiêu chuẩn tỉ số. Đầu mút −1 cho chuỗi điều hòa đan dấu (hội tụ, chấm đặc); đầu mút 5 cho chuỗi điều hòa (phân kì, chấm rỗng).`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x. Các đạo hàm của nó lặp theo chu kì sin, cos, −sin, −cos, nên tại 0 chúng là 0, 1, 0, −1 lặp đi lặp lại.`,
    facts: () => [["sin 0", '0'], ["các đạo hàm tại 0", '0, 1, 0, −1, …']] },
  sinP: { text: `Đa thức Maclaurin của sin x, chỉ có lũy thừa lẻ, với dấu đan xen. Mỗi số hạng mới làm đa thức khớp tốt hơn; chuỗi đầy đủ bằng sin x với mọi x.`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯: chuỗi hình học với công bội −x². Nó bằng 1/(1 + x²) chỉ khi |x| < 1; bên ngoài, các số hạng tăng lên.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["tại x = 0.5", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯, chuỗi hình học được lấy tích phân từng số hạng từ 0. Nó bằng arctan x với −1 ≤ x ≤ 1: phép lấy tích phân đã thêm cả hai đầu mút.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["tại x = 0.5", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
