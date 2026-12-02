// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Bộ khuếch đại thuật toán", sub: "op amp lí tưởng và các mạch xây dựng trên nó",
    body: `
      <p class="lede">Bộ khuếch đại thuật toán là một con chip có hai đầu vào và một đầu ra, khuếch đại <i>hiệu</i> của hai đầu vào lên một hệ số rất lớn. Tự nó thì gần như vô dụng. Khi được bao quanh bởi vài điện trở đưa một phần đầu ra trở lại đầu vào, nó trở thành một bộ khuếch đại có độ lợi chỉ do các điện trở quyết định.</p>
      <p>Hình là ví dụ phổ biến nhất, một <b>mạch khuếch đại đảo</b>: với một điện trở ${INV.Rs} kΩ và một điện trở ${INV.Rf} kΩ, đầu ra bằng đầu vào nhân với ${g(M.G_INV)}, chính xác, bất kể độ lợi riêng của con chip.</p>
      <p>Cái tên đến từ các máy tính tương tự của thập niên 1940, nơi các bộ khuếch đại này thực hiện các <i>phép toán</i>: cộng, trừ, nhân tỉ lệ, tích phân. Chương này bao gồm:</p>
      <ul class="rules">
        <li>bản thân op amp và đường đặc tính truyền của nó;</li>
        <li><b>op amp lí tưởng</b> và hai quy tắc giúp việc phân tích dễ dàng;</li>
        <li>các mạch khuếch đại <b>đảo</b>, <b>cộng</b>, <b>không đảo</b> và <b>vi sai</b>;</li>
        <li>nơi mô hình lí tưởng không còn đúng: <b>bão hòa</b> và độ lợi hữu hạn.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "Một mạch khuếch đại đảo",
  },
  {
    kicker: '5.1', title: "Op amp", sub: "độ lợi khổng lồ giữa hai mức nguồn cấp",
    body: `
      <p class="lede">Op amp có một <b>đầu vào đảo</b> (−), một <b>đầu vào không đảo</b> (+) và một đầu ra, cộng với hai cực cấp nguồn, ở đây là ±${M.VCC} V. Trong giới hạn của nó, đầu ra là</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>trong đó <i>A</i>, <b>độ lợi vòng hở</b>, rất lớn: khoảng ${tex.inline(String.raw`2\times10^{5}`)} đối với một op amp thông dụng. Điện trở đầu vào của nó cũng rất lớn (từ megaohm đến teraohm) và điện trở đầu ra nhỏ (vài chục ohm).</p>
      <p>Đầu ra không thể vượt quá điện áp nguồn cấp. Đồ thị vẽ <i>v<sub>o</sub></i> theo hiệu đầu vào <i>v<sub>d</sub></i>, tính bằng <b>micrôvôn</b>. Op amp chỉ tuyến tính khi |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV. Ngoài khoảng đó nó <b>bão hòa</b> ở một mức nguồn cấp (op amp thực dừng cách mức nguồn một chút).</p>
      <p>Sáu mươi micrôvôn nhỏ hơn nhiễu trong hầu hết các mạch. Dùng riêng một mình (<b>vòng hở</b>), op amp chỉ nhảy bật từ mức nguồn này sang mức kia: một bộ so sánh. Vì vậy mọi mạch op amp tuyến tính đều dùng <b>hồi tiếp âm</b>, một đường dẫn từ đầu ra trở về đầu vào −, giữ <i>v<sub>d</sub></i> trong khoảng nhỏ xíu đó một cách tự động.</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "Kí hiệu và đường đặc tính truyền",
  },
  {
    kicker: '5.2', title: "Op amp lí tưởng", sub: "hai quy tắc",
    body: `
      <p class="lede"><b>Op amp lí tưởng</b> lấy các giới hạn: độ lợi vô hạn, điện trở đầu vào vô hạn, điện trở đầu ra bằng không. Hai quy tắc suy ra từ đó, và chúng gần như là toàn bộ việc phân tích op amp.</p>
      <ol class="rules">
        <li><b>Không có dòng điện chạy vào đầu vào nào:</b> <i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0.</li>
        <li><b>Với hồi tiếp âm, hai đầu vào có cùng điện áp:</b> <i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>. Đầu ra làm bất cứ điều gì cần thiết để điều này xảy ra. (Một đầu ra hữu hạn với độ lợi vô hạn đòi hỏi <i>v<sub>d</sub></i> = 0.) Đây là <b>ngắn mạch ảo</b>: hai đầu vào có cùng một điện áp, dù không có dòng điện đi giữa chúng.</li>
      </ol>
      <p>Hình là mạch hồi tiếp đơn giản nhất, một <b>bộ theo điện áp</b>. Đầu ra được nối với đầu vào −, nên <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>; nguồn cấp cho đầu vào +, nên <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Quy tắc 2 cho <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>: độ lợi bằng 1.</p>
      <p>Độ lợi bằng 1 nghe có vẻ vô nghĩa, nhưng theo quy tắc 1, bộ theo điện áp <b>không lấy dòng điện</b> từ nguồn, trong khi đầu ra của nó có thể cấp bất cứ dòng nào tải cần. Nó là một <b>bộ đệm</b>: nó sao chép một điện áp từ một nguồn không thể cấp dòng điện (một cảm biến, một bộ chia) sang một tải cần dòng điện, mà không gây tải lên nguồn.</p>
      <p>Phương pháp cho mọi mạch ở các trang sau: áp dụng quy tắc 2 để tìm các điện áp đầu vào, áp dụng quy tắc 1 với KCL tại đầu vào −, rồi giải tìm <i>v<sub>o</sub></i>.</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "Một bộ theo điện áp và hai quy tắc",
  },
  {
    kicker: '5.3', title: "Mạch khuếch đại đảo", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">Đầu vào đi qua <i>R<sub>s</sub></i> đến đầu vào −; <i>R<sub>f</sub></i> đưa đầu ra trở lại nó; đầu vào + được nối đất.</p>
      <p>Theo quy tắc 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0: đầu vào − là một <b>đất ảo</b> (màu đỏ), ở 0 V mà không được nối với đất. Theo quy tắc 1, toàn bộ dòng điện qua <i>R<sub>s</sub></i> tiếp tục đi qua <i>R<sub>f</sub></i>. KCL tại đầu vào −:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>Với <i>R<sub>s</sub></i> = ${INV.Rs} kΩ và <i>R<sub>f</sub></i> = ${INV.Rf} kΩ, độ lợi là <b>${g(M.G_INV)}</b>: một sóng sin ${M.IN_AMP} V đi vào trở thành một sóng sin ${g(Math.abs(M.G_INV) * M.IN_AMP)} V đi ra, bị lật. Có thể có bất kì độ lợi nào bằng cách chọn hai điện trở, và nó không phụ thuộc vào độ lợi riêng của op amp (miễn là độ lợi đó lớn).</p>
      <p>Nguồn thấy một <b>điện trở đầu vào</b> bằng <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ, vì một đầu của <i>R<sub>s</sub></i> ở đất ảo. Đó là điểm yếu của mạch khuếch đại đảo: nó gây tải lên nguồn. Tuy nhiên, đầu ra có thể điều khiển bất kì tải nào (trong giới hạn dòng điện của op amp) mà độ lợi không thay đổi.</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "Độ lợi −5, do hai điện trở quyết định",
  },
  {
    kicker: '5.4', title: "Mạch khuếch đại cộng", sub: "cộng các điện áp có trọng số",
    body: `
      <p class="lede">Cho đất ảo nhiều điện trở đầu vào. Dòng điện của mỗi đầu vào, <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i>, chảy vào nút một cách độc lập (nút được giữ ở 0 V nên các đầu vào không ảnh hưởng lẫn nhau), và toàn bộ dòng đó đi ra qua <i>R<sub>f</sub></i>:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>Hình dùng nó như một <b>bộ chuyển đổi số sang tương tự 3 bit</b>. Mỗi đầu vào là một bit, 0 V hoặc 1 V, qua ${SUM.R[0]}, ${SUM.R[1]} và ${SUM.R[2]} kΩ, với <i>R<sub>f</sub></i> = ${SUM.Rf} kΩ, nên các trọng số là ${M.W.map(w => g(w)).join(', ')}: mỗi bit đếm gấp đôi bit trước, như trong hệ nhị phân.</p>
      <p>Với mã ${bits(M.EX4)} (5):</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
      <p>Tám mã, tám đầu ra cách đều nhau, cách nhau ${g(-M.CODES[1])} V. Các bộ chuyển đổi thực dùng nhiều bit hơn (và thường dùng một thang gồm các điện trở bằng nhau, dễ chế tạo chính xác hơn), nhưng ý tưởng chính là thế này. Khi mọi trọng số bằng nhau, cùng mạch đó là một <b>bộ trộn âm thanh</b>.</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "Một bộ chuyển đổi 3 bit",
  },
  {
    kicker: '5.5', title: "Mạch khuếch đại không đảo", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">Đổi vai trò: đầu vào nối trực tiếp với cực +, còn bộ chia hồi tiếp <i>R<sub>f</sub></i>, <i>R<sub>s</sub></i> đi từ đầu ra xuống đất, với đầu vào − ở điểm giữa của nó.</p>
      <p>Theo quy tắc 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Theo quy tắc 1, bộ chia không mang dòng điện nào khác, nên <i>v</i><sub>−</sub> là đầu ra của bộ chia:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>Với <i>R<sub>s</sub></i> = ${NON.Rs} kΩ và <i>R<sub>f</sub></i> = ${NON.Rf} kΩ, độ lợi là <b>${g(M.G_NON)}</b>, và đầu ra <b>cùng pha</b> với đầu vào. Độ lợi ít nhất là 1; với <i>R<sub>f</sub></i> = 0 (hoặc bỏ <i>R<sub>s</sub></i>) nó đúng bằng 1, tức bộ theo điện áp ở 5.2.</p>
      <p>Ưu điểm lớn so với mạch khuếch đại đảo: nguồn chỉ nối với đầu vào +, không lấy dòng điện, nên <b>điện trở đầu vào là vô hạn</b> (trong thực tế là rất lớn). Mạch khuếch đại không đảo khuếch đại một nguồn yếu mà không gây tải lên nó.</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "cùng pha"], ["điện trở đầu vào", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "Độ lợi 4, cùng pha",
  },
  {
    kicker: '5.6', title: "Mạch khuếch đại vi sai", sub: "khuếch đại v₂ − v₁, bỏ qua phần chung",
    body: `
      <p class="lede">Đưa mỗi tín hiệu vào một cực qua các bộ chia khớp nhau, và op amp khuếch đại hiệu của chúng. Với <i>R</i><sub>1</sub> ở phía −, <i>R</i><sub>2</sub> là hồi tiếp của nó, và <i>R</i><sub>3</sub>, <i>R</i><sub>4</sub> là bộ chia ở phía +, nguyên lí chồng chất cho</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>Với <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ và <i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ, độ lợi là ${DIF.R2 / DIF.R1}. Các đầu vào ${DIF.v1} V và ${DIF.v2} V cho ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>.</p>
      <p>Phần các đầu vào có chung, tức điện áp <b>chế độ chung</b> của chúng, bị loại bỏ: ${g(5)} V trên cả hai đầu vào cho ${g(M.DIF_CM)} V ở đầu ra. Trong hình, hai đầu vào màu xanh trôi lên xuống cùng nhau trong khi hiệu nhỏ của chúng dao động; đầu ra màu đỏ chỉ theo hiệu đó.</p>
      <p>Đó là cách tín hiệu nhỏ của một cảm biến được tách khỏi nhiễu mà nó thu được trên cả hai dây, như trong điện tâm đồ hay cầu đo biến dạng. Khả năng loại bỏ phụ thuộc vào việc các tỉ số điện trở khớp nhau; các <b>bộ khuếch đại đo lường</b> tích hợp đóng gói các điện trở khớp nhau cùng bộ đệm ở mỗi đầu vào.</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "Một mạch khuếch đại vi sai",
  },
  {
    kicker: '5.7', title: "Bão hòa và độ lợi hữu hạn", sub: "nơi mô hình lí tưởng kết thúc",
    body: `
      <p class="lede">Các quy tắc lí tưởng chỉ đúng khi đầu ra còn nằm giữa hai mức nguồn cấp. Yêu cầu mạch khuếch đại độ lợi ${g(M.G_INV)} cho hơn ±${M.VCC} V thì nó không thể đáp ứng: đầu ra bị <b>xén</b>, bị phẳng ở các mức nguồn cấp.</p>
      <p>Việc xén bắt đầu khi biên độ đầu vào đạt ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b>. Trong hình, đầu vào tăng vượt qua mức đó rồi giảm lại; đường cong màu xám là cái độ lợi yêu cầu, đường màu đỏ là cái op amp cho ra. Một sóng sin bị xén chứa nhiều họa âm, đó là âm thanh chói tai của một ampli guitar bị đẩy quá tải.</p>
      <p>Mô hình lí tưởng còn giả định độ lợi vô hạn. Với độ lợi vòng hở hữu hạn <i>A</i>, KCL tại đầu vào − (lúc này không hoàn toàn bằng 0 V) cho</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>Với một <i>A</i> điển hình, sai số chỉ vài phần trên một trăm nghìn, nhỏ hơn dung sai của các điện trở. Đó là món hời của hồi tiếp âm: đánh đổi độ lợi khổng lồ nhưng thiếu chính xác của op amp lấy một độ lợi nhỏ hơn do các linh kiện thụ động chính xác quyết định. Các giới hạn khác (dòng điện đầu ra, tốc độ biến thiên điện áp đầu ra, độ lợi giảm ở tần số cao) được trình bày trong các khóa học điện tử.</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "Một đầu ra bị xén ở các mức nguồn cấp",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "Một op amp với hai điện trở: R_s từ đầu vào, R_f từ đầu ra trở lại đầu vào −.", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "Màu xanh: đầu vào. Màu đỏ: đầu ra, lớn gấp năm lần và bị đảo.", facts: () => [['in', `${M.IN_AMP} V đỉnh`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V đỉnh`]] },
  oaSymbol: { text: "Kí hiệu op amp. Nguồn cấp thường bị bỏ khỏi hình vẽ, nhưng chúng quyết định các giới hạn của đầu ra.", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_o theo v_d. Chỉ tuyến tính trong một khoảng micrôvôn; phẳng ở các mức nguồn cấp phía ngoài.", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "Đầu ra được nối trở lại đầu vào −: hồi tiếp âm, độ lợi 1.", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "Quy tắc 1: các đầu vào không lấy dòng điện.", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "Quy tắc 2: với hồi tiếp âm, hai đầu vào có cùng điện áp.", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "Mạch khuếch đại đảo.", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "Đầu vào −: được hồi tiếp giữ ở 0 V, dù không nối với đất.", facts: () => [['v₋', "0 V"], ["điện trở đầu vào", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "Đầu vào và đầu ra theo thời gian.", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "Ba đầu vào có trọng số vào một đất ảo.", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "Các bit, đếm từ 000 đến 111. Một chấm đầy là 1 V.", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "Đầu ra cho mọi mã: các bước đều nhau.", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "Mạch khuếch đại không đảo.", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "Cùng pha, lớn gấp bốn lần.", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "Mạch khuếch đại vi sai, với các tỉ số khớp nhau.", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["đầu ra chế độ chung", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "Hai đầu vào trôi cùng nhau (màu xanh) và đầu ra (màu đỏ), chỉ theo hiệu của chúng.", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "Đầu ra không thể vượt quá điện áp nguồn cấp.", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "Độ lợi nhân đầu vào: điều mô hình lí tưởng dự đoán.", facts: s => [["đỉnh đầu vào", `${r(M.amp7(s.c))} V`], ["được yêu cầu", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "Đầu ra thực: bị xén khi đầu vào vượt quá 2.4 V.", facts: s => { const a = M.amp7(s.c); return [["đỉnh đầu vào", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};
