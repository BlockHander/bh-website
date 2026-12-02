// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Các định lí về mạch điện", sub: "chồng chất, Thévenin, Norton và công suất cực đại",
    body: `
      <p class="lede">Thường chỉ một phần của mạch điện là quan trọng: tải ở cuối mạch, thiết bị được cắm vào. Các định lí mạch điện cho phép bạn thay mọi thứ còn lại bằng một thứ đơn giản hơn nhiều nhưng cho cùng đáp ứng tại hai đầu cực.</p>
      <p>Ở bên trái, một nguồn ${TH.Vs} V và ba điện trở cấp điện cho một tải qua các đầu cực a và b. Ở bên phải là một nguồn ${g(M.VTH)} V nối sau một điện trở ${g(M.RTH)} Ω duy nhất. Nối cùng một tải ${M.RL_EX} Ω vào mạch nào cũng nhận được cùng dòng điện ${g(M.iLoad(M.RL_EX))} A: nhìn từ hai đầu cực, không thể phân biệt hai mạch. Mạch bên phải là <b>mạch tương đương Thévenin</b> của mạch bên trái.</p>
      <p>Tất cả điều này dựa trên <b>tính tuyến tính</b>. Một mạch gồm các điện trở, nguồn phụ thuộc tuyến tính và nguồn độc lập có các đại lượng ra tuyến tính theo các nguồn của nó, và điều đó dẫn đến:</p>
      <ul class="rules">
        <li><b>chồng chất</b>: tìm tác dụng của từng nguồn riêng lẻ, rồi cộng lại;</li>
        <li><b>biến đổi nguồn</b>: đổi một nguồn điện áp mắc nối tiếp điện trở thành một nguồn dòng mắc song song điện trở;</li>
        <li><b>định lí Thévenin</b> và <b>định lí Norton</b>: mọi mạch tuyến tính hai cực đều tương đương một nguồn và một điện trở;</li>
        <li><b>truyền công suất cực đại</b>: tải nhận được nhiều công suất nhất từ một mạch.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "Một mạch điện và mạch tương đương của nó",
  },
  {
    kicker: '4.1', title: "Chồng chất", sub: "từng nguồn một",
    body: `
      <p class="lede">Trong một mạch tuyến tính, điện áp hay dòng điện bất kì đều bằng tổng đóng góp của từng nguồn độc lập tác dụng riêng lẻ.</p>
      <p>Để cho một nguồn tác dụng riêng lẻ, hãy <b>tắt</b> các nguồn còn lại: nguồn điện áp đặt bằng 0 V là một <b>đoản mạch</b>; nguồn dòng đặt bằng 0 A là một <b>hở mạch</b>. Nguồn phụ thuộc không bao giờ bị tắt; chúng vẫn ở đó, được điều khiển bởi đại lượng mà chúng phụ thuộc vào.</p>
      <p>Mạch có một nguồn ${SP.Vs} V và một nguồn ${SP.Is} A. Với điện áp <i>v</i> trên ${SP.R2} Ω:</p>
      <ul class="rules">
        <li>riêng ${SP.Vs} V (nguồn ${SP.Is} A bị hở mạch): một bộ chia áp, <i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>riêng ${SP.Is} A (nguồn ${SP.Vs} V bị nối tắt): ${SP.Is} A chạy vào ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω, nên <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>cùng nhau: <i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>.</li>
      </ul>
      <p>Kiểm tra bằng phân tích nút: ${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} cho <i>v</i> = ${g(M.V_BOTH)} V.</p>
      <p><b>Công suất không chồng chất được.</b> Nó tỉ lệ với bình phương điện áp hoặc dòng điện. Điện trở ${SP.R2} Ω hấp thụ ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W, chứ không phải ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W. Hãy cộng các điện áp hoặc dòng điện trước, rồi mới tính công suất.</p>
      <p>Chồng chất phát huy tác dụng khi các nguồn thuộc loại khác nhau: một thành phần phân cực một chiều cộng với một tín hiệu nhỏ trong bộ khuếch đại, hoặc các nguồn có tần số khác nhau (Chương 8).</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "Từng nguồn riêng lẻ, rồi cả hai",
  },
  {
    kicker: '4.2', title: "Biến đổi nguồn", sub: "nguồn điện áp nối tiếp ⇄ nguồn dòng song song",
    body: `
      <p class="lede">Một nguồn điện áp <i>v<sub>s</sub></i> mắc nối tiếp với một điện trở <i>R</i> có thể được thay bằng một nguồn dòng <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> mắc song song với chính điện trở <i>R</i> đó, và ngược lại. Từ bên ngoài không thể phân biệt được.</p>
      <p>Vì sao: nối một tải <i>R<sub>L</sub></i> bất kì. Ở bên trái, điện áp trên tải là một bộ chia áp, ${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}. Ở bên phải nó là ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)}, cùng một giá trị. Trong hình, ${ST.Vs} V nối sau ${ST.R} Ω trở thành ${g(M.ST_I)} A đặt cạnh ${ST.R} Ω; với <i>R<sub>L</sub></i> = 3 Ω cả hai đều cho ${g(M.vLoadV(3))} V.</p>
      <p>Những điểm cần lưu ý:</p>
      <ul class="rules">
        <li>mũi tên của nguồn dòng hướng về cực + của nguồn điện áp;</li>
        <li>sự tương đương chỉ đúng với phần bên ngoài; bên trong, hai mạch tiêu thụ công suất khác nhau (khi không nối gì, mạch bên trái không tiêu thụ gì, còn mạch bên phải tiêu thụ ${g(M.ST_I ** 2 * ST.R)} W trong điện trở);</li>
        <li>một nguồn lí tưởng không có điện trở (<i>R</i> = 0 hoặc ∞) không thể biến đổi được.</li>
      </ul>
      <p>Các phép biến đổi lặp lại có thể thu gọn một mạch bậc thang gồm các nguồn và điện trở thành một nguồn, thường nhanh hơn việc viết các phương trình nút.</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "Hai nguồn tương đương",
  },
  {
    kicker: '4.3', title: "Định lí Thévenin", sub: "mọi mạch tuyến tính đều là một nguồn nối sau một điện trở",
    body: `
      <p class="lede">Nhìn từ hai đầu cực, mọi mạch tuyến tính đều tương đương với một nguồn điện áp <i>V</i><sub>Th</sub> mắc nối tiếp với một điện trở <i>R</i><sub>Th</sub> (Léon Charles Thévenin, 1883).</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> là <b>điện áp hở mạch</b> tại hai đầu cực. Khi không nối gì, không có dòng điện chạy qua điện trở ${TH.R3} Ω, nên <i>V</i><sub>Th</sub> là điện áp của bộ chia áp: ${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>.</li>
        <li><b><i>R</i><sub>Th</sub></b> là điện trở nhìn từ hai đầu cực khi mọi nguồn độc lập đã bị tắt. Nối tắt nguồn ${TH.Vs} V: ${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>.</li>
      </ul>
      <p>Một phép đo thứ ba liên kết chúng lại: nối tắt hai đầu cực thì có <b>dòng điện ngắn mạch</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A chạy qua, nên <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω. Biết hai trong ba đại lượng là tính được đại lượng còn lại.</p>
      <p>Đồ thị cho thấy vì sao một nguồn và một điện trở là đủ. Dù gắn tải nào, điện áp và dòng điện ở hai đầu cực luôn nằm trên một đường thẳng, ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)}, từ điểm hở mạch đến điểm ngắn mạch. Một mạch tuyến tính chỉ có thể tạo ra một đường thẳng, và một đường thẳng chỉ có hai số: tung độ gốc (<i>V</i><sub>Th</sub>) và hệ số góc (−<i>R</i><sub>Th</sub>). Tải xác định điểm làm việc, tại nơi đường thẳng riêng của nó <i>v</i> = <i>R<sub>L</sub>i</i> cắt đường đặc tính.</p>
      <p>Với tải ${M.RL_EX} Ω: <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A, mà không cần giải lại mạch.</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "Một mạch điện và đường đặc tính ở hai đầu cực của nó",
  },
  {
    kicker: '4.4', title: "Định lí Norton", sub: "hoặc một nguồn dòng đặt cạnh một điện trở",
    body: `
      <p class="lede">Cùng mạch điện đó cũng chính là một nguồn dòng <i>i</i><sub>N</sub> mắc song song với một điện trở <i>R</i><sub>N</sub> (Edward Norton, 1926). Đây là phép biến đổi nguồn của mạch tương đương Thévenin:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>Dòng điện Norton là dòng điện chạy qua một đoạn nối tắt ở hai đầu cực. Trong hình, một đoạn nối tắt ở mỗi dạng có dòng ${g(M.ISC)} A chạy qua. Ở dạng Thévenin, dòng bị giới hạn bởi điện trở nối tiếp; ở dạng Norton, đoạn nối tắt lấy toàn bộ dòng điện của nguồn, và không có dòng nào đi qua điện trở ${g(M.RTH)} Ω đặt cạnh nó.</p>
      <p>Dùng dạng nào là tùy sự thuận tiện. Thévenin hợp với các tải mắc nối tiếp và cách nghĩ theo nguồn điện áp (một cục pin, đầu ra của bộ khuếch đại); Norton hợp với các tải mắc song song và cách nghĩ theo nguồn dòng (cực thu của transistor, một photodiode).</p>
      <p>Để tìm một trong hai dạng, hãy dùng hai trong ba đại lượng <i>v</i><sub>oc</sub>, <i>i</i><sub>sc</sub> và <i>R</i><sub>Th</sub> mà dễ tìm nhất. Việc tắt các nguồn chỉ dùng được khi mọi nguồn đều độc lập; trang tiếp theo xử lí các nguồn phụ thuộc.</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "Dạng Thévenin và dạng Norton",
  },
  {
    kicker: '4.5', title: "Mạch tương đương có nguồn phụ thuộc", sub: "phương pháp nguồn thử",
    body: `
      <p class="lede">Nguồn phụ thuộc không thể tắt, vì giá trị của nó gắn với phần còn lại của mạch. Để tìm <i>R</i><sub>Th</sub>, chỉ tắt các nguồn độc lập, rồi cấp một <b>nguồn thử</b> vào hai đầu cực và đo đáp ứng:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>Mạch trong hình là một điện trở ${DS.R} Ω với một nguồn dòng được điều khiển bằng dòng điện đặt cạnh nó, đưa ${DS.beta}<i>i<sub>x</sub></i> ngược vào cực a. Đặt <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>điện trở nhận <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>nguồn phụ thuộc tự cung cấp ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A trong số đó;</li>
        <li>nguồn thử cung cấp phần còn lại: <i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A.</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>Điện trở ${DS.R} Ω trông như ${g(M.DS_RTH)} Ω từ bên ngoài: nguồn phụ thuộc làm một nửa công việc của nó. Phản hồi qua các nguồn phụ thuộc có thể làm một điện trở trông lớn hơn, nhỏ hơn, thậm chí âm, và đó là cách các bộ khuếch đại định hình trở kháng mà chúng thể hiện. Khi bên trong không có nguồn độc lập nào, <i>V</i><sub>Th</sub> = 0.</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "Một nguồn thử đặt vào mạch có nguồn phụ thuộc",
  },
  {
    kicker: '4.6', title: "Truyền công suất cực đại", sub: "tải nhận được nhiều nhất",
    body: `
      <p class="lede">Một mạch có mạch tương đương Thévenin <i>V</i><sub>Th</sub>, <i>R</i><sub>Th</sub> cung cấp cho tải <i>R<sub>L</sub></i></p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>Một tải rất nhỏ nhận dòng điện lớn nhưng điện áp nhỏ; một tải rất lớn nhận điện áp lớn nhưng dòng điện nhỏ. Giữa hai trường hợp đó có một đỉnh. Đặt <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0 cho ta</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>Với mạch của chương này, tải nhận được nhiều nhất là <b>${g(M.RTH)} Ω</b>, và nó nhận ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>. Về hai phía của giá trị đó, công suất đều giảm: ${g(M.pLoad(2), 2)} W tại 2 Ω, ${g(M.pLoad(32), 2)} W tại 32 Ω.</p>
      <p>Tại đỉnh, tải và <i>R</i><sub>Th</sub> có cùng dòng điện và cùng điện trở, nên nhận cùng công suất: chỉ <b>một nửa</b> công suất của nguồn đến được tải. Phối hợp trở kháng là đúng ở nơi tín hiệu yếu và từng microwatt đều quan trọng (một ăng-ten và máy thu của nó, một tầng âm thanh); nhưng sai với việc truyền tải điện năng. Lưới điện cho các tải chạy ở điện trở cao hơn nhiều so với điện trở nguồn, để phần lớn công suất đến được nơi tiêu thụ (hiệu suất <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>), ở đây là ${g(100 * M.eff(32), 1)}% tại 32 Ω).</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "Công suất của tải theo điện trở của tải",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "Mạch điện: một nguồn và ba điện trở. Chỉ có thể tiếp cận hai đầu cực a và b.", facts: () => [["v hở mạch", `${g(M.VTH)} V`], ["i ngắn mạch", `${g(M.ISC)} A`]] },
  opThev: { text: "Một nguồn và một điện trở, có cùng đặc tính ở hai đầu cực.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "Cùng một tải trên mỗi mạch: cùng một dòng điện chạy qua.", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "Cả hai nguồn cùng tác dụng.", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "Nguồn điện áp riêng lẻ: nguồn dòng là hở mạch.", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "Nguồn dòng riêng lẻ: nguồn điện áp là đoản mạch.", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "Một nguồn điện áp nối sau một điện trở mắc nối tiếp.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "Nguồn sau khi biến đổi: v_s/R đặt cạnh cùng điện trở R.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "Điện áp trên tải giống hệt nhau ở cả hai phía với mọi R_L.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "Mạch điện cần thay thế.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "Tải được thay đổi từ 0.6 đến 60 Ω.", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "Mọi cặp (i, v) ở hai đầu cực đều nằm trên đường này. Tung độ gốc của nó là V_Th, hệ số góc là −R_Th.", facts: () => [["v khi i = 0", `${g(M.VTH)} V`], ["i khi v = 0", `${g(M.ISC)} A`]] },
  thOp: { text: "Đường tải cắt đường đặc tính ở hai đầu cực tại đây.", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "Dạng Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "Dạng Norton: nguồn dòng bằng dòng điện ngắn mạch.", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "Một đoạn nối tắt ở hai đầu cực có cùng dòng điện chạy qua ở cả hai dạng.", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "Một điện trở và một nguồn dòng được điều khiển bằng dòng điện, không có nguồn độc lập.", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "Một nguồn thử 1 V: dòng điện mà nó cung cấp cho ta R_Th.", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "Dòng điện điều khiển, chạy qua điện trở.", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "Mạch điện, được rút gọn thành mạch tương đương Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "Điện trở tải, được thay đổi.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "p_L theo R_L: nhỏ ở cả hai phía, có một đỉnh tại nơi tải khớp với R_Th.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "Cực đại: R_L = R_Th, và một nửa công suất bị mất bên trong nguồn.", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
