// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const G = M.GLU, P = M.PHASES, g1 = P[0], sp = P[1], g2 = P[2], mp = P[3];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Truyền thông tin giữa các tế bào và chu kì tế bào", sub: "tín hiệu và sự phân bào mà chúng kích hoạt",
    body: `
      <p class="lede">Các tế bào trao đổi với nhau bằng phân tử. Tín hiệu đến, thụ thể bắt lấy nó, và một chuỗi protein bên trong tế bào truyền tiếp cho đến khi có điều gì đó thay đổi: một gene được bật, một enzyme bắt đầu hoạt động, tế bào phân chia.</p>
      <p>Ở bên phải, một phân tử epinephrine gắn vào thụ thể trên tế bào gan. Bên trong, mỗi protein bật nhiều protein kế tiếp, nên một tín hiệu ở bề mặt cuối cùng tạo ra hàng nghìn enzyme hoạt động phân giải glycogen.</p>
      <p>Chương này theo dõi những tín hiệu như vậy: chúng đi xa đến đâu, thụ thể biến chúng thành đáp ứng như thế nào, điều gì xảy ra khi một con đường bị hỏng, và cơ chế điều hòa ngược giữ cơ thể ổn định ra sao. Sau đó chương chuyển sang đáp ứng quan trọng nhất đối với sự sinh trưởng và sửa chữa, tức chu kì tế bào, cùng các tín hiệu và điểm kiểm soát điều khiển nó. Khi những cơ chế kiểm soát này hỏng, kết quả là ung thư.</p>
`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: "Một tín hiệu, nhiều đáp ứng",
  },
  {
    kicker: '4.1', title: "Giao tiếp tế bào", sub: "qua tiếp xúc, tại chỗ và ở khoảng cách xa",
    body: `
      <p class="lede">Tín hiệu là một phân tử (<b>phối tử</b>) do một tế bào phóng thích và một tế bào khác phát hiện. Tùy khoảng cách phải truyền, sự truyền tín hiệu chia thành ba loại.</p>
      <p><b>Tiếp xúc trực tiếp.</b> Các tế bào động vật nối với nhau bằng <b>liên kết khe</b>, và các tế bào thực vật nối với nhau bằng <b>cầu sinh chất</b>, dùng chung tế bào chất: ion và các phân tử nhỏ đi thẳng qua. Tế bào cũng có thể truyền tín hiệu bằng cách chạm nhau, khi một protein trên bề mặt tế bào này gắn vào thụ thể của tế bào kia. Một tế bào miễn dịch trình diện kháng nguyên sẽ hoạt hóa tế bào T hỗ trợ theo cách này.</p>
      <p><b>Truyền tín hiệu cục bộ.</b> Một tế bào tiết ra chất điều hòa cục bộ khuếch tán đến các tế bào lân cận (truyền tín hiệu cận tiết). Các yếu tố sinh trưởng hoạt động theo cách này, và các morphogen trong phôi cho tế bào biết vị trí của mình. Ở xináp, một neuron phóng thích chất dẫn truyền thần kinh qua khe hẹp đến một đích duy nhất. Vi khuẩn cũng phóng thích tín hiệu: khi có đủ số tế bào, tín hiệu đạt đến ngưỡng và cả quần thể cùng đáp ứng (<b>cảm ứng mật độ</b>).</p>
      <p><b>Truyền tín hiệu đường dài.</b> Các tế bào nội tiết phóng thích <b>hormone</b> vào máu, và máu mang chúng đi khắp cơ thể: insulin, hormone sinh trưởng ở người, hormone tuyến giáp, testosterone và estrogen. Thực vật gửi hormone qua mô mạch, hoặc như ethylene, qua không khí.</p>
      <p>Tín hiệu đến nhiều tế bào nhưng chỉ những tế bào có <b>thụ thể</b> tương ứng mới đáp ứng. Trong hình, hormone đi qua tế bào không có thụ thể và tác động lên tế bào có thụ thể.</p>
`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: "Ba khoảng cách",
  },
  {
    kicker: '4.2', title: "Giới thiệu về truyền tín hiệu", sub: "tiếp nhận, truyền tín hiệu, đáp ứng",
    body: `
      <p class="lede">Mọi con đường truyền tín hiệu đều có ba giai đoạn. <b>Tiếp nhận</b>: phối tử gắn vào thụ thể. <b>Truyền đạt</b>: thụ thể đổi hình dạng và truyền tín hiệu qua một chuỗi phân tử. <b>Đáp ứng</b>: tế bào thực hiện một hoạt động nào đó.</p>
      <p>Thụ thể là một protein có vị trí gắn vừa với hình dạng và điện tích của phối tử, giống như trung tâm hoạt động của enzyme vừa với cơ chất. Vì vậy một tín hiệu chỉ tác động lên các tế bào có thụ thể của nó, và một phân tử có hình dạng tương tự có thể chặn hoặc bắt chước nó.</p>
      <p>Vị trí của thụ thể phụ thuộc vào phối tử:</p>
      <table class="data">
        <tr><th>phối tử</th><th>ví dụ</th><th>thụ thể</th></tr>
        <tr><td>phân cực hoặc lớn</td><td>epinephrine, insulin, hầu hết các peptide</td><td>nằm ở màng sinh chất, vị trí gắn ở phía ngoài</td></tr>
        <tr><td>nhỏ, không phân cực</td><td>hormone steroid (testosterone, estrogen), hormone tuyến giáp</td><td>ở tế bào chất hoặc nhân</td></tr>
      </table>
      <p>Ở bên trái, một phối tử tan trong nước không thể xuyên qua lớp kép; nó gắn vào thụ thể màng, và sự đổi hình dạng của thụ thể truyền đến một protein chuyển tiếp bên trong. Ở bên phải, một steroid khuếch tán qua lớp kép, gắn vào thụ thể trong tế bào chất, rồi cặp này vào nhân như một <b>nhân tố phiên mã</b> bật một gene.</p>
      <p>Các đáp ứng gồm thay đổi biểu hiện gene, hoạt tính enzyme, bộ khung tế bào, sự phân chia tế bào và sự chết của tế bào. Nhiều con đường đạt được điều đó nhờ <b>biến đổi protein</b>, thường là gắn thêm các nhóm phosphate, hết protein này đến protein khác.</p>
`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: "Hai vị trí của thụ thể",
  },
  {
    kicker: '4.3', title: "Các con đường truyền tín hiệu", sub: "chất truyền tin thứ cấp, kinase và sự khuếch đại",
    body: `
      <p class="lede">Epinephrine (adrenaline) báo cho tế bào gan giải phóng glucose. Nó không bao giờ vào tế bào; một chuỗi protein mang thông điệp của nó vào bên trong.</p>
      <p>Epinephrine gắn vào <b>thụ thể kết cặp protein G</b> (GPCR), xuyên màng bảy lần. Thụ thể đổi hình dạng và hoạt hóa một <b>protein G</b>, protein này đổi GDP lấy GTP và bật enzyme <b>adenylyl cyclase</b>. Enzyme đó biến ATP thành AMP vòng (<b>cAMP</b>), một <b>chất truyền tin thứ cấp</b>: nhỏ, tạo ra nhanh và khuếch tán trong tế bào chất. (Ca<sup>2+</sup> và IP<sub>3</sub> là chất truyền tin thứ cấp trong các con đường khác.)</p>
      <p>cAMP hoạt hóa <b>protein kinase A</b>. Một <b>kinase</b> chuyển nhóm phosphate từ ATP sang một protein khác, làm đổi hình dạng và hoạt tính của nó. Kinase phosphoryl hóa kinase, tạo thành <b>chuỗi phosphoryl hóa</b>, cho đến khi kinase cuối cùng hoạt hóa glycogen phosphorylase, enzyme cắt glucose khỏi glycogen. <b>Phosphatase</b> loại bỏ các nhóm phosphate, nên con đường tắt khi tín hiệu dừng.</p>
      <p><b>Sự khuếch đại.</b> Mỗi bước hoạt hóa nhiều bản sao của chất kế tiếp. Với các số liệu này cho từng bước:</p>
      <table class="data">
        <tr><th>một phân tử epinephrine tạo ra</th><th>phân tử</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>Các hệ số khuếch đại nhân với nhau: ${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}. Một chuỗi nhiều bước cũng cho nhiều vị trí hơn để điều hòa tín hiệu, và cho phép một tín hiệu phân nhánh đến nhiều đáp ứng.</p>
      <p>Các thụ thể khác hoạt động theo cách khác. <b>Thụ thể tyrosine kinase</b> ghép đôi khi phối tử gắn vào và tự phosphoryl hóa, khởi động nhiều con đường cùng lúc. <b>Kênh ion đóng mở nhờ phối tử</b> mở ra để cho ion đi qua.</p>
`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: "Chuỗi phản ứng của epinephrine",
  },
  {
    kicker: '4.3', title: "Những thay đổi trong con đường truyền tín hiệu", sub: "đột biến, thuốc và độc tố",
    body: `
      <p class="lede">Một đáp ứng chỉ tốt khi mọi mắt xích trong con đường của nó đều tốt. Thay đổi bất kì thành phần nào, bằng đột biến hoặc hóa chất, thì đáp ứng cũng thay đổi theo.</p>
      <p>Ở bên phải, ba bản sao của cùng một con đường nhận cùng một xung phối tử (đường màu xám):</p>
      <table class="data">
        <tr><th>con đường</th><th>điều gì thay đổi</th><th>đáp ứng</th></tr>
        <tr><td>bình thường</td><td>không có gì</td><td>bật khi phối tử còn gắn, tắt sau đó</td></tr>
        <tr><td>thụ thể bị chặn</td><td>một chất đối kháng chiếm vị trí gắn</td><td>không có, dù nhiều phối tử đến đâu</td></tr>
        <tr><td>chuỗi chuyển tiếp luôn bật</td><td>một đột biến làm chất chuyển tiếp luôn hoạt động</td><td>luôn bật, dù có hay không có phối tử</td></tr>
      </table>
      <p><b>Đột biến.</b> Một thay đổi ở vùng gắn của thụ thể có thể khiến nó không gắn được phối tử; một thay đổi ở chỗ khác có thể khiến nó truyền tín hiệu mà không cần phối tử. Một protein chuyển tiếp không còn tắt được sẽ liên tục ra lệnh cho tế bào phân chia; các protein Ras đột biến kiểu này có trong nhiều loại ung thư.</p>
      <p><b>Hóa chất.</b> Một <b>chất đối kháng</b> gắn vào thụ thể mà không hoạt hóa nó: thuốc chẹn beta chiếm các thụ thể epinephrine ở tim và làm hạ huyết áp, còn thuốc kháng histamine chặn các thụ thể histamine. Một <b>chất chủ vận</b> bắt chước phối tử. Độc tố tả làm biến đổi một protein G trong tế bào ruột khiến nó luôn hoạt động; cAMP luôn ở mức cao, tế bào bơm Cl<sup>−</sup> ra ngoài, nước đi theo, gây tiêu chảy nặng.</p>
      <p>Các bệnh cũng theo cùng logic đó: trong đái tháo đường type 2, tế bào đích đáp ứng yếu với insulin, nên tín hiệu vẫn được gửi đi nhưng đáp ứng không đủ.</p>
`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: "Một con đường, ba cách",
  },
  {
    kicker: '4.4', title: "Điều hòa ngược âm tính", sub: "một thay đổi kích hoạt sự điều chỉnh của chính nó",
    body: `      <p class="lede">Trong <b>điều hòa ngược âm</b>, đáp ứng chống lại sự thay đổi đã gây ra nó, đưa hệ thống trở về <b>giá trị đặt</b>. Nhờ đó cơ thể giữ cho đường huyết, nhiệt độ và cân bằng nước gần như không đổi: đó là <b>cân bằng nội môi</b>.</p>
      <p>Sau bữa ăn, đường huyết tăng. Các tế bào β ở tuyến tụy phát hiện điều này và tiết <b>insulin</b>. Insulin báo cho tế bào gan, cơ và mô mỡ hấp thu glucose, đồng thời báo cho gan dự trữ glucose dưới dạng glycogen, nên đường huyết giảm trở lại. Khi đường huyết xuống dưới giá trị đặt, các tế bào α tiết <b>glucagon</b>, gan phân giải glycogen và đường huyết lại tăng lên.</p>
      <table class="data">
        <tr><th>số phút sau bữa ăn</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>glucose (mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>insulin (µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>Đường huyết đạt đỉnh khoảng ${Math.round(M.GLU_PEAK_T)} phút sau bữa ăn và lại gần bằng ${G.set} mg/dL vào phút thứ ${G.ts[4]}. Insulin tăng cùng với glucose và giảm khi glucose đã trở lại mức cũ: cơ chế hiệu chỉnh tự tắt.</p>
      <p><b>Khi vòng điều hòa bị hỏng.</b> Ở bệnh đái tháo đường type 1, các tế bào β bị phá hủy và không có insulin được tạo ra (đường cong màu xám): đường huyết bắt đầu ở mức cao và vẫn cao. Trong bệnh Graves, kháng thể kích thích tuyến giáp giống như hormone điều hòa của chính nó; tuyến giáp tạo ra ngày càng nhiều hormone, nhưng hormone này không còn tắt được tín hiệu kích thích đó.</p>`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: "Đường huyết sau bữa ăn",
  },
  {
    kicker: '4.4', title: "Điều hòa ngược dương tính", sub: "một thay đổi tự thúc đẩy chính nó mạnh hơn",
    body: `      <p class="lede">Trong <b>điều hòa ngược dương</b>, đáp ứng khuếch đại sự thay đổi đã gây ra nó, đưa hệ thống ngày càng xa trạng thái ban đầu. Cơ chế này dùng cho những sự kiện phải hoàn tất nhanh, và phải có một yếu tố bên ngoài vòng điều hòa để kết thúc nó.</p>
      <p><b>Chuyển dạ.</b> Đầu em bé kéo giãn cổ tử cung. Các dây thần kinh báo về não, và thùy sau tuyến yên tiết <b>oxytocin</b>. Oxytocin làm tử cung co bóp mạnh hơn, làm cổ tử cung giãn nhiều hơn, rồi lại tiết thêm oxytocin. Trong hình, mỗi cơn co gấp ${M.POS.gain} lần cơn trước. Khi em bé ra đời, sự kéo giãn mất đi và vòng điều hòa dừng lại.</p>
      <p><b>Tiết sữa.</b> Trẻ bú kích thích các hormone làm sữa chảy ra, nên trẻ bú nhiều hơn; cai sữa sẽ chấm dứt vòng này. <b>Chín của quả.</b> Quả đang chín tạo ra khí ethylene, chất này đẩy nhanh quá trình chín ở chính nó và ở các quả bên cạnh. <b>Đông máu.</b> Tiểu cầu ở vết thương giải phóng các chất thu hút thêm tiểu cầu, cho đến khi vết thương được bịt kín.</p>
      <table class="data">
        <tr><th></th><th>điều hòa ngược âm</th><th>điều hòa ngược dương</th></tr>
        <tr><td>đáp ứng</td><td>chống lại sự thay đổi</td><td>củng cố sự thay đổi</td></tr>
        <tr><td>kết quả</td><td>ổn định quanh giá trị đặt</td><td>một thay đổi nhanh và hoàn tất</td></tr>
        <tr><td>ví dụ</td><td>đường huyết, thân nhiệt</td><td>chuyển dạ, tiết sữa, chín của quả</td></tr>
      </table>`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: "Sự giãn, oxytocin, co bóp",
  },
  {
    kicker: '4.5', title: "Chu kì tế bào", sub: "kì trung gian, rồi phân bào",
    body: `      <p class="lede"><b>Chu kì tế bào</b> là đời sống của một tế bào từ lần phân chia này đến lần phân chia tiếp theo. Phần lớn chu kì là <b>kì trung gian</b>, khi tế bào lớn lên và nhân đôi DNA; một <b>pha M</b> ngắn sẽ phân chia tế bào.</p>
      <table class="data">
        <tr><th>pha</th><th>điều xảy ra</th><th>giờ</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>Với một tế bào người nuôi cấy, toàn bộ chu kì kéo dài khoảng ${M.CYCLE_H} giờ, trong đó ${g1.h + sp.h + g2.h} giờ là kì trung gian. Trên đồ thị, lượng DNA mỗi tế bào tăng gấp đôi từ 2C lên 4C trong pha S, giữ ở 4C qua G<sub>2</sub> và nguyên phân, rồi giảm một nửa khi một tế bào thành hai.</p>
      <p>Sau pha S, mỗi trong ${M.HUMAN.n2} nhiễm sắc thể của tế bào người gồm hai <b>chromatid chị em</b> giống hệt nhau nối ở tâm động: ${M.HUMAN.n2} nhiễm sắc thể, ${2 * M.HUMAN.n2} chromatid. Nguyên phân chia mỗi cặp cho mỗi tế bào con một chromatid, nên cả hai tế bào con đều có ${M.HUMAN.n2} và giống hệt tế bào mẹ về mặt di truyền. Nguyên phân giúp cơ thể lớn lên, sửa chữa mô, và là cách nhiều sinh vật sinh sản vô tính.</p>
      <p><b>G<sub>0</sub>.</b> Tế bào chuyên hóa thường rời khỏi chu kì và ngừng phân chia. Hầu hết tế bào thần kinh và tế bào cơ trưởng thành ở lại pha G<sub>0</sub>; tế bào gan có thể quay lại chu kì khi gan bị tổn thương.</p>
      <p><b>Tính thời gian từ một ảnh chụp nhanh.</b> Trong một mẫu tế bào đang phân chia, tỉ lệ tế bào ở mỗi pha bằng tỉ lệ thời gian của chu kì dành cho pha đó. Nếu ${M.MI.inM} trong ${M.MI.cells} tế bào đang ở nguyên phân thì M kéo dài ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} h = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} h.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: "Chu kì và lượng DNA mỗi tế bào",
  },
  {
    kicker: '4.5', title: "Nguyên phân", sub: "nhân đôi, xếp hàng, phân li",
    body: `      <p class="lede">Nguyên phân chia cho mỗi tế bào con một bản sao hoàn chỉnh của bộ gene. Quá trình diễn ra theo thứ tự: các nhiễm sắc thể đã được <b>nhân đôi</b> ở pha S co xoắn, <b>xếp thẳng hàng</b> ở giữa tế bào, rồi <b>tách ra</b> về hai cực đối diện.</p>
      <p>Tế bào bên phải có 2<i>n</i> = ${M.MIT.n2}: hai cặp tương đồng, màu đỏ từ một bên bố mẹ, màu xanh từ bên còn lại. Đây là một quá trình liên tục; các tên gọi thông thường đánh dấu các giai đoạn của nó.</p>
      <p><b>Kì đầu.</b> Chất nhiễm sắc co xoắn thành các nhiễm sắc thể gọn, mỗi nhiễm sắc thể gồm hai chromatid chị em. Màng nhân tan ra, hai trung thể di chuyển ra xa nhau, tạo thành <b>thoi phân bào</b> gồm các vi ống nằm giữa chúng.</p>
      <p><b>Kì giữa.</b> Các vi ống từ hai cực đối diện gắn vào tâm động của mỗi nhiễm sắc thể, mỗi chromatid chị em một vi ống, và các nhiễm sắc thể xếp thành hàng trên <b>mặt phẳng xích đạo</b>.</p>
      <p><b>Kì sau.</b> Các chromatid chị em tách nhau ra và bị kéo về hai cực đối diện. Mỗi chromatid giờ là một nhiễm sắc thể độc lập: trong chốc lát tế bào có ${2 * M.MIT.n2}.</p>
      <p><b>Kì cuối và phân chia tế bào chất.</b> Màng nhân hình thành quanh mỗi bộ nhiễm sắc thể, và các nhiễm sắc thể giãn xoắn. <b>Phân chia tế bào chất</b> chia tế bào chất: tế bào động vật thắt lại thành hai ở rãnh phân cắt; tế bào thực vật tạo vách tế bào ở giữa.</p>
      <table class="data">
        <tr><th></th><th>nhiễm sắc thể</th><th>chromatid (phân tử DNA)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> đến kì giữa</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>kì sau</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>mỗi tế bào con</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>Kì thi AP yêu cầu trình tự các sự kiện này (nhân đôi, xếp hàng, phân li) và tác dụng của từng sự kiện, chứ không hỏi tên các kì.</p>`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: "Nguyên phân, 2n = 4",
  },
  {
    kicker: '4.6', title: "Điều hòa chu kì tế bào", sub: "điểm kiểm soát, cyclin và CDK",
    body: `      <p class="lede">Tế bào chỉ phân chia khi cần. Tại các <b>điểm kiểm soát</b>, chu kì dừng lại cho đến khi điều kiện thích hợp.</p>
      <table class="data">
        <tr><th>điểm kiểm soát</th><th>câu hỏi đặt ra</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>Tế bào không vượt qua điểm kiểm soát G<sub>1</sub> sẽ không vào pha S; nó có thể vào G<sub>0</sub>. Tế bào không vượt qua điểm kiểm soát M sẽ dừng ở kì giữa, nên không mất nhiễm sắc thể nào.</p>
      <p><b>Cyclin và CDK.</b> <b>Kinase phụ thuộc cyclin</b> (CDK) có mặt suốt chu kì nhưng chỉ hoạt động khi gắn với một <b>cyclin</b>. Cyclin được tạo đều đặn trong kì trung gian (đường cong đỏ) và bị phân hủy trong nguyên phân. Khi tích lũy đủ cyclin, các phức hợp cyclin–CDK phosphoryl hóa những protein đưa tế bào sang giai đoạn tiếp theo. Phức hợp kích hoạt nguyên phân là <b>MPF</b> (màu xanh lam). Khi cyclin bị phân hủy ở kì sau, MPF tắt và tế bào có thể hoàn tất phân chia.</p>
      <p>Các tín hiệu từ bên ngoài tác động vào đây. Một <b>yếu tố tăng trưởng</b>, chẳng hạn yếu tố tăng trưởng có nguồn gốc từ tiểu cầu ở vết thương, gắn vào thụ thể và khởi động một con đường làm tăng lượng cyclin, đẩy tế bào vượt qua điểm kiểm soát G<sub>1</sub>.</p>`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: "Cyclin, CDK và MPF qua hai chu kì",
  },
  {
    kicker: '4.6', title: "Ung thư và apoptosis", sub: "khi các cơ chế kiểm soát hỏng",
    body: `      <p class="lede">Phá vỡ chu kì tế bào có thể dẫn đến một trong hai kết quả: tế bào phân chia khi không nên, hoặc tế bào bị khiến cho chết.</p>
      <p><b>Ung thư</b> là sự phân chia tế bào không kiểm soát, do đột biến ở các gene điều hòa chu kì. Tế bào bình thường trong đĩa nuôi cấy ngừng phân chia khi chạm nhau (<b>ức chế phụ thuộc mật độ</b>) và chỉ phân chia khi bám vào bề mặt (<b>phụ thuộc vào sự bám dính</b>). Tế bào ung thư bỏ qua cả hai và chồng chất lên nhau thành khối u.</p>
      <p>Có hai loại gene liên quan. <b>Tiền gene sinh ung thư</b> mã hóa các protein thúc đẩy phân chia, như thụ thể yếu tố tăng trưởng và protein truyền tín hiệu; một đột biến làm nó hoạt động quá mức, gọi là <b>gene sinh ung thư</b>, giống như chân ga bị giữ chặt. <b>Gene ức chế khối u</b> mã hóa các phanh. Gene nổi tiếng nhất, <b>p53</b>, dừng chu kì khi DNA bị tổn thương và, nếu tổn thương không sửa được, sẽ khởi động quá trình chết theo chương trình. Ung thư thường cần nhiều đột biến như vậy trong cùng một dòng tế bào.</p>
      <p><b>Chết theo chương trình</b> là sự chết có lập trình của tế bào. Tế bào co lại, DNA bị cắt nhỏ, và tế bào vỡ thành các mảnh có màng bao bọc để các tế bào khác nuốt, không làm tràn chất bên trong ra mô. Quá trình này loại bỏ các tế bào bị tổn thương và tạo hình cơ thể: ở phôi người, nó loại bỏ mô giữa các ngón tay.</p>
      <p><b>Nhân đôi.</b> Một quần thể tế bào ung thư nhân đôi sau mỗi ${M.GROW.td} giờ, bắt đầu từ ${big(M.GROW.n0)} tế bào:</p>
      <table class="data">
        <tr><th>giờ</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>số tế bào</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}: sau ${M.GROW.hours[4]} h, ${M.GROW.hours[4] / M.GROW.td} lần nhân đôi, số tế bào gấp ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} lần.</p>`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: "Một khối u và một tế bào chết đi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: "Liên kết khe (gap junction) là các kênh protein nối tế bào chất của hai tế bào động vật; cầu sinh chất (plasmodesmata) có vai trò tương tự giữa các tế bào thực vật. Ion và các phân tử nhỏ đi thẳng qua các kênh này.", facts: () => [['distance', "các tế bào kề nhau"], ['example', "các tế bào cơ tim co bóp đồng thời"]] },
  touch: { text: "Truyền tín hiệu qua tiếp xúc trực tiếp, không cần kênh: một phân tử trên bề mặt tế bào này gắn với thụ thể trên tế bào kia. Tế bào trình diện kháng nguyên hoạt hóa tế bào T hỗ trợ theo cách này.", facts: () => [['distance', "các tế bào tiếp xúc nhau"], ['example', "tế bào miễn dịch"]] },
  local: { text: "Một tế bào tiết ra chất điều hòa cục bộ, chất này khuếch tán đến các tế bào lân cận có thụ thể tương ứng. Nó nhanh chóng bị hấp thu hoặc phân giải, nên chỉ tác dụng ở gần.", facts: () => [['distance', 'micrometres'], ['examples', "yếu tố tăng trưởng, chất dẫn truyền thần kinh, morphogen"]] },
  endocrine: { text: "Một tế bào nội tiết giải phóng hormone vào máu, máu mang hormone đi khắp cơ thể; chỉ những tế bào có thụ thể của nó mới đáp ứng.", facts: () => [['distance', "toàn cơ thể"], ['examples', "insulin, hormone tăng trưởng, hormone tuyến giáp, testosterone, estrogen"]] },
  membrane: { text: "Lớp kép phospholipid: đầu phân cực hướng ra ngoài, đuôi không phân cực nằm bên trong. Các phân tử tín hiệu phân cực và lớn không đi qua được, nên thụ thể của chúng nằm trên màng.", facts: () => [] },
  receptor: { text: "Thụ thể màng gắn với phối tử bên ngoài tế bào và thay đổi hình dạng. Sự thay đổi truyền vào bên trong, nơi nó hoạt hóa protein chuyển tiếp đầu tiên.", facts: s => [["đã gắn phối tử", on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: "Phân tử tín hiệu. Hình dạng và điện tích của nó khớp với vị trí gắn của thụ thể, giống như cơ chất khớp với enzyme. Nó gắn thuận nghịch và sau đó rời đi.", facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: "Hormone steroid nhỏ và không phân cực, nên khuếch tán qua lớp kép. Testosterone và estrogen hoạt động theo cách này.", facts: () => [['receptor', "bên trong tế bào"]] },
  intracellular: { text: "Thụ thể nội bào gắn với hormone trong tế bào chất hoặc nhân. Cùng nhau chúng hoạt động như một nhân tố phiên mã, bật hoặc tắt gene.", facts: () => [['response', "thay đổi biểu hiện gen"]] },
  dna: { text: "Phức hợp hormone–thụ thể gắn vào DNA gần một gene và tăng phiên mã gene đó: nhiều mRNA hơn (màu đỏ), rồi nhiều protein hơn.", facts: () => [] },
  pmem: { text: "Màng sinh chất của một tế bào gan, với thụ thể, protein G và adenylyl cyclase nằm trong màng hoặc ở mặt trong.", facts: () => [] },
  gpcr: { text: "Thụ thể kết cặp protein G: một protein xuyên màng bảy lần. Khi gắn epinephrine, nó đổi hình dạng và hoạt hóa một protein G bên trong.", facts: s => [["đã gắn phối tử", on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: "Epinephrine, chất truyền tin thứ nhất. Nó phân cực nên ở ngoài tế bào và tác dụng qua thụ thể của mình.", facts: () => [["được tạo ra bởi", "tuyến thượng thận"], ["tác dụng lên gan", "giải phóng glucose"]] },
  gprotein: { text: "Protein G: bật khi giải phóng GDP và gắn GTP, tắt khi thủy phân GTP. Tiểu đơn vị α của nó trượt dọc màng đến adenylyl cyclase.", facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? "hoạt động (GTP)" : "không hoạt động (GDP)"]]; } },
  ac: { text: "Adenylyl cyclase, một enzyme trên màng. Được protein G bật lên, nó chuyển ATP thành nhiều phân tử cAMP.", facts: () => [['makes', "cAMP từ ATP"], [`cAMP trên mỗi enzyme (mô hình)`, `${M.AMP.campPerAC}`]] },
  camp: { text: "AMP vòng, một chất truyền tin thứ hai: nhỏ, được tạo nhanh và với số lượng lớn, nó khuếch tán qua tế bào chất và hoạt hóa protein kinase A. Enzyme phosphodiesterase phân giải nó khi tín hiệu dừng.", facts: s => [['level', `${Math.round(100 * M.campOn(M.local(s, M.PATH)))}% so với đỉnh`]] },
  k1: { text: "Protein kinase A, được cAMP giải phóng. Kinase chuyển một nhóm phosphate từ ATP sang một protein khác, làm protein đó được bật lên.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} trên 1`]] },
  k2: { text: "Các kinase tiếp theo, mỗi kinase được kinase ở trên phosphoryl hóa (hạt đen). Trong hình, mỗi kinase hoạt hóa ba kinase.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} trên 3`]] },
  k3: { text: "Tầng thứ ba: chín kinase từ một kinase ở trên cùng. Phosphatase loại bỏ các nhóm phosphate, nên chuỗi phản ứng được đặt lại khi tín hiệu kết thúc.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} trên 9`]] },
  targets: { text: "Các đích tác động: glycogen phosphorylase, enzyme cắt các đơn vị glucose khỏi glycogen. Một tín hiệu ở bề mặt, nhiều enzyme hoạt động: sự khuếch đại.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} trên 27`], ["độ khuếch đại trong hình", '3 × 3 × 3 = 27']] },
  normal: { text: "Con đường hoạt động bình thường: chuỗi chuyển tiếp chỉ hoạt động khi phối tử đang gắn, và đáp ứng tăng giảm theo tín hiệu.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: "Chất đối kháng chiếm vị trí gắn. Phối tử không gắn được nên không có đáp ứng, như khi thuốc chẹn beta chiếm thụ thể của epinephrine.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: "Một chuỗi chuyển tiếp đột biến không tự tắt được. Đáp ứng luôn bật, dù có tín hiệu hay không. Protein Ras đột biến gây ra điều này trong nhiều bệnh ung thư.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `Khoảng bình thường của đường huyết lúc đói, khoảng ${G.lo}–${G.hi} mg/dL, với điểm đặt là ${G.set} mg/dL.`, facts: () => [["giá trị đặt", `${G.set} mg/dL`]] },
  glucose: { text: "Đường huyết sau bữa ăn: tăng lên khi đường được hấp thu, rồi insulin đưa nó về điểm đặt. Đây là điều hòa ngược âm.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: "Insulin, từ tế bào β của tuyến tụy. Nó tăng khi glucose tăng và báo cho tế bào gan, cơ và mỡ hấp thu glucose; nó giảm khi glucose trở lại bình thường.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: "Khi không có insulin (tiểu đường type 1), không có gì báo cho tế bào hấp thu glucose: đường huyết bắt đầu ở mức cao, tăng thêm sau bữa ăn và vẫn cao.", facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: "Vòng điều hòa ngược dương: mỗi bước thúc đẩy bước tiếp theo mạnh hơn, nên tín hiệu lớn dần sau mỗi vòng, cho đến khi sinh con chấm dứt vòng lặp.", facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × lần đầu`]] : [['loop', "dừng lại: sinh em bé"]]; } },
  contractions: { text: `Các cơn co tử cung, trong hình mỗi cơn mạnh gấp ${M.POS.gain} lần cơn trước.`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: "Oxytocin, do thùy sau tuyến yên giải phóng khi cổ tử cung bị căng. Nó làm các cơn co mạnh hơn, khiến cổ tử cung càng căng thêm.", facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1: tế bào lớn lên, tạo protein và bào quan, và thực hiện chức năng của mình. Khoảng ${g1.h} giờ ở đây. Điểm kiểm soát G1 ở cuối pha quyết định tế bào có phân chia hay không.`, facts: () => [['DNA', '2C']] },
  s: { text: `S: mọi nhiễm sắc thể được nhân đôi, nên lượng DNA mỗi tế bào tăng gấp đôi từ 2C lên 4C. Khoảng ${sp.h} giờ ở đây.`, facts: s => { const h = M.cycleH(s); return [["DNA hiện tại", `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2: tiếp tục lớn lên và tạo các protein cần cho phân chia. Khoảng ${g2.h} giờ. DNA giữ ở mức 4C.`, facts: () => [['DNA', '4C']] },
  m: { text: `M: nguyên phân chia nhân, phân chia tế bào chất chia tế bào chất. Khoảng ${mp.h} giờ, là pha ngắn nhất.`, facts: () => [['DNA', "4C, rồi 2C trong mỗi tế bào con"]] },
  g0: { text: "G0: trạng thái không phân chia, nằm ngoài chu kì. Hầu hết tế bào thần kinh và cơ trưởng thành ở đây; một số tế bào, như tế bào gan, quay lại G1 khi có tín hiệu.", facts: () => [] },
  hand: { text: "Một tế bào đang đi qua chu kì của nó.", facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: "Lượng DNA mỗi tế bào: 2C ở G1, tăng dần qua pha S khi DNA được sao chép, 4C ở G2 và nguyên phân, và 2C ở mỗi tế bào con.", facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: "Màng sinh chất. Ở tế bào động vật, một vòng sợi actin thắt nó lại tại rãnh phân cắt cho đến khi tách thành hai tế bào.", facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: "Hai cặp tương đồng: một nhiễm sắc thể dài và một ngắn từ mỗi bên bố mẹ (đỏ, xanh). Mỗi nhiễm sắc thể gồm hai chromatid chị em cho đến kì sau.", facts: s => { const c = M.counts(M.mitT(s)); return [["nhiễm sắc thể trong tế bào", `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: "Vi ống mọc ra từ hai trung thể. Chúng bám vào tâm động của mỗi nhiễm sắc thể từ hai phía, xếp các nhiễm sắc thể thành hàng, rồi ngắn lại để kéo các chromatid chị em tách ra.", facts: () => [] },
  envelope: { text: "Màng nhân vỡ thành từng mảnh khi nguyên phân bắt đầu, để thoi phân bào tiếp cận được nhiễm sắc thể, rồi tái tạo quanh mỗi bộ nhiễm sắc thể ở cuối quá trình.", facts: () => [] },
  plate: { text: "Mặt phẳng xích đạo (mặt phẳng kì giữa): mặt phẳng nằm giữa hai cực, nơi các nhiễm sắc thể xếp thành hàng, mỗi chromatid chị em hướng về một cực.", facts: () => [] },
  cyclin: { text: "Cyclin được tạo đều đặn trong gian kì và bị phân hủy trong nguyên phân, nên nồng độ của nó tăng giảm một lần mỗi chu kì.", facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: "Kinase phụ thuộc cyclin: nồng độ của nó không đổi, nhưng nó chỉ hoạt động khi gắn với cyclin.", facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: "MPF, phức hợp cyclin–CDK khởi động nguyên phân. Chỉ hoạt động khi cyclin cao; nó phosphoryl hóa các protein làm nhiễm sắc thể co xoắn và làm vỡ màng nhân.", facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: "Các điểm kiểm soát ở cuối G1, cuối G2 và ở kì giữa. Chu kì chỉ tiếp tục khi từng điểm được đáp ứng.", facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: "Tế bào bình thường tạo thành một lớp và ngừng phân chia khi chạm vào tế bào bên cạnh (ức chế phụ thuộc mật độ).", facts: () => [] },
  clone: { text: "Một tế bào có đột biến ở các cơ chế kiểm soát chu kì sẽ phân chia liên tục, bỏ qua các tế bào bên cạnh, và các tế bào con cháu chất đống thành khối u.", facts: s => [["tế bào trong dòng vô tính", `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: "Apoptosis: một tế bào bị tổn thương co lại và vỡ thành các mảnh có màng bao bọc, được các tế bào lân cận nuốt. Chất bên trong không bao giờ tràn ra ngoài.", facts: () => [] },
};
