// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Chọn lọc tự nhiên", sub: "quần thể thay đổi qua các thế hệ như thế nào",
    body: `
      <p class="lede">Một quần thể tiến hóa khi vốn gene của nó thay đổi từ thế hệ này sang thế hệ sau. Chọn lọc tự nhiên là sự thay đổi xảy ra khi một số tính trạng di truyền được để lại nhiều con cháu hơn những tính trạng khác.</p>
      <p>Trong hình, bướm đêm đậu trên vỏ cây bị muội than làm sẫm màu. Chim dễ tìm thấy các con bướm sáng màu và ăn chúng; các con sẫm màu khó bị nhìn thấy. Những con sống sót sinh sản và con của chúng giống chúng. Qua từng thế hệ, dạng sẫm màu lan rộng: ${M.MOTHS[0].n} trên ${Mo.n} con bướm lúc đầu, ${M.MOTHS[Mo.gens].n} sau ${Mo.gens} thế hệ.</p>
      <p>Không con bướm nào đổi màu. Chọn lọc tác động lên từng cá thể, nhưng chính <b>quần thể</b> mới tiến hóa.</p>
      <p>Chương này trình bày cách chọn lọc hoạt động và tác động lên cái gì, các lực khác làm thay đổi tần số allele (phiêu bạt di truyền, dòng gene, đột biến), mô hình Hardy–Weinberg về một quần thể không tiến hóa, các bằng chứng về tiến hóa và nguồn gốc chung, cách đọc các cây quan hệ, loài mới hình thành như thế nào và sự sống có thể đã bắt đầu ra sao.</p>
    `,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "Bướm đêm trên vỏ cây sẫm màu",
  },
  {
    kicker: '7.1', title: "Giới thiệu về chọn lọc tự nhiên", sub: "biến dị, di truyền, sinh sản quá mức, thành công khác biệt",
    body: `
      <p class="lede">Chọn lọc tự nhiên xuất phát từ bốn quan sát về bất kì quần thể nào.</p>
      <table class="data">
        <tr><th>1</th><td>Các cá thể <b>khác nhau</b> về tính trạng.</td></tr>
        <tr><th>2</th><td>Một phần biến dị đó là <b>di truyền được</b>: truyền từ bố mẹ sang con qua gene.</td></tr>
        <tr><th>3</th><td>Số con sinh ra nhiều hơn số có thể sống sót, nên các cá thể <b>cạnh tranh</b> nhau về nguồn sống hạn chế.</td></tr>
        <tr><th>4</th><td>Những cá thể có tính trạng di truyền phù hợp hơn với môi trường sẽ sống sót và sinh sản nhiều hơn.</td></tr>
      </table>
      <p>Vì vậy các tính trạng di truyền được ưu tiên trở nên phổ biến hơn ở thế hệ sau. <b>Môi trường</b> quyết định tính trạng nào được ưu tiên, và khi môi trường thay đổi thì hướng chọn lọc cũng thay đổi.</p>
      <p><b>Bướm đêm bạch dương.</b> Ở nước Anh thời công nghiệp, muội than làm thân cây sẫm màu và dạng sẫm màu trở nên phổ biến. Khi ô nhiễm không khí giảm, thân cây sáng lại và dạng sáng màu quay trở lại.</p>
      <p><b>Một mô hình.</b> Giả sử chim ăn ${pc(Mo.s)} số bướm sáng màu mỗi thế hệ và không ăn con sẫm màu nào. Nếu một tỉ lệ <i>f</i> là sẫm màu, thì tỉ lệ sẫm màu trong số những con sống sót là</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>thế hệ</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>sẫm màu, kì vọng</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>sẫm màu, trong hình</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>Chọn lọc không ngẫu nhiên, nhưng biến dị mà nó sàng lọc lại xuất hiện do đột biến ngẫu nhiên. Một con bướm không thể trở nên sẫm màu chỉ vì màu sẫm sẽ có lợi.</p>
    `,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "Dạng sẫm màu lan rộng",
  },
  {
    kicker: '7.2', title: "Chọn lọc tự nhiên tác động lên kiểu hình", sub: "chọn lọc định hướng, chọn lọc ổn định và chọn lọc phân hóa",
    body: `
      <p class="lede">Chọn lọc tác động lên <b>kiểu hình</b>, tức các tính trạng mà sinh vật biểu hiện, và qua đó tác động lên các gene tạo ra chúng. Áp lực chọn lọc đến từ môi trường: động vật ăn thịt, khí hậu, thức ăn, bệnh tật, đối thủ cạnh tranh.</p>
      <p>Trong mỗi khung, màu xám là phân bố của tính trạng trước chọn lọc, màu xanh là mức độ sống sót và sinh sản của từng giá trị tính trạng, còn màu đỏ là quần thể sau ${M.SEL.gens} thế hệ.</p>
      <table class="data">
        <tr><th>chọn lọc</th><th>ưu tiên</th><th>quần thể</th></tr>
        <tr><td><b>định hướng</b></td><td>một thái cực</td><td>giá trị trung bình dịch về phía đó</td></tr>
        <tr><td><b>ổn định</b></td><td>giá trị ở giữa</td><td>biến dị thu hẹp</td></tr>
        <tr><td><b>phân hóa</b></td><td>cả hai thái cực</td><td>tách thành hai dạng</td></tr>
      </table>
      <p><b>Định hướng.</b> Sau một trận hạn hán ở quần đảo Galápagos chỉ còn lại chủ yếu các hạt to và cứng, những con sẻ đất có mỏ sâu hơn sống sót tốt hơn, và độ sâu mỏ trung bình của thế hệ sau lớn hơn.</p>
      <p><b>Ổn định.</b> Trẻ sơ sinh có cân nặng rất thấp hoặc rất cao trước đây có tỉ lệ sống sót thấp hơn trẻ có cân nặng trung bình.</p>
      <p><b>Phân hóa.</b> Ở một loài sẻ châu Phi, những con có mỏ nhỏ ăn hạt mềm còn những con có mỏ lớn tách được hạt cứng; mỏ cỡ trung bình thì không làm tốt việc nào.</p>
      <p><b>Chọn lọc giới tính</b> ưu tiên các tính trạng giúp giành được bạn tình, chẳng hạn đuôi của chim công, kể cả khi chúng làm việc sống sót khó khăn hơn.</p>
    `,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "Ba cách làm thay đổi một quần thể",
  },
  {
    kicker: '7.3', title: "Chọn lọc nhân tạo", sub: "con người chọn cá thể được sinh sản",
    body: `
      <p class="lede">Trong <b>chọn lọc nhân tạo</b>, con người quyết định cá thể nào được sinh sản, chọn theo những tính trạng mình muốn. Cơ chế giống với chọn lọc tự nhiên; tác nhân chọn lọc là con người.</p>
      <p>Một nhà chọn giống giữ lại ${pc(A.keep)} cây cao nhất của vụ mùa làm bố mẹ ở mỗi thế hệ. Ở thế hệ 0, vụ mùa cao trung bình ${A.m0} cm; mọi cây được giữ lại đều cao ít nhất ${M.artCut(0).toFixed(1)} cm, và các cây được giữ lại cao trung bình ${(A.m0 + M.ART_GAIN).toFixed(1)} cm. Đời con của chúng cao trung bình ${M.ART_MEAN[1].toFixed(1)} cm: cao hơn, nhưng thấp hơn bố mẹ, vì một phần biến dị về chiều cao đến từ đất và nước chứ không phải từ gene.</p>
      <table class="data">
        <tr><th>thế hệ</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>chiều cao trung bình (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Chọn lọc chỉ sàng lọc những biến dị đã tồn tại và di truyền được.</p>
      <p><b>Một loài hoang dại, nhiều loại cây trồng.</b> Cải dại, <i>Brassica oleracea</i>, đã được chọn giống thành:</p>
      <table class="data">
        <tr><th>được chọn về</th><th>cây trồng</th></tr>
        <tr><td>lá</td><td>cải xoăn</td></tr>
        <tr><td>chồi ngọn</td><td>bắp cải</td></tr>
        <tr><td>chồi bên</td><td>cải bruxen</td></tr>
        <tr><td>hoa và thân</td><td>súp lơ xanh</td></tr>
        <tr><td>thân</td><td>su hào</td></tr>
      </table>
      <p>Các giống chó, đều có nguồn gốc từ chó sói, là một ví dụ khác. Sự khác biệt lớn giữa chúng hình thành chỉ trong vài nghìn năm.</p>
    `,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "Chọn giống từ một phần năm cá thể cao nhất",
  },
  {
    kicker: '7.4', title: "Di truyền quần thể", sub: "phiêu bạt di truyền, cổ chai quần thể, hiệu ứng người sáng lập và dòng gene",
    body: `
      <p class="lede">Tiến hóa là sự thay đổi <b>tần số allele</b> của một quần thể. Chọn lọc tự nhiên là một nguyên nhân; các yếu tố ngẫu nhiên, di cư và đột biến là những nguyên nhân khác.</p>
      <p><b>Đột biến</b> là nguồn tạo ra các allele mới; đó là nguyên liệu của tất cả các nhân tố còn lại.</p>
      <p><b>Phiêu bạt di truyền</b> là sự thay đổi ngẫu nhiên về tần số allele từ thế hệ này sang thế hệ sau, vì cá thể nào sinh sản được một phần là do may rủi. Nó mạnh nhất ở các quần thể nhỏ. Trong hình, mọi quần thể đều bắt đầu với <i>p</i> = ${M.DRIFT.p0}:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>allele bị mất hoặc cố định trước thế hệ ${M.DRIFT.gens}</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} trên ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} trên ${M.DRIFT.lines}</td></tr>
        <tr><td><i>p</i> ở thế hệ ${M.DRIFT.gens}</td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} đến ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>Phiêu bạt di truyền không xét đến độ thích nghi: một allele có hại có thể được cố định và một allele có lợi có thể bị mất. Nó làm giảm biến dị di truyền trong quần thể.</p>
      <p>Hai trường hợp của phiêu bạt di truyền. <b>Hiệu ứng thắt cổ chai</b>: thiên tai hoặc săn bắt quá mức làm quần thể chỉ còn vài cá thể sống sót, và các allele của chúng có thể không đại diện cho quần thể ban đầu. <b>Hiệu ứng người sáng lập</b>: một vài cá thể đến sống ở nơi mới, và quần thể mới chỉ mang các allele của chúng.</p>
      <p><b>Dòng gene</b> là sự di chuyển của các allele giữa các quần thể nhờ cá thể hoặc giao tử di cư. Nó làm các quần thể giống nhau hơn.</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "Phiêu bạt di truyền ở quần thể nhỏ và lớn",
  },
  {
    kicker: '7.5', title: "Cân bằng Hardy–Weinberg", sub: "một quần thể không tiến hóa",
    body: `
      <p class="lede">Với một gene có hai allele, gọi <i>p</i> là tần số của <i>A</i> và <i>q</i> là tần số của <i>a</i>. Khi đó</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>Nếu các giao tử kết hợp ngẫu nhiên, đời con <i>AA</i> cần nhận <i>A</i> từ cả hai bố mẹ, xác suất <i>p</i>²; <i>aa</i> là <i>q</i>²; <i>Aa</i> là <i>pq</i> theo hai cách, tức 2<i>pq</i>. Đó là hình vuông trong hình. Tần số allele không đổi qua các thế hệ nếu năm điều kiện sau được thỏa mãn:</p>
      <table class="data">
        <tr><td>quần thể lớn</td><td>không có phiêu bạt di truyền</td></tr>
        <tr><td>không di cư</td><td>không có dòng gene</td></tr>
        <tr><td>không đột biến</td><td>không có allele mới</td></tr>
        <tr><td>giao phối ngẫu nhiên</td><td>không chọn bạn tình</td></tr>
        <tr><td>không có chọn lọc tự nhiên</td><td>độ thích nghi như nhau</td></tr>
      </table>
      <p>Các quần thể thực hiếm khi thỏa mãn cả năm điều kiện. Phương trình này là một mô hình không (null model): quần thể nào lệch khỏi nó thì đang tiến hóa.</p>
      <p><b>Ví dụ.</b> Hoa trắng là tính trạng lặn. Trong một quần thể ở trạng thái cân bằng, ${M.HWX.white} trên ${M.HWX.n} cây có hoa trắng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>Vậy khoảng ${Math.round(hx.Aa * M.HWX.n)} trên ${M.HWX.n} cây có hoa tím nhưng mang allele hoa trắng, và ${Math.round(hx.AA * M.HWX.n)} là <i>AA</i>. Luôn bắt đầu từ <i>q</i>²: kiểu hình lặn là kiểu gene duy nhất quan sát được trực tiếp.</p>
      <p><b>Kiểm tra.</b> Một lần đếm thu được ${M.HWC.AA} <i>AA</i>, ${M.HWC.Aa} <i>Aa</i>, ${M.HWC.aa} <i>aa</i>. Khi đó <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)}, và trạng thái cân bằng dự đoán ${Math.round(hc.AA * M.HWC_N)}, ${Math.round(hc.Aa * M.HWC_N)}, ${Math.round(hc.aa * M.HWC_N)}. Có quá ít cá thể dị hợp: có yếu tố nào đó, chẳng hạn giao phối không ngẫu nhiên, đang tác động. Kiểm định chi bình phương cho biết sự chênh lệch có lớn hơn mức ngẫu nhiên hay không.</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "Bằng chứng tiến hóa", sub: "hóa thạch, giải phẫu, phân tử và địa lí",
    body: `
      <p class="lede">Tiến hóa được chứng minh bằng nhiều loại bằng chứng độc lập, và chúng khớp với nhau.</p>
      <p><b>Cấu trúc tương đồng</b> có chung nguồn gốc nhưng có thể khác chức năng. Trong hình, chi trước của người, mèo, cá voi và dơi được cấu tạo từ cùng các xương theo cùng thứ tự: một xương cánh tay, hai xương cẳng tay, các xương cổ tay, năm ngón. Chúng giống nhau vì được thừa hưởng từ tổ tiên chung, không phải vì công việc giống nhau.</p>
      <p><b>Cấu trúc tương tự</b> làm những việc giống nhau nhưng tiến hóa độc lập: cánh của chim và của côn trùng. Đó là <b>tiến hóa hội tụ</b>, và nó không phải bằng chứng về quan hệ họ hàng gần.</p>
      <p><b>Cấu trúc thoái hóa</b> là phần còn sót lại, đã thu nhỏ, của những cấu trúc từng có chức năng ở tổ tiên, chẳng hạn xương chậu nhỏ của cá voi.</p>
      <p><b>Hóa thạch.</b> Các lớp đá sâu hơn nhìn chung già hơn, và hóa thạch trong đó cho thấy sự thay đổi theo thời gian. <b>Định tuổi bằng phóng xạ</b> cho tuổi tuyệt đối. Potassium-40 có chu kì bán rã ${M.K40.half} tỉ năm; một tảng đá còn ${pc(M.K40.left)} lượng potassium-40 đã trải qua ${Math.log2(1 / M.K40.left)} chu kì bán rã, nên có tuổi khoảng ${M.K40_AGE} tỉ năm.</p>
      <p><b>Bằng chứng phân tử.</b> Trình tự DNA và protein của hai loài càng giống nhau thì chúng có tổ tiên chung càng gần đây. Cytochrome c của người và tinh tinh, một protein của chuỗi truyền electron, có trình tự amino acid giống hệt nhau.</p>
      <p><b>Địa lí sinh vật.</b> Các loài trên đảo giống với các loài ở đất liền gần nhất, như ở quần đảo Galápagos.</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "Một bộ xương, bốn công dụng",
  },
  {
    kicker: '7.7', title: "Tổ tiên chung", sub: "điều mà mọi tế bào sống đều có chung",
    body: `
      <p class="lede">Những đặc điểm chung của mọi sinh vật được giải thích tốt nhất bằng việc chúng cùng phát sinh từ một tổ tiên chung.</p>
      <p><b>Cả ba vực</b> (Vi khuẩn, Cổ khuẩn, Sinh vật nhân thực) đều có:</p>
      <table class="data">
        <tr><td>DNA và RNA</td><td>mang thông tin di truyền</td></tr>
        <tr><td>mã di truyền</td><td>các codon giống nhau quy định cùng các amino acid, với rất ít ngoại lệ</td></tr>
        <tr><td>ribosome</td><td>dịch mã mRNA thành protein</td></tr>
        <tr><td>các con đường chuyển hóa cốt lõi</td><td>ví dụ như đường phân</td></tr>
        <tr><td>màng sinh chất</td><td>lớp kép phospholipid</td></tr>
      </table>
      <p>Vì vậy một gene của người đặt vào vi khuẩn có thể được dịch mã thành protein của người.</p>
      <p><b>Tất cả sinh vật nhân thực</b> còn có chung những đặc điểm mà vi khuẩn không có, là bằng chứng cho thấy chúng cùng phát sinh từ một tổ tiên nhân thực:</p>
      <table class="data">
        <tr><td>bào quan có màng bao bọc</td><td>nhân, ti thể</td></tr>
        <tr><td>nhiễm sắc thể dạng thẳng</td><td>vi khuẩn có một nhiễm sắc thể dạng vòng</td></tr>
        <tr><td>gene chứa intron</td><td>bị loại khỏi RNA trước khi dịch mã</td></tr>
      </table>
      <p>Trong hình, các xung đỏ chạy từ một tổ tiên xuống từng tế bào: ribosome và mã mà chúng đọc được thừa hưởng, chứ không phải được phát minh ba lần.</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "Ba loại tế bào, một tổ tiên",
  },
  {
    kicker: '7.8', title: "Tiến hóa vẫn đang tiếp diễn", sub: "tính kháng thuốc tiến hóa ngay trước mắt ta",
    body: `
      <p class="lede">Mọi loài đều tiếp tục tiến hóa. Có thể thấy điều đó chỉ sau vài năm ở những loài có thế hệ ngắn và chọn lọc mạnh.</p>
      <p><b>Kháng kháng sinh.</b> Một mẻ nuôi cấy có ${M.BUGS[0].n} tế bào kháng thuốc trong tổng số ${Dr.n}. Mỗi lần xử lí tiêu diệt ${pc(Dr.kill)} số tế bào nhạy cảm và không diệt tế bào kháng thuốc nào; các tế bào sống sót phân chia và lấp đầy đĩa.</p>
      <table class="data">
        <tr><th>lần</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>số tế bào kháng thuốc, dự kiến</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>số tế bào kháng thuốc, trong hình</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>Kháng sinh không gây ra tính kháng thuốc. Các allele kháng thuốc đã xuất hiện từ trước nhờ đột biến ngẫu nhiên; thuốc chọn lọc chúng bằng cách tiêu diệt mọi tế bào khác.</p>
      <p>Điều tương tự xảy ra với côn trùng và thuốc trừ sâu, cỏ dại và thuốc diệt cỏ, tế bào khối u và hóa trị, HIV và thuốc kháng virus. Virus cúm biến đổi nhanh đến mức vắc-xin phải được làm lại mỗi năm. Các mầm bệnh tiến hóa để lây nhiễm sang vật chủ mới gây ra <b>bệnh mới nổi</b>.</p>
      <p>Hồ sơ hóa thạch và bộ gene ghi lại cùng sự thay đổi liên tục đó qua những khoảng thời gian dài hơn.</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "Các đợt kháng sinh",
  },
  {
    kicker: '7.9', title: "Phát sinh chủng loại", sub: "đọc và xây dựng cây tiến hóa",
    body: `
      <p class="lede"><b>Cây phát sinh chủng loại</b> hay <b>cladogram</b> là một giả thuyết về mối quan hệ giữa các nhóm theo dòng dõi.</p>
      <p>Mỗi <b>nút</b> là tổ tiên chung gần nhất của mọi nhóm nằm phía sau nó. Nút chung càng gần đây thì hai nhóm càng có quan hệ họ hàng gần. Xoay các nhánh quanh một nút không làm thay đổi gì.</p>
      <p><b>Nhánh (clade)</b> gồm một tổ tiên và tất cả hậu duệ của nó. Các nhánh được xác định bằng <b>đặc điểm phái sinh chung</b>, là những tính trạng xuất hiện ở tổ tiên chung của chúng. Ở đây mỗi thanh đỏ đánh dấu nơi một tính trạng xuất hiện:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>Nhóm ngoài</b>, là lưỡng tiêm (lancelet), không có tính trạng nào trong số này; nó cho biết trạng thái nào là nguyên thủy. Cây đơn giản nhất, với ít thay đổi nhất, được ưu tiên (<b>nguyên tắc tiết kiệm</b>).</p>
      <p>Cây được dựng từ hình thái và, đáng tin cậy hơn, từ trình tự DNA và protein. Cladogram chỉ cho thấy thứ tự phân nhánh; cây phát sinh chủng loại có thể chia độ dài nhánh theo thời gian hoặc theo mức độ thay đổi. <b>Đồng hồ phân tử</b> dùng tốc độ đột biến ổn định để ước tính thời điểm các dòng phân tách.</p>
      <p>Cây không phải là cái thang: báo không tiến hóa hơn cá ngừ. Mọi nhóm sinh vật còn sống đều đã tiến hóa trong khoảng thời gian bằng nhau.</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "Cây phân nhánh của động vật có xương sống",
  },
  {
    kicker: '7.10', title: "Hình thành loài", sub: "một loài tách thành hai",
    body: `      <p class="lede">Theo <b>khái niệm loài sinh học</b>, loài là một nhóm gồm các cá thể có thể giao phối với nhau trong tự nhiên và sinh ra đời con sống được, có khả năng sinh sản, nhưng không thể làm điều đó với các nhóm khác.</p>
      <p>Loài mới hình thành khi các quần thể bị <b>cách li sinh sản</b>. Các rào cản cách li:</p>
      <table class="data">
        <tr><th>trước hợp tử</th><td>môi trường sống, thời gian, tập tính ghép đôi, sự không khớp về cấu tạo cơ quan sinh sản, giao tử không kết hợp được</td></tr>
        <tr><th>sau hợp tử</th><td>con lai không sống được; con lai bất thụ (con la, từ ngựa và lừa); con lai có đời sau không phát triển được</td></tr>
      </table>
      <p><b>Hình thành loài khác khu vực địa lí</b>, như trong hình: một rào cản địa lí chia cắt quần thể. Không có dòng gene, hai nửa phân hóa do đột biến, phiêu bạt di truyền và chọn lọc. Nếu khi rào cản biến mất mà chúng không còn giao phối với nhau thì chúng là hai loài.</p>
      <p><b>Hình thành loài cùng khu vực địa lí</b> xảy ra mà không cần rào cản. Ở thực vật, lỗi trong giảm phân có thể tạo ra đời con <b>đa bội</b> không thể tạo con lai hữu thụ với loài gốc, tức là một loài mới chỉ trong một thế hệ.</p>
      <p><b>Nhịp độ.</b> Trong <b>thuyết tiến hóa từ từ</b>, loài biến đổi chậm và đều đặn; trong <b>thuyết cân bằng ngắt quãng</b>, giai đoạn ổn định kéo dài bị phá vỡ bởi thay đổi nhanh. <b>Bức xạ thích nghi</b> là sự xuất hiện nhanh của nhiều loài từ một tổ tiên khi có môi trường sống hoặc nguồn tài nguyên mới, như loài sẻ ở quần đảo Galápagos.</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "Một rào cản chia cắt quần thể",
  },
  {
    kicker: '7.11', title: "Biến dị và độ thích nghi trong quần thể", sub: "đa dạng là sự bảo hiểm của quần thể",
    body: `      <p class="lede">Biến dị di truyền của một quần thể quyết định khả năng sống sót của nó khi môi trường thay đổi. Chọn lọc chỉ có thể ưu tiên những allele đã có sẵn.</p>
      <p>Trong hình, một bệnh tàn rụi lan qua hai cánh đồng. Ở cánh đồng vô tính, mọi cây đều có cùng kiểu gene và không cây nào sống sót. Ở cánh đồng đa dạng, ${M.RESIST_N} trong ${M.PLOT_N} cây mang gene kháng bệnh và còn lại để gieo trồng lại.</p>
      <p>Điều này đã xảy ra ở Ireland vào thập niên 1840. Khoai tây được trồng bằng nhân giống vô tính, và bệnh tàn rụi khoai tây đã giết gần như tất cả, gây ra nạn đói.</p>
      <p><b>Độ thích nghi</b> là thành công sinh sản: số con mà một cá thể để lại sống sót đến tuổi sinh sản, so với các cá thể khác. Nó không phải sức mạnh hay tuổi thọ. <b>Độ thích nghi tương đối</b> lấy thành công của từng kiểu gene chia cho thành công cao nhất:</p>
      <table class="data">
        <tr><th>kiểu gene</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>số con</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>độ thích nghi tương đối</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>Độ thích nghi phụ thuộc vào môi trường. Ở nơi sốt rét phổ biến, người dị hợp tử về allele hồng cầu hình liềm kháng được sốt rét và có độ thích nghi cao nhất; ở nơi không có sốt rét, cũng allele đó chỉ gây bất lợi. <b>Ưu thế dị hợp tử</b> như vậy giữ cả hai allele trong quần thể.</p>`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "Bệnh tàn rụi ở cánh đồng vô tính và cánh đồng đa dạng",
  },
  {
    kicker: '7.12', title: "Nguồn gốc sự sống trên Trái Đất", sub: "từ các phân tử đơn giản đến tế bào",
    body: `      <p class="lede">Trái Đất hình thành cách đây khoảng ${M.ORIGIN.earth} tỉ năm. Bề mặt của nó quá khắc nghiệt đối với sự sống cho đến khoảng ${M.ORIGIN.hostile} tỉ năm trước, và bằng chứng hóa thạch sớm nhất về sự sống có tuổi khoảng ${M.ORIGIN.fossil} tỉ năm.</p>
      <p><b>Phân tử hữu cơ khi chưa có sự sống.</b> Năm ${M.ORIGIN.year}, Stanley Miller và Harold Urey đun sôi nước vào một bình chứa methane (CH<sub>4</sub>), ammonia (NH<sub>3</sub>) và hydrogen (H<sub>2</sub>), cho tia lửa điện đi qua như sấm sét, rồi làm lạnh các sản phẩm. Trong vòng một tuần, các amino acid đã hình thành. Những thí nghiệm như vậy cho thấy các monomer hữu cơ có thể hình thành từ phân tử vô cơ khi có năng lượng.</p>
      <p>Phân tử hữu cơ cũng có thể hình thành gần các miệng phun thủy nhiệt dưới đáy biển sâu, hoặc đến từ các thiên thạch.</p>
      <p>Một mô hình các bước:</p>
      <table class="data">
        <tr><th>1</th><td>tổng hợp phi sinh học các monomer: amino acid, nucleotide</td></tr>
        <tr><th>2</th><td>các monomer nối thành polymer, ví dụ trên đá nóng hoặc đất sét</td></tr>
        <tr><th>3</th><td>polymer được bao bọc trong màng: các <b>tế bào nguyên thủy</b> có hóa học bên trong</td></tr>
        <tr><th>4</th><td>các phân tử tự sao chép giúp sự di truyền trở nên khả thi</td></tr>
      </table>
      <p><b>Thế giới RNA.</b> RNA vừa lưu trữ được thông tin vừa xúc tác được phản ứng (ribozyme), nên có thể nó là vật chất di truyền đầu tiên, trước khi DNA và protein đảm nhận các vai trò đó.</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "Thí nghiệm Miller–Urey",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["độ dịch chuyển của giá trị trung bình", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `${f2(1 - (1 - M.SEL.narrow) * u)} × ban đầu`]] : [["đạt đỉnh tại", `±${f2(M.SEL.split * u)} SD`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "Vỏ cây bị muội than làm sẫm màu. Trên đó, con bướm đêm màu sáng nổi bật trước chim còn con màu tối thì không: môi trường quyết định màu nào được ưu tiên.", facts: () => [["bị ăn mỗi thế hệ", `${pc(Mo.s)} bướm sáng, không có bướm tối`]] },
  moths: { text: "Quần thể. Màu sắc có tính di truyền; con cái mang màu của bố mẹ. Những con bướm chuyển sang màu đỏ là những con màu sáng bị chim phát hiện; các chỗ trống được lấp đầy bởi đời con của những con sống sót.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "Tỉ lệ bướm tối màu qua mỗi thế hệ. Xám: điều mô hình dự đoán. Đỏ: điều đàn bướm này đã làm. Mức tăng nhanh nhất khi cả hai dạng đều phổ biến.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["sẫm màu, ở đây", f2(M.MOTHS[g].n / Mo.n)], ["sẫm màu, dự kiến", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "Độ thích nghi tương đối của từng giá trị tính trạng: các cá thể có giá trị đó sống sót và sinh sản tốt đến mức nào trong môi trường này. Chọn lọc định hình lại quần thể theo hướng các phần cao.", facts: () => [['scale', "phía trên của bảng = độ thích nghi cao nhất"]] },
  before: { text: "Phân bố của tính trạng lúc ban đầu: hầu hết các cá thể ở gần giữa, một vài cá thể ở hai cực.", facts: () => [['shape', "đường cong hình chuông"]] },
  directional: { text: "Chọn lọc định hướng: một cực được ưu tiên, nên toàn bộ phân bố dịch chuyển về phía đó.", facts: selFacts('directional') },
  stabilizing: { text: "Chọn lọc ổn định: các giá trị trung gian được ưu tiên còn hai cực bị loại, nên biến dị thu hẹp quanh giá trị trung bình không đổi.", facts: selFacts('stabilizing') },
  disruptive: { text: "Chọn lọc phân hóa: cả hai cực được ưu tiên hơn phần giữa, nên quần thể tách ra thành hai dạng.", facts: selFacts('disruptive') },
  crop: { text: "Chiều cao các cây của vụ mùa ở thế hệ hiện tại. Đường xám là điểm xuất phát của vụ mùa.", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["độ phân tán (SD)", `${A.sd} cm`]]; } },
  chosen: { text: `${pc(A.keep)} cây cao nhất, được giữ lại làm bố mẹ. Chỉ chúng sinh sản; phần còn lại bị loại bỏ.`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["trung bình của bố mẹ", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["trung bình của đời con", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "Chiều cao trung bình của vụ mùa. Mỗi thế hệ nó tăng bằng một nửa lợi thế của bố mẹ, tức nửa có tính di truyền.", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["mức tăng mỗi thế hệ", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `Sáu quần thể gồm ${M.DRIFT.small} cá thể (${2 * M.DRIFT.small} bản sao gene). Chỉ riêng ngẫu nhiên đã đẩy p lên xuống cho đến khi allele được cố định (p = 1) hoặc mất đi (p = 0).`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["cố định hoặc mất đi", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["lần đầu ở thế hệ", `${Math.min(...smallFix)}`]]; } },
  large: { text: `Sáu quần thể gồm ${M.DRIFT.large} cá thể. Cùng sự ngẫu nhiên đó, được lấy trung bình trên nhiều cá thể hơn rất nhiều, chỉ làm p thay đổi chút ít.`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["khoảng giá trị của p", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "Vốn gene: tần số allele trong các giao tử. Đỏ là A (p), xanh lam là a (q); p + q = 1. Dọc phía trên là tinh trùng; dọc bên cạnh là trứng.", facts: hwFacts },
  AA: { text: "Đồng hợp tử trội: tinh trùng A gặp trứng A, p × p.", facts: hwFacts },
  Aa: { text: "Dị hợp tử: tinh trùng A với trứng a, hoặc tinh trùng a với trứng A. Hai hình chữ nhật, mỗi hình pq: 2pq.", facts: hwFacts },
  aa: { text: "Đồng hợp tử lặn: q × q. Đây là kiểu gene duy nhất có thể đếm bằng mắt khi a là allele lặn, nên các bài toán bắt đầu từ đây.", facts: hwFacts },
  humerus: { text: "Xương cánh tay: một xương ở chi trước của mọi loài thú này, dù chi làm việc gì.", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "Xương quay và xương trụ: hai xương cẳng tay, dài ở cánh dơi, ngắn và rộng ở chân chèo của cá voi.", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "Các xương cổ tay nằm ở cùng một vị trí ở mọi chi.", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "Xương đốt bàn tay và xương đốt ngón: năm ngón. Dài và xòe ra ở dơi, nơi chúng giữ cánh; ngắn ở bàn chân mèo.", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "Màng sinh chất, một lớp kép phospholipid, bao quanh mọi tế bào. Tế bào thực vật và vi khuẩn còn có thành tế bào, làm từ các vật liệu khác nhau.", facts: () => [['in', "cả ba"]] },
  dna: { text: "DNA là vật chất di truyền của cả ba. Nhiễm sắc thể đơn của vi khuẩn có dạng vòng và nằm trong tế bào chất; các nhiễm sắc thể dạng thẳng của sinh vật nhân thực nằm trong nhân.", facts: () => [['DNA', "cả ba"], ['nucleus', "chỉ sinh vật nhân thực"]] },
  organelles: { text: "Ti thể, bào quan có màng bao bọc. Có ở sinh vật nhân thực, không bao giờ có ở vi khuẩn: bằng chứng cho thấy mọi sinh vật nhân thực có chung một tổ tiên.", facts: () => [['in', "tế bào thực vật và động vật"]] },
  ribo: { text: "Ribosome dịch mã mRNA thành protein ở mọi tế bào sống, đọc cùng một mã di truyền.", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "Tổ tiên chung và các dòng dõi bắt nguồn từ nó. Các sinh vật nhân thực có chung tổ tiên gần đây hơn với nhau so với với vi khuẩn.", facts: () => [["được tất cả thừa hưởng", "DNA, mã di truyền, ribosome, màng"]] },
  dish: { text: "Một đĩa nuôi cấy agar. Mỗi vòng, kháng sinh được thêm vào rồi rửa đi, và những cá thể sống sót mọc lại.", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "Vi khuẩn. Các tế bào xám nhạy cảm; các tế bào đỏ mang allele kháng thuốc xuất hiện trước đó do đột biến. Các tế bào phân chia truyền lại kiểu của mình.", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `Kháng sinh tiêu diệt ${pc(Dr.kill)} số tế bào nhạy cảm mỗi vòng và không diệt tế bào kháng thuốc nào. Nó chọn lọc; nó không gây đột biến.`, facts: () => [['kills', `${pc(Dr.kill)} tế bào nhạy cảm`]] },
  stem: { text: "Dòng dõi dẫn đến báo hoa mai, và các nút nơi các dòng dõi khác tách ra khỏi nó. Mỗi nút là một tổ tiên chung.", facts: s => [["thời gian đạt được", `${f2(M.treeS(s.c) / M.TREE.top)} quãng đường`]] },
  outgroup: { text: "Lưỡng tiêm (lancelet): động vật có dây sống nhưng không có xương sống. Là nhóm ngoài, nó không có tính trạng phái sinh nào, nên cho thấy trạng thái tổ tiên của từng tính trạng.", facts: () => [["đặc điểm phái sinh", "0 trên 5"]] },
  branches: { text: "Các nhóm phân loại ở đầu cành là các nhóm còn sống. Cá ngừ và báo hoa mai hiện đại như nhau; cây phát sinh loài ghi lại các dòng dõi tách nhau cách đây bao lâu, không cho biết nhóm nào cao hơn.", facts: () => M.TAXA.slice(1).map((t, i) => [t, `${i + 1} trong 5 tính trạng`]) },
  traits: { text: "Các đặc điểm phái sinh chung, mỗi đặc điểm xuất hiện một lần trên nhánh bên dưới nhánh có đặc điểm đó.", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "Nửa phía tây. Không có dòng gene từ phía đông, các đột biến, phiêu bạt di truyền và chọn lọc riêng của nó đẩy nó đi theo một hướng (đỏ).", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "Nửa phía đông, biến đổi theo hướng riêng của nó (xanh lam).", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "Một con sông mà các con vật không thể vượt qua: không có dòng gene. Khi sông biến mất, hai nhóm gặp nhau nhưng không còn giao phối với nhau: hai loài.", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "Một cánh đồng vô tính: mọi cây có cùng kiểu gene, nên mầm bệnh giết một cây thì giết tất cả.", facts: () => [['resistant', `0 trong ${M.PLOT_N}`]] },
  diverse: { text: "Một cánh đồng đa dạng: các kiểu gene khác nhau. Một số cây (xanh lam) mang gene kháng bệnh, nên quần thể sống sót qua bệnh tàn rụi.", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "Mũi tiến của mầm bệnh. Nó chỉ giết những cây không có allele kháng bệnh.", facts: s => [["trên khắp các cánh đồng", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "Bình đun sôi đại diện cho đại dương sơ khai. Đun nóng làm hơi nước đi vào bình khí.", facts: () => [['contents', 'water']] },
  atmosphere: { text: "Bình khí: methane, ammonia và hydrogen cùng hơi nước, một khí quyển khử. Các tia lửa giữa hai điện cực cung cấp năng lượng, như sấm sét.", facts: () => [['gases', "CH₄, NH₃, H₂, H₂O"], ['energy', "tia lửa điện"]] },
  condenser: { text: "Bộ ngưng tụ làm lạnh các khí để nước và các phân tử mới rơi trở lại ở dạng lỏng, như mưa.", facts: () => [['role', 'cooling']] },
  trap: { text: "Các mẫu được lấy ở đây. Chúng chứa các amino acid và những hợp chất hữu cơ khác mà lúc đầu chưa có.", facts: () => [['found', "amino acid"]] },
  molecules: { text: "Các phân tử đang tuần hoàn. Màu xám: các khí ban đầu và nước. Màu đỏ: các phân tử hữu cơ tạo ra trong tia lửa điện, được cuốn xuống nước.", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
