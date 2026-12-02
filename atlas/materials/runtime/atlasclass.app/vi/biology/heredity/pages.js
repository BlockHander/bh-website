// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Di truyền", sub: "giảm phân và Mendel",
    body: `
      <p class="lede">Cha hoặc mẹ truyền lại một nửa số nhiễm sắc thể của mình. Nửa nào được truyền là do ngẫu nhiên, và chính xác suất đó là điều Mendel đã đếm.</p>
      <p>Trong hình, một tế bào có bốn nhiễm sắc thể tạo ra bốn tế bào có hai nhiễm sắc thể. Các nhiễm sắc thể màu đỏ đến từ mẹ của tế bào, các nhiễm sắc thể màu xanh đến từ bố. Mỗi tế bào mới nhận một nhiễm sắc thể từ mỗi cặp, nhưng nhận chiếc nào là ngẫu nhiên.</p>
      <p>Chương này theo dõi các nhiễm sắc thể qua <b>giảm phân</b>, cho thấy giảm phân xáo trộn chúng ra sao, và dùng xác suất để dự đoán đời con của một phép lai. Sau đó chương chuyển sang các kiểu di truyền mà tỉ lệ Mendel không mô tả, vai trò của môi trường đối với kiểu hình, và điều xảy ra khi các nhiễm sắc thể bị phân chia sai.</p>
`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Giảm phân ở tế bào có 2n = 4",
  },
  {
    kicker: '5.1', title: "Giảm phân", sub: "một tế bào lưỡng bội, bốn tế bào đơn bội",
    body: `
      <p class="lede">Giảm phân tạo ra các giao tử (trứng và tinh trùng) có số nhiễm sắc thể bằng một nửa của cha hoặc mẹ.</p>
      <p>Một tế bào <b>lưỡng bội</b> (2<i>n</i>) chứa hai bộ nhiễm sắc thể, mỗi bộ từ một bên bố hoặc mẹ. Hai nhiễm sắc thể của một cặp là <b>nhiễm sắc thể tương đồng</b>: cùng chiều dài, có cùng các gene theo cùng thứ tự, nhưng có thể mang các phiên bản khác nhau (<b>allele</b>) của các gene đó. Tế bào cơ thể người có 2<i>n</i> = ${H2}; giao tử của người là <b>đơn bội</b>, <i>n</i> = ${HN}.</p>
      <p>Trước giảm phân, DNA được sao chép, nên mỗi nhiễm sắc thể gồm hai <b>chromatid chị em</b> giống hệt nhau nối với nhau ở tâm động. Sau đó có hai lần phân chia:</p>
      <p><b>Giảm phân I</b> tách các nhiễm sắc thể tương đồng. Các cặp xếp cùng nhau ở giữa tế bào và mỗi cặp có một chiếc đi về mỗi cực. Mỗi tế bào trong hai tế bào lúc này là đơn bội, dù các nhiễm sắc thể của nó vẫn còn hai chromatid.</p>
      <p><b>Giảm phân II</b> tách các chromatid chị em, khá giống nguyên phân. Kết quả: bốn tế bào đơn bội.</p>
      <table class="data">
        <tr><th>trong hình</th><th>tế bào</th><th>nhiễm sắc thể mỗi tế bào</th><th>chromatid mỗi nhiễm sắc thể</th><th>DNA mỗi tế bào</th></tr>
        ${stageRow("trước giảm phân I", 0)}${stageRow("sau giảm phân I", 3)}${stageRow("sau giảm phân II", 5)}
      </table>
      <p>DNA mỗi tế bào được tính theo đơn vị là lượng DNA của một giao tử. Nguyên phân giữ nguyên số nhiễm sắc thể và tạo ra các tế bào giống hệt nhau; giảm phân làm giảm một nửa số đó và tạo ra các tế bào khác nhau. Thụ tinh nối hai giao tử đơn bội và khôi phục 2<i>n</i>.</p>
`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "Hai lần phân bào làm số lượng giảm một nửa",
  },
  {
    kicker: '5.2', title: "Trao đổi chéo", sub: "các nhiễm sắc thể tương đồng trao đổi đoạn",
    body: `
      <p class="lede">Khi các nhiễm sắc thể tương đồng đang bắt cặp ở đầu giảm phân I, các chromatid không phải chị em trao đổi các đoạn tương ứng cho nhau. Đây là <b>trao đổi chéo</b>.</p>
      <p>Cặp nhiễm sắc thể tương đồng bắt cặp, gồm bốn chromatid, tạo thành một <b>tứ tử</b>. Một chromatid của nhiễm sắc thể tương đồng màu đỏ và một chromatid của nhiễm sắc thể màu xanh đứt ở cùng một vị trí rồi nối với nhau. Điểm chúng bắt chéo nhau là <b>chiasma</b>.</p>
      <p>Trong hình, gene <i>A</i> nằm phía trên điểm trao đổi chéo và gene <i>B</i> nằm phía dưới. Nhiễm sắc thể màu đỏ mang <i>A</i> và <i>B</i>, nhiễm sắc thể màu xanh mang <i>a</i> và <i>b</i>. Sau giảm phân, bốn chromatid mang:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Các chromatid <b>tái tổ hợp</b> mang những tổ hợp allele mà không nhiễm sắc thể nào của cha hoặc mẹ có. Nhờ trao đổi chéo, mỗi nhiễm sắc thể mà giao tử nhận được là một bản ghép của hai nhiễm sắc thể tương đồng, chứ không phải bản sao của chiếc nào.</p>
      <p>Hai gene nằm xa nhau trên một nhiễm sắc thể có khả năng xảy ra trao đổi chéo giữa chúng cao hơn hai gene nằm gần nhau (5.4).</p>
`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "Trao đổi chéo giữa A và B",
  },
  {
    kicker: '5.2', title: "Sự phân li độc lập và thụ tinh ngẫu nhiên", sub: "nhiều tổ hợp hơn số người",
    body: `
      <p class="lede">Ở kì giữa I, mỗi cặp nhiễm sắc thể tương đồng xếp sao cho nhiễm sắc thể từ mẹ nằm ở bên này hoặc bên kia, độc lập với mọi cặp khác. Đây là <b>sự phân li độc lập</b>.</p>
      <p>Trong hình, cặp dài mang gene <i>A</i> và cặp ngắn mang gene <i>B</i>. Một cách xếp đưa <i>A B</i> về một cực và <i>a b</i> về cực kia. Cách xếp đối xứng của nó đưa <i>A b</i> và <i>a B</i> đi. Qua nhiều lần giảm phân, bốn loại giao tử phổ biến như nhau.</p>
      <p>Với <i>n</i> cặp có 2<sup><i>n</i></sup> tổ hợp. Với người, <i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>Thụ tinh ngẫu nhiên.</b> Bất kì trứng nào trong số này cũng có thể gặp bất kì tinh trùng nào, nên một cặp vợ chồng có thể tạo ra ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} hợp tử khác nhau, chưa kể trao đổi chéo còn tạo thêm nhiều loại nữa.</p>
      <p>Trao đổi chéo, phân li độc lập và thụ tinh ngẫu nhiên cùng làm cho mỗi cá thể con của sinh sản hữu tính là duy nhất về mặt di truyền (trừ các cặp sinh đôi cùng trứng), và cung cấp biến dị để chọn lọc tự nhiên tác động.</p>
`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "Hai cặp, hai cách sắp xếp",
  },
  {
    kicker: '5.3', title: "Quy luật phân li của Mendel", sub: "mỗi bên bố mẹ cho một allele",
    body: `
      <p class="lede">Mendel lai các cây đậu Hà Lan và đếm đời con. Khi ông lai các cây lai giữa cây hạt trơn và cây hạt nhăn, thế hệ tiếp theo (F<sub>2</sub>) có tỉ lệ khoảng 3 hạt trơn : 1 hạt nhăn.</p>
      <table class="data">
        <tr><th>tính trạng</th><th>trội</th><th>lặn</th><th>tỉ lệ</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>Một gene tồn tại ở nhiều allele: <i>R</i> (hạt trơn) và <i>r</i> (hạt nhăn). Cặp allele của một sinh vật là <b>kiểu gene</b> của nó; tính trạng mà nó biểu hiện là <b>kiểu hình</b>. <i>RR</i> và <i>rr</i> là <b>đồng hợp tử</b>, <i>Rr</i> là <b>dị hợp tử</b>. <i>R</i> là allele <b>trội</b>: hạt <i>Rr</i> có dạng trơn. <i>r</i> là allele <b>lặn</b>: chỉ biểu hiện ở <i>rr</i>.</p>
      <p><b>Quy luật phân li.</b> Hai allele của một gene phân li vào các giao tử khác nhau, mỗi loại chiếm một nửa số giao tử. Đó là giảm phân I: các nhiễm sắc thể tương đồng mang chúng đi về hai cực đối diện.</p>
      <p><b>Bảng Punnett</b> cho mỗi loại trứng kết hợp với mỗi loại tinh trùng: <i>Rr</i> × <i>Rr</i> cho 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>, tức 3 trơn : 1 nhăn.</p>
      <p>Một hạt trơn có thể là <i>RR</i> hoặc <i>Rr</i>. <b>Phép lai phân tích</b> với cây <i>rr</i> cho biết kiểu gene nào: <i>RR</i> cho toàn bộ đời con hạt trơn, <i>Rr</i> cho một nửa hạt nhăn.</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "Hai gene và các quy tắc xác suất", sub: '9 : 3 : 3 : 1',
    body: `
      <p class="lede">Các gene nằm trên những nhiễm sắc thể khác nhau di truyền độc lập với nhau: đó là <b>quy luật phân li độc lập</b> của Mendel, kết quả của việc các cặp nhiễm sắc thể xếp hàng độc lập (5.2).</p>
      <p>Vì vậy có thể xét từng gene một rồi kết hợp bằng hai quy tắc:</p>
      <p><b>Quy tắc nhân.</b> Với các biến cố độc lập, P(<i>A</i> và <i>B</i>) = P(<i>A</i>) × P(<i>B</i>).<br><b>Quy tắc cộng.</b> Với các biến cố xung khắc, P(<i>A</i> hoặc <i>B</i>) = P(<i>A</i>) + P(<i>B</i>).</p>
      <p><b>Ví dụ.</b> <i>RrYy</i> × <i>RrYy</i>, với hạt vàng (<i>Y</i>) trội so với hạt xanh (<i>y</i>). Mỗi gene riêng lẻ cho 3/4 trội, 1/4 lặn:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>kiểu hình</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>trên 16</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Quy tắc cộng giúp tìm thể dị hợp tử: từ <i>Rr</i> × <i>Rr</i>, <i>Rr</i> xuất hiện do trứng <i>R</i> với tinh trùng <i>r</i> hoặc trứng <i>r</i> với tinh trùng <i>R</i>, ¼ + ¼ = ½.</p>
      <p>Các quy tắc này dùng được ở những trường hợp bảng Punnett không làm nổi: từ <i>AaBbCc</i> × <i>AaBbCc</i>, P(<i>aabbcc</i>) = (¼)³ = 1/64.</p>
      <p>Trong hình, hình dạng của mỗi hạt chính là hình dạng của nó; màu trắng biểu thị hạt vàng và màu xám biểu thị hạt xanh.</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "Kiểm định tỉ lệ: chi bình phương", sub: "sự chênh lệch chỉ do ngẫu nhiên?",
    body: `
      <p class="lede">Số liệu thực tế không bao giờ khớp hoàn toàn với tỉ lệ dự đoán. <b>Kiểm định chi bình phương</b> cho biết sự chênh lệch có đủ nhỏ để coi là do ngẫu nhiên hay không.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>trong đó <i>o</i> là số đếm quan sát được của mỗi lớp và <i>e</i> là số đếm kì vọng. <b>Giả thuyết không</b> ở đây: hai gene phân li độc lập, nên F<sub>2</sub> có tỉ lệ 9 : 3 : 3 : 1. Mendel đã đếm ${M.NTOT} hạt:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>tổng</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>Bậc tự do = số lớp − 1 = ${M.CHI.df}. Theo bảng công thức, giá trị tới hạn tại <i>p</i> = 0.05 là ${M.CRIT[3]}. Vì ${f(M.CHI2)} < ${M.CRIT[3]}, ta <b>không bác bỏ</b> giả thuyết không: những độ lệch cỡ này là do ngẫu nhiên.</p>
      <p>Nếu χ² lớn hơn giá trị tới hạn thì giả thuyết bị bác bỏ: các gene có thể liên kết (5.4), hoặc một kiểu gene nào đó có thể sống sót kém hơn. Hãy dùng số đếm, không dùng phần trăm; và việc không bác bỏ chỉ ủng hộ một giả thuyết chứ không chứng minh nó.</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "Quan sát so với kì vọng",
  },
  {
    kicker: '5.4', title: "Các gene liên kết và đơn vị bản đồ", sub: "các gene di truyền cùng nhau",
    body: `
      <p class="lede">Các gene nằm gần nhau trên cùng một nhiễm sắc thể là gene <b>liên kết</b>: chúng có xu hướng di truyền cùng nhau và không phân li độc lập.</p>
      <p>Chỉ có trao đổi chéo giữa chúng mới tách chúng ra. Trong hình, trao đổi chéo giữa <i>A</i> và <i>B</i> tạo ra các chromatid tái tổ hợp; trao đổi chéo ngoài đoạn đó thì giữ nguyên các tổ hợp như cũ.</p>
      <p><b>Phép lai phân tích.</b> Một con ruồi nhận <i>A B</i> từ một bên bố mẹ và <i>a b</i> từ bên kia được lai với <i>aabb</i>. Nếu các gene phân li độc lập thì bốn lớp sẽ có tỉ lệ 1 : 1 : 1 : 1. Nhưng thực tế không phải vậy:</p>
      <table class="data">
        <tr><th>đời con</th><th>số lượng</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF là <b>tần số tái tổ hợp</b>. Một <b>đơn vị bản đồ</b> (centimorgan) ứng với 1% tái tổ hợp, nên <i>A</i> và <i>B</i> cách nhau ${+(M.RF * 100).toFixed(1)} đơn vị bản đồ. Càng xa nhau, càng có nhiều trao đổi chéo xảy ra giữa chúng: tần số càng cao. Tần số không bao giờ vượt quá 50%, là giá trị của các gene không liên kết.</p>
      <p><b>Lập bản đồ.</b> Nếu <i>A</i>–<i>B</i> là ${M.MAP3.AB}, <i>B</i>–<i>C</i> là ${M.MAP3.BC} và <i>A</i>–<i>C</i> là ${M.MAP3.AC}, thì ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}: thứ tự là <i>A</i>–<i>B</i>–<i>C</i>.</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Vị trí xảy ra trao đổi chéo",
  },
  {
    kicker: '5.4', title: "Các gene liên kết giới tính", sub: "con trai nhận X từ mẹ",
    body: `
      <p class="lede">Ở người và ruồi giấm, con cái là XX và con đực là XY. Các gene trên nhiễm sắc thể X là gene <b>liên kết giới tính (liên kết X)</b>; nhiễm sắc thể Y nhỏ mang rất ít gene.</p>
      <p>Con đực chỉ có một X, nên allele nào nó mang cũng biểu hiện, dù trội hay lặn. Con cái chỉ biểu hiện tính trạng lặn liên kết X khi cả hai nhiễm sắc thể X đều mang allele đó; nếu chỉ có một bản sao thì nó là <b>người mang gene (thể mang)</b>.</p>
      <p><b>Những con ruồi của Morgan.</b> Mắt trắng (<i>r</i>) là allele lặn liên kết X. Một con cái mang gene X<sup><i>R</i></sup>X<sup><i>r</i></sup> × một con đực mắt đỏ X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>con gái</th><th>con trai</th></tr>
        <tr><td>mắt đỏ</td><td>tất cả (một nửa là thể mang)</td><td>một nửa</td></tr>
        <tr><td>mắt trắng</td><td>không có</td><td>một nửa</td></tr>
      </table>
      <p>Người bố truyền X của mình cho mọi con gái và truyền Y cho mọi con trai. Vì vậy tính trạng lặn liên kết X phổ biến ở nam hơn nhiều, thường truyền sang nam qua người mẹ mang gene, và không bao giờ truyền từ bố sang con trai.</p>
      <p>Ví dụ ở người: mù màu đỏ–lục và bệnh máu khó đông.</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "Vượt ra ngoài trội hoàn toàn", sub: "nhiều kiểu di truyền",
    body: `
      <p class="lede">Tỉ lệ của Mendel giả định một gene, hai allele, một allele trội và một tính trạng. Nhiều tính trạng phá vỡ một trong các giả định đó.</p>
      <table class="data">
        <tr><th>kiểu</th><th>điều xảy ra</th><th>ví dụ</th></tr>
        <tr><td><b>trội không hoàn toàn</b></td><td>thể dị hợp tử có kiểu hình trung gian</td><td>hoa mõm sói đỏ × trắng cho hoa hồng; F<sub>2</sub> 1 đỏ : 2 hồng : 1 trắng</td></tr>
        <tr><td><b>đồng trội</b></td><td>cả hai allele đều biểu hiện đầy đủ</td><td><i>I<sup>A</sup>I<sup>B</sup></i>: nhóm máu AB</td></tr>
        <tr><td><b>đa allele</b></td><td>quần thể có nhiều hơn hai allele</td><td>ABO: <i>I<sup>A</sup></i>, <i>I<sup>B</sup></i>, <i>i</i></td></tr>
        <tr><td><b>đa gene</b></td><td>nhiều gene cộng gộp tác động</td><td>chiều cao, màu da ở người</td></tr>
        <tr><td><b>đa hiệu</b></td><td>một gene ảnh hưởng đến nhiều tính trạng</td><td>allele gây bệnh hồng cầu hình liềm</td></tr>
      </table>
      <p><b>Đa gene.</b> Trong hình, ba gene, mỗi allele viết hoa thêm một đơn vị của tính trạng. <i>AaBbCc</i> × <i>AaBbCc</i> cho 64 tổ hợp có khả năng như nhau, và số allele viết hoa phân bố theo hình chuông, ${M.POLY_COUNTS.join(' : ')}. Khi có thêm nhiều gene và tác động của môi trường, các bậc này mờ dần thành biến dị liên tục.</p>
      <p><b>Đa hiệu.</b> Allele hồng cầu hình liềm làm thay đổi một amino acid của hemoglobin. Các ảnh hưởng của nó gồm hồng cầu hình liềm, thiếu máu, đau, tổn thương nhiều cơ quan và, ở thể dị hợp tử, khả năng kháng sốt rét.</p>
      <p>Những tính trạng như vậy không cho tỉ lệ của Mendel; kiểm định chi bình phương với tỉ lệ 3 : 1 hoặc 9 : 3 : 3 : 1 sẽ bác bỏ chúng.</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "Ba gene tác động cộng gộp",
  },
  {
    kicker: '5.4', title: "Các gene ngoài nhân", sub: "ti thể đi cùng tế bào trứng",
    body: `
      <p class="lede">Ti thể và lục lạp có DNA riêng. Các gene của chúng không tuân theo các quy luật của Mendel.</p>
      <p>Những bào quan này không được chia bởi giảm phân. Chúng được phân chia ngẫu nhiên cho các tế bào con và giao tử, cùng với tế bào chất.</p>
      <p>Ở người và các động vật khác, ti thể của hợp tử đến từ trứng. Tinh trùng mang nhân vào; số ít ti thể của nó, ở đoạn giữa, bị phân hủy trong trứng. Vì vậy một tính trạng được mã hóa trong DNA ti thể được <b>di truyền theo dòng mẹ</b>:</p>
      <table class="data">
        <tr><th>bố hoặc mẹ có tính trạng</th><th>những người con có thể thừa hưởng</th></tr>
        <tr><td>mẹ</td><td>con trai và con gái</td></tr>
        <tr><td>bố</td><td>không có</td></tr>
      </table>
      <p>Ví dụ: bệnh thần kinh thị giác di truyền Leber, một chứng mất thị lực do đột biến ở các gene của ti thể.</p>
      <p>Ở thực vật, lục lạp được phân chia ngẫu nhiên cho các tế bào có thể tạo ra những mảng xanh và trắng trên lá (lá đốm).</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "Thụ tinh và ti thể của ai",
  },
  {
    kicker: '5.5', title: "Ảnh hưởng của môi trường lên kiểu hình", sub: "một kiểu gene, nhiều hơn một kiểu hình",
    body: `      <p class="lede">Kiểu hình được tạo ra bởi gene và môi trường cùng tác động. Một kiểu gene cho các kiểu hình khác nhau trong những môi trường khác nhau được gọi là <b>tính mềm dẻo kiểu hình</b>.</p>
      <p><b>Nhiệt độ và giới tính.</b> Nhiều loài rùa không có nhiễm sắc thể giới tính; nhiệt độ của trứng trong quá trình phát triển quyết định giới tính. Ở loài mô hình trong hình, trứng ở dưới nhiệt độ ngưỡng, ${M.TSD.pivot} °C, nở ra chủ yếu là con đực, còn trên nhiệt độ đó chủ yếu là con cái: ở 27 °C, ${pct(M.female(27))} là con cái; ở 31 °C, ${pct(M.female(31))}.</p>
      <table class="data">
        <tr><th>môi trường</th><th>tác động</th></tr>
        <tr><td>pH của đất</td><td>hoa cẩm tú cầu nở màu xanh trong đất chua, màu hồng trong đất kiềm</td></tr>
        <tr><td>nhiệt độ</td><td>thỏ Himalaya mọc lông sẫm màu ở những chỗ da lạnh (tai, mũi, bàn chân)</td></tr>
        <tr><td>mùa</td><td>cáo Bắc Cực mọc bộ lông trắng vào mùa đông, nâu vào mùa hè</td></tr>
        <tr><td>chế độ ăn</td><td>chế độ ăn ít phenylalanine ngăn ngừa chứng khuyết tật trí tuệ do PKU</td></tr>
        <tr><td>dinh dưỡng</td><td>chiều cao của người</td></tr>
      </table>
      <p>Enzyme tạo sắc tố của thỏ nhạy cảm với nhiệt độ: nó chỉ hoạt động ở nơi cơ thể lạnh. Chế độ ăn không làm thay đổi kiểu gene PKU; kiểu hình thì có thay đổi.</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "Nhiệt độ ấp quyết định giới tính",
  },
  {
    kicker: '5.6', title: "Nhiễm sắc thể và rối loạn phân li", sub: "khi giảm phân phân chia sai",
    body: `      <p class="lede">Gene nằm trên nhiễm sắc thể, và sự vận động của nhiễm sắc thể trong giảm phân giải thích các định luật Mendel: đây là <b>thuyết di truyền nhiễm sắc thể</b>. Khi những vận động đó xảy ra sai sót, giao tử sẽ có số lượng nhiễm sắc thể không đúng.</p>
      <p><b>Không phân li</b> là sự không tách nhau ra: các nhiễm sắc thể tương đồng trong giảm phân I, hoặc các chromatid chị em trong giảm phân II.</p>
      <table class="data">
        <tr><th>xảy ra lỗi ở</th><th>giao tử</th></tr>
        <tr><td>giảm phân I</td><td>hai giao tử <i>n</i> + 1, hai giao tử <i>n</i> − 1</td></tr>
        <tr><td>giảm phân II (một tế bào)</td><td>hai giao tử <i>n</i>, một giao tử <i>n</i> + 1, một giao tử <i>n</i> − 1</td></tr>
      </table>
      <p>Giao tử <i>n</i> + 1 thụ tinh với giao tử bình thường tạo ra <b>thể tam nhiễm</b> (2<i>n</i> + 1); giao tử <i>n</i> − 1 tạo ra <b>thể một nhiễm</b> (2<i>n</i> − 1).</p>
      <table class="data">
        <tr><th>tình trạng</th><th>nhiễm sắc thể</th></tr>
        <tr><td>hội chứng Down, tam nhiễm 21</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>hội chứng Turner, một X</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>hội chứng Klinefelter</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>Hầu hết các thay đổi khác về số lượng nhiễm sắc thể đều gây chết trước khi sinh. Nguy cơ tam nhiễm 21 tăng theo tuổi của người mẹ.</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "Rối loạn phân li ở giảm phân I",
  },
  {
    kicker: '5.6', title: "Phả hệ và các bệnh di truyền ở người", sub: "đọc sự di truyền từ một gia đình",
    body: `      <p class="lede"><b>Phả hệ</b> biểu thị một tính trạng qua các thế hệ trong gia đình: hình vuông là nam, hình tròn là nữ, kí hiệu tô đậm là người mắc bệnh; đường ngang nối cha mẹ, đường dọc dẫn đến các con của họ.</p>
      <p><b>Cách suy luận.</b> II-2 mắc bệnh, nhưng cha mẹ anh không mắc. Vậy tính trạng này là lặn, và anh có kiểu gene <i>aa</i>. Mỗi người cha mẹ đã cho anh một allele <i>a</i> trong khi biểu hiện <i>A</i>: cả hai đều là <i>Aa</i>. Các con của anh không mắc bệnh nhưng nhận một allele <i>a</i> từ anh: <i>Aa</i>.</p>
      <p>Chị gái không mắc bệnh của anh, II-1, có kiểu gene <i>AA</i> hoặc <i>Aa</i>. Trong số các con không mắc bệnh của phép lai <i>Aa</i> × <i>Aa</i>, 2 trên 3 có kiểu gene <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>kiểu</th><th>dấu hiệu</th><th>ví dụ</th></tr>
        <tr><td>lặn trên nhiễm sắc thể thường</td><td>bỏ qua một số thế hệ; con mắc bệnh của cha mẹ không mắc bệnh</td><td>bệnh xơ nang, bệnh hồng cầu hình liềm</td></tr>
        <tr><td>trội trên nhiễm sắc thể thường</td><td>mọi người mắc bệnh đều có cha hoặc mẹ mắc bệnh</td><td>bệnh Huntington</td></tr>
        <tr><td>lặn liên kết X</td><td>chủ yếu là nam, truyền qua người mẹ mang gene bệnh</td><td>bệnh máu khó đông</td></tr>
        <tr><td>ty thể</td><td>từ mẹ truyền cho tất cả các con</td><td>LHON</td></tr>
      </table>
      <p>Xét nghiệm di truyền và tư vấn di truyền đặt ra các vấn đề về đạo đức, xã hội và y học: ai nên biết kết quả, và làm gì với kết quả đó.</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "Phả hệ của tính trạng lặn trên nhiễm sắc thể thường",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "Tế bào và các tế bào con sau mỗi lần phân bào. Một tế bào lưỡng bội cho hai tế bào sau giảm phân I và bốn tế bào sau giảm phân II.", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["nhiễm sắc thể mỗi tế bào", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "Hai cặp tương đồng, một cặp dài và một cặp ngắn. Mỗi nhiễm sắc thể gồm hai chromatid chị em cho đến khi giảm phân II tách chúng ra.", facts: s => { const k = stage(s); return [["chromatid mỗi nhiễm sắc thể", `${M.COUNTS[k][2]}`], ["DNA mỗi tế bào", `${M.DNA[k]} × của một giao tử`], ["ở người", `2n = ${H2}, n = ${HN}`]]; } },
  tetrad: { text: "Một cặp tương đồng ở kì đầu I: bốn chromatid, hai chromatid chị em màu đỏ và hai màu xanh. Gene A và B nằm trên nhiễm sắc thể tương đồng màu đỏ; a và b nằm trên nhiễm sắc thể màu xanh.", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "Trao đổi chéo: một chromatid đỏ và một chromatid xanh đứt tại cùng một điểm rồi nối vào nhau, hoán đổi mọi phần bên dưới điểm đó.", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "Hai cặp tương đồng ở kì giữa I. Phía nào mà nhiễm sắc thể đỏ của một cặp hướng về là ngẫu nhiên, và không phụ thuộc vào cặp kia.", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A với B, a với b" : "A với b, a với B"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "Bốn loại giao tử. Mỗi cách xếp hàng cho hai loại; qua nhiều lần giảm phân, cả bốn loại đều phổ biến như nhau.", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["người, n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Giao tử của cây Rr: một nửa mang R, một nửa mang r, vì các nhiễm sắc thể tương đồng mang chúng tách nhau ra trong giảm phân I. Đỏ: R; trắng: r.", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Mỗi ô vuông là một lần thụ tinh, có khả năng như nhau: một allele từ trứng, một allele từ tinh trùng.", facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} trên 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Hạt của đời con. RR và Rr là hạt trơn, rr là hạt nhăn.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "Bốn loại giao tử của cây RrYy, mỗi loại một phần tư, vì hai gene nằm trên các nhiễm sắc thể khác nhau. Các quả cầu đỏ là các allele trội R và Y.", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "Mười sáu lần thụ tinh có khả năng như nhau, mỗi lần 1/4 × 1/4 = 1/16.", facts: s => [['filled', `${filledOf(s, M.DI, M.DI.run, 16)} trên 16`]] },
  diSeeds: { text: "Đời con. Hình dạng: trơn hoặc nhăn. Màu: trắng là vàng, xám là xanh lục.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "Bốn kiểu hình đếm được từ bảng ô vuông: 9 : 3 : 3 : 1.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "Số liệu của Mendel ở F₂ của phép lai hai tính trạng, được đếm dần khi hình chạy.", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "Tỉ lệ 9 : 3 : 3 : 1 dự đoán gì với cùng số hạt: tổng số nhân với 9/16, 3/16, 3/16 và 1/16.", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e, so với giá trị tới hạn với 3 bậc tự do tại p = 0.05. Dưới đường này: không bác bỏ giả thuyết không.", facts: () => [['χ²', f(M.CHI2)], ["giá trị tới hạn", `${M.CRIT[3]}`], ['conclusion', "không bác bỏ"]] },
  linkChroms: { text: "Một chromatid của mỗi nhiễm sắc thể tương đồng: A và B trên chromatid đỏ, a và b trên chromatid xanh. Trao đổi chéo hoán đổi mọi phần bên phải nó.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["trao đổi chéo tại", f(x, 1)], ["A tại", `${M.LINK.A}`], ["B tại", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "Vị trí xảy ra trao đổi chéo của lần giảm phân này. Chỉ trao đổi chéo giữa hai gene mới tái tổ hợp chúng, nên các gene càng xa nhau thì tái tổ hợp càng thường xuyên.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["giữa A và B", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "Phép lai phân tích ruồi AaBb với aabb. Các lớp bố mẹ nhiều hơn hẳn các lớp tái tổ hợp: các gene liên kết với nhau.", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} đơn vị bản đồ`]] },
  sexGametes: { text: "Trứng của mẹ mang Xᴿ hoặc Xʳ; tinh trùng của cha mang Xᴿ hoặc Y của ông.", facts: () => [['eggs', "Xᴿ, Xʳ"], ['sperm', "Xᴿ, Y"]] },
  sexCells: { text: "Mỗi lần thụ tinh. Trứng gặp X của cha tạo con gái; gặp Y của cha tạo con trai.", facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} trên 4`]] },
  eyes: { text: "Mắt của đời con: đỏ hoặc trắng. Mọi con gái đều có mắt đỏ; một nửa số con trai có mắt trắng.", facts: () => [['daughters', "tất cả đều đỏ"], ['sons', "1/2 đỏ, 1/2 trắng"]] },
  polyDots: { text: "Mỗi chấm là một trong 64 cá thể con có khả năng như nhau, nằm ở cột ứng với số allele trội của nó.", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "Số lượng kì vọng: số cách để có k allele trội trong 6 lần chọn.", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "Trứng: nhân của nó và toàn bộ tế bào chất mà hợp tử bắt đầu có.", facts: () => [['gives', "nhân, tế bào chất, ti thể"]] },
  eggMito: { text: "Các ty thể của trứng, mỗi ty thể có DNA riêng. Chỉ những ty thể này được đời con giữ lại.", facts: () => [["trong hình", `${M.MITO.egg}`]] },
  sperm: { text: "Tinh trùng. Đầu của nó mang nhân của cha vào trứng; đuôi ở lại bên ngoài.", facts: () => [['gives', "một nhân đơn bội"]] },
  spermMito: { text: "Các ty thể của tinh trùng nằm ở đoạn giữa, cung cấp năng lượng cho đuôi. Trong trứng, chúng bị phá hủy.", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "Tỉ lệ trứng nở ra con cái theo nhiệt độ ấp, với một loài rùa mô hình có nhiệt độ ngưỡng là 29 °C.", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "Một ổ trứng được ấp ở nhiệt độ đã đánh dấu: màu đỏ nở ra con cái, màu xanh là con đực. Cùng gene; nhiệt độ quyết định.", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "Tế bào đang phân chia và các tế bào con. Sau khi không phân li ở giảm phân I, một tế bào con có cả hai nhiễm sắc thể tương đồng và tế bào kia không có chiếc nào.", facts: () => [['gametes', "n + 1, n + 1, n − 1, n − 1"]] },
  ndChroms: { text: "Một cặp tương đồng không tách nhau ở giảm phân I: cả hai đi về cùng một cực. Sau đó giảm phân II tách các chromatid chị em như bình thường.", facts: () => [["ở người", "thể ba nhiễm 21: 47 nhiễm sắc thể"]] },
  pedUnaffected: { text: "Những người không mắc bệnh: kiểu gene AA hoặc Aa. Một số người có thể được xác định là người mang gene bệnh dựa vào họ hàng.", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2, mắc bệnh: aa, dù cả cha mẹ anh đều không mắc. Đó là dấu hiệu của tính trạng lặn.", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "Thứ tự xác định các kiểu gene: người con trai mắc bệnh trước, rồi đến cha mẹ anh, rồi đến các con của anh.", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
