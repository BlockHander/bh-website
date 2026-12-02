// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Liên kết gene và lập bản đồ", sub: "các gene nằm ở đâu trên nhiễm sắc thể",
    body: `
      <p class="lede">Định luật thứ hai của Mendel đúng với các gene nằm trên các nhiễm sắc thể khác nhau. Các gene trên cùng một nhiễm sắc thể đi cùng nhau, trừ khi một trao đổi chéo tách chúng ra, và tần số xảy ra điều đó đo khoảng cách giữa chúng.</p>
      <p>Ý tưởng đó biến nhiễm sắc thể thành một tấm bản đồ. Năm ${M.MORGAN.year}, Thomas Hunt Morgan lần đầu gắn một gene vào một nhiễm sắc thể, và ba năm sau học trò của ông là Alfred Sturtevant vẽ bản đồ di truyền đầu tiên, của các gene trên nhiễm sắc thể X của ruồi giấm.</p>
      <p>Chương này đi theo con đường ấy: các gene trên nhiễm sắc thể giới tính, liên kết gene và tái tổ hợp, phép lai ba điểm sắp xếp thứ tự các gene, vì sao khoảng cách bản đồ không phải là tần số tái tổ hợp, và cách các gene người được lập bản đồ từ các gia đình.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "Mẹ mắt trắng, bố mắt đỏ",
  },
  {
    kicker: '2.1', title: "Nhiễm sắc thể giới tính và liên kết X", sub: "Con ruồi mắt trắng của Morgan",
    body: `
      <p class="lede">Ở nhiều loài động vật, giới tính đi cùng một cặp nhiễm sắc thể khác nhau. Ở người và ruồi giấm, con cái là XX và con đực là XY.</p>
      <p>Cách xác định giới tính thì khác nhau. Ở động vật có vú, gene <i>SRY</i> của Y khởi động sự phát triển thành con đực, nên người XXY là nam và người X (hội chứng Turner) là nữ. Ở ruồi giấm, Y không quyết định: tỉ lệ giữa số nhiễm sắc thể X và số bộ nhiễm sắc thể thường mới quyết định, nên ruồi XXY là cái và ruồi X là đực. Chim dùng Z và W, với con mái là ZW.</p>
      <p>Năm ${M.MORGAN.year}, Morgan tìm thấy một con đực mắt trắng giữa những con ruồi mắt đỏ của mình. Lai với con cái mắt đỏ, nó cho toàn bộ đời con mắt đỏ, và F<sub>2</sub> có tỉ lệ 3 đỏ : 1 trắng, nhưng mọi con ruồi mắt trắng đều là con đực. Ông đề xuất rằng gene màu mắt nằm trên X, mà Y không có gene tương ứng.</p>
      <p>Phép lai thuận nghịch cho biết điều đó. Một con cái mắt trắng (X<sup>w</sup>X<sup>w</sup>) × một con đực mắt đỏ (X<sup>+</sup>Y), như trong hình:</p>
      <table class="data">
        <tr><th></th><th>tinh trùng X<sup>+</sup></th><th>tinh trùng Y</th></tr>
        <tr><th>trứng X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> con gái mắt đỏ</td><td>X<sup>w</sup>Y con trai mắt trắng</td></tr>
      </table>
      <p>Con gái nhận X của bố, con trai nhận X của mẹ, nên tính trạng di truyền “chéo” từ mẹ sang con trai. Con đực có một bản sao của mỗi gene trên X (nó là <b>bán hợp tử</b>), nên một allele lặn trên X luôn biểu hiện ở nó. Đó là lí do các bệnh lặn liên kết X như bệnh máu khó đông A và mù màu đỏ–lục phổ biến ở nam giới hơn nhiều.</p>
      <p>Một phép lai thuận nghịch cho kết quả khác nhau là dấu hiệu của liên kết giới tính. Năm 1916, Calvin Bridges khẳng định kết luận này: những con ruồi hiếm gặp, ngoại lệ, có màu mắt không như dự kiến, mang đúng các nhiễm sắc thể giới tính bất thường mà lí thuyết dự đoán.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "Liên kết gene và tái tổ hợp", sub: "các gene di truyền cùng nhau",
    body: `
      <p class="lede">Hai gene trên cùng một nhiễm sắc thể là <b>liên kết</b>. Một giao tử nhận chúng theo tổ hợp mà bố hoặc mẹ của nó đã nhận, trừ khi một trao đổi chéo giữa chúng trong giảm phân I hoán đổi chúng sang nhiễm sắc thể tương đồng kia.</p>
      <p>Xét một con ruồi nhận <i>A B</i> từ một bên bố mẹ và <i>a b</i> từ bên kia: <b>kết hợp</b> (cis), viết là <i>A B</i>/<i>a b</i>. (<i>A b</i>/<i>a B</i> sẽ là <b>đẩy</b>, trans.) Một phép lai phân tích với <i>a b</i>/<i>a b</i> cho thấy trực tiếp từng giao tử của nó. Trong một phép lai giả định:</p>
      <table class="data">
        <tr><th>giao tử</th><th>đời con</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>Các gene không liên kết sẽ cho bốn lớp với số lượng bằng nhau. Ở đây các lớp bố mẹ chiếm ưu thế, dấu hiệu của liên kết gene. <b>Tần số tái tổ hợp</b> là</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>Hiểu biết sâu sắc của Sturtevant là trao đổi chéo xảy ra với khả năng gần như nhau ở bất cứ đâu, nên các gene càng xa nhau thì tái tổ hợp càng thường xuyên. Một <b>đơn vị bản đồ</b>, hay <b>centimorgan</b> (cM), là 1% tái tổ hợp: <i>A</i> và <i>B</i> cách nhau khoảng ${Math.round(M.RF * 100)} cM.</p>
      <p>Hình chạy ${M.LINK.events} lần giảm phân, mỗi lần có một trao đổi chéo ở một vị trí khác nhau. Chỉ những trao đổi chéo rơi giữa <i>A</i> và <i>B</i> mới cho các chromatid tái tổ hợp.</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Chỉ các trao đổi chéo giữa A và B mới được tính",
  },
  {
    kicker: '2.3', title: "Phép lai phân tích ba điểm", sub: "thứ tự và khoảng cách cùng một lúc",
    body: `
      <p class="lede">Lai một thể dị hợp tử về ba gene với một thể đồng hợp tử lặn về cả ba cho tám lớp đời con, và chúng tiết lộ thứ tự của các gene cũng như khoảng cách giữa chúng.</p>
      <table class="data">
        <tr><th>giao tử (các gene xếp theo a, b, c)</th><th>đời con</th><th>loại</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. Kiểu bố mẹ:</b> hai lớp lớn nhất, <i>A B C</i> và <i>a b c</i>. <b>2. Trao đổi chéo kép:</b> hai lớp nhỏ nhất, <i>A B c</i> và <i>a b C</i>. Một trao đổi chéo kép chỉ hoán đổi gene <b>ở giữa</b>, và so sánh chúng với kiểu bố mẹ, thì chính <i>C</i> là gene đã dịch chuyển: thứ tự là <i>A</i>–<i>C</i>–<i>B</i>.</p>
      <p><b>3. Khoảng cách:</b> các thể tái tổ hợp của mỗi đoạn là các trao đổi chéo đơn của nó cộng với các trao đổi chéo kép, vốn tái tổ hợp cả hai đoạn:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>Vậy <i>A</i> và <i>B</i> cách nhau ${M.D_AB} cM. Chỉ đếm trực tiếp các thể tái tổ hợp <i>A</i>–<i>B</i> thì được ${M.RF_AB}%: các trao đổi chéo kép đưa <i>A</i> và <i>B</i> trở lại tổ hợp của bố mẹ và che giấu đi.</p>
      <p><b>4. Nhiễu:</b> nếu các trao đổi chéo ở hai đoạn độc lập, số trao đổi chéo kép sẽ là ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}. Thực tế có ${M.DCO}.</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>Một trao đổi chéo làm cho trao đổi chéo khác ở gần đó ít xảy ra hơn. Nhiễu dương như thế này là quy luật.</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "Gene ở giữa dịch chuyển trong một trao đổi chéo kép",
  },
  {
    kicker: '2.4', title: "Khoảng cách bản đồ và giới hạn 50%", sub: "các hàm lập bản đồ",
    body: `
      <p class="lede">Tần số tái tổ hợp không bao giờ vượt quá 50%, dù hai gene cách nhau bao xa. Một trao đổi chéo chỉ liên quan đến hai trong bốn chromatid của một tứ tử, và với nhiều trao đổi chéo thì hai gene bị xáo trộn ngẫu nhiên: một nửa giao tử là kiểu bố mẹ, một nửa là tái tổ hợp.</p>
      <p>Khoảng cách bản đồ là số trao đổi chéo trung bình giữa hai gene trên mỗi chromatid, × 100. Với các gene gần nhau, hai giá trị này trùng nhau. Với các gene xa nhau, số trao đổi chéo chẵn khôi phục tổ hợp của bố mẹ, và tái tổ hợp tụt lại so với khoảng cách.</p>
      <p>Nếu các trao đổi chéo xảy ra độc lập (không có nhiễu), hàm lập bản đồ của Haldane liên hệ chúng, với <i>d</i> tính bằng Morgan (1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>Tái tổ hợp đo được là ${pct(M.HAL_R, 0)} trở thành</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>Đó là lí do bản đồ được xây dựng bằng cách cộng các đoạn ngắn, không bao giờ từ một đoạn dài. Các gene trên một nhiễm sắc thể có thể cách nhau hơn 50 cM trên bản đồ mà vẫn phân li độc lập như thể không liên kết: chúng vẫn <b>cùng nhóm liên kết (syntenic)</b>, trên cùng một nhiễm sắc thể, điều mà chỉ có bản đồ mới cho thấy.</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "Tái tổ hợp chững lại ở mức 50%",
  },
  {
    kicker: '2.5', title: "Lập bản đồ gene người", sub: "Điểm LOD",
    body: `
      <p class="lede">Các gia đình người nhỏ, nên liên kết giữa một gene bệnh và một dấu chuẩn được cân nhắc như bằng chứng: các con của gia đình có khả năng xảy ra gấp bao nhiêu lần nếu hai gene liên kết với tần số tái tổ hợp θ so với khi chúng không liên kết (θ = 0.5)?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>với <i>n</i> lần giảm phân có thông tin, trong đó <i>k</i> lần là tái tổ hợp. Trong gia đình ở hình, ${M.LOD.k} trên ${M.LOD.n} người con là tái tổ hợp. Ước lượng tốt nhất là θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta}, tại đó</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>Dữ liệu có khả năng xảy ra gấp 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} lần khi có liên kết. Vì các gia đình độc lập thì nhân xác suất của chúng với nhau, điểm LOD của chúng được <b>cộng</b> lại. Theo quy ước, tổng từ 3 trở lên (tỉ lệ khả năng 1,000 so với 1) được coi là bằng chứng của liên kết, và từ −2 trở xuống là bằng chứng chống lại. Hai gia đình như thế này cho ${f(2 * M.LOD_MAX)}, vượt ngưỡng.</p>
      <p>Lập bản đồ liên kết trong các gia đình đã tìm ra gene gây bệnh Huntington và bệnh xơ nang vào thập niên 1980. Các nghiên cứu liên kết toàn hệ gene (chương 8) giờ đây làm phần lớn việc này trên các quần thể lớn.</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "Bằng chứng về liên kết, cộng dồn qua các gia đình",
  },
];

export const PLATES = {
  xlGametes: { text: "Các trứng của mẹ đều mang Xʷ (trắng); tinh trùng của bố mang X⁺ (đỏ) hoặc Y (màu mực, ngắn).", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ hoặc Y"]] },
  xlKids: { text: "Mỗi con gái nhận X⁺ của bố và có mắt đỏ; mỗi con trai nhận Xʷ của mẹ và có mắt trắng.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} trên 4`], ['daughters', "tất cả đều đỏ"], ['sons', "toàn trắng"]] },
  linkChroms: { text: "Một chromatid từ mỗi nhiễm sắc thể tương đồng của con ruồi A B / a b. Một trao đổi chéo hoán đổi mọi thứ ở bên phải của nó.", facts: () => [["A tại", `${M.LINK.A}`], ["B tại", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "Nơi trao đổi chéo của lần giảm phân này xảy ra. Giữa A và B, các chromatid trở thành tái tổ hợp (A b, a B); ở ngoài, A và B vẫn ở cùng nhau.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["trao đổi chéo tại", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "Số đếm cộng dồn. Về lâu dài, tỉ lệ tái tổ hợp là phần nhiễm sắc thể nằm giữa hai gene.", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["tỉ lệ kì vọng", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "Hai nhiễm sắc thể tương đồng của thể dị hợp tử về ba gene, với A, C và B theo đúng thứ tự thật. Hình lần lượt cho thấy không có trao đổi chéo, một trao đổi chéo ở mỗi đoạn, và cả hai.", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "Tám lớp của phép lai phân tích. Xanh dương: kiểu bố mẹ. Trắng: trao đổi chéo đơn. Đỏ: trao đổi chéo kép, hiếm nhất.", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "Hàm lập bản đồ của Haldane: tái tổ hợp theo khoảng cách bản đồ khi các trao đổi chéo độc lập. Nó phẳng dần về phía 50%.", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d: tái tổ hợp sẽ là bao nhiêu nếu mọi trao đổi chéo đều được thấy. Các gene gần nhau theo đường này; các gene xa nhau thấp hơn nhiều.", facts: () => [["tái tổ hợp 30%", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "Điểm LOD của một gia đình có 1 thể tái tổ hợp trong 10 lần giảm phân, ở mỗi giá trị của θ.", facts: () => [["θ đỉnh", `${M.LOD.theta}`], ["LOD đỉnh", f(M.LOD_MAX)]] },
  lodTwo: { text: "Hai gia đình độc lập cùng loại: điểm LOD của chúng cộng lại, và đỉnh vượt qua 3.", facts: () => [["LOD đỉnh", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};
