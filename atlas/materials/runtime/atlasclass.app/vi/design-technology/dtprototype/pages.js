// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? "đáp ứng được nó" : "<b>không đạt</b>");

export const PAGES = [
  {
    kicker: "Chương 2", title: "Quy trình thiết kế và chế tạo mẫu", sub: "từ bản yêu cầu đến một mô hình đã được kiểm tra",
    body: `
      <p class="lede">Không nhà thiết kế nào làm đúng sản phẩm ngay lần đầu. Các ý tưởng được vẽ, dựng mô hình, thử với người thật và thay đổi, hết lần này đến lần khác, cho đến khi chúng hoạt động.</p>
      <p>Chương này theo dõi một sản phẩm từ đầu đến cuối: một giá đỡ điện thoại để bàn. Mặt cắt bên của nó gồm một đế, một cánh tay nghiêng và một gờ nhỏ; điện thoại tựa vào cánh tay với đáy của nó chạm gờ.</p>
      <p>Trước tiên là các loại <b>mẫu thử</b> mà một nhà thiết kế có thể làm, từ một bản phác thảo nhanh đến một mô hình hoạt động đến một mô phỏng máy tính. Sau đó là <b>quy trình thiết kế</b> sắp xếp chúng: một bản yêu cầu thiết kế (brief), một bản đặc tả, ý tưởng, phát triển, thử nghiệm và đánh giá. Cuối cùng là các kĩ năng <b>dựng mô hình</b>: các bản vẽ chiếu vuông góc, chiếu trục đo và bản vẽ tách rời, cùng các máy tạo mẫu nhanh (máy in 3D và máy cắt laser) biến một tệp CAD thành một vật thể chỉ trong vài giờ, sẵn sàng cho <b>thử nghiệm với người dùng</b>.</p>
    `,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: "Một giá đỡ điện thoại",
  },
  {
    kicker: "A2.2 · IB Công nghệ thiết kế", title: "Các kĩ thuật chế tạo mẫu", sub: "từ độ trung thực thấp đến cao",
    body: `
      <p class="lede">Một <b>mẫu thử</b> (prototype) là một phiên bản sớm của một thiết kế được làm ra để khám phá hoặc thử một ý tưởng trước khi làm sản phẩm thật. <b>Độ trung thực</b> (fidelity) của nó là mức giống với sản phẩm cuối cùng, về hình thức, chức năng, hoặc cả hai.</p>
      ${tbl(['technique', "nó là gì", "tốt cho"], [["<b>bản phác thảo</b>", "bản vẽ 2D hoặc 3D bằng tay, thường có chú thích; các hình thu nhỏ để khám phá nhiều ý tưởng", "tốc độ: ý tưởng trong vài phút, chia sẻ được với bất kì ai"], ["<b>CAD</b>", "bản vẽ 2D và mô hình khối hoặc mô hình bề mặt 3D trên máy tính", "hình học chính xác, dễ thay đổi, có tệp cho chế tạo"], ["<b>mô hình vật lí</b>", "bìa cứng, xốp, đất sét, gỗ hoặc một bản in 3D, thường theo tỉ lệ", "hình dạng, kích thước và cảm giác khi cầm trên tay"], ["<b>mô hình mô phỏng cỡ thật</b> (mock-up)", "một mô hình cỡ thật, thường của một không gian hoặc một giao diện, mà mọi người có thể bước vào hoặc sử dụng", "kiểm tra kích thước, tầm với và bố cục với người dùng thật"]])}
      <p>Các mẫu thử <b>độ trung thực thấp</b> (bản phác thảo, bìa cứng) nhanh và rẻ, nên có thể thử và bỏ đi nhiều ý tưởng, và người dùng góp ý thoải mái vì chúng trông chưa hoàn chỉnh. Các mẫu thử <b>độ trung thực cao</b> (một bản in hoàn chỉnh, một mô hình hoạt động) tốn nhiều thời gian và tiền hơn nhưng kiểm tra được các chi tiết: góc chính xác, lớp hoàn thiện, tiếng “tách” của một bản lề. Độ trung thực thường tăng khi thiết kế phát triển.</p>
    `,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: "Bốn mẫu thử, độ trung thực tăng dần",
  },
  {
    kicker: "A2.2 · IB Công nghệ thiết kế", title: "Mẫu thử về hình thức và mẫu thử về chức năng", sub: "trông giống như, hoạt động giống như",
    body: `
      <p class="lede">Các mẫu thử thường trả lời một câu hỏi mỗi lần: <i>nó trông thế nào?</i> hoặc <i>nó có hoạt động không?</i></p>
      <p>Một <b>mô hình ngoại hình</b> (mô hình thẩm mĩ) trông giống sản phẩm, với màu sắc, lớp hoàn thiện, tỉ lệ và nhãn hiệu của nó, nhưng không hoạt động. Nó được dùng để đánh giá hình dáng, thu thập phản ứng của người dùng, và trong tiếp thị và chụp ảnh trước khi sản xuất. Một <b>mẫu thử chức năng</b> (mẫu thử hoạt động) hoạt động như sản phẩm, thường trông thô, và được dùng để thử cơ cấu, độ bền, công thái học và lắp ráp. Một mô hình chức năng ban đầu chỉ cho thấy một ý tưởng có thể hoạt động được là một <b>bằng chứng khái niệm</b> (proof of concept).</p>
      <p>Chỉ gần cuối quá trình phát triển, hai loại mới được kết hợp thành một <b>mẫu thử tiền sản xuất</b> vừa trông vừa hoạt động như sản phẩm, được làm bằng các quy trình thật khi có thể.</p>
      <p>Trong hình, một mô hình giá đỡ được sơn nằm cạnh một mẫu thử bằng bìa cứng có cánh tay được ghim ở chân. Người dùng thử các góc từ 50° đến 80° với điện thoại của chính họ; hầu hết thích khoảng 60° đến 70°, và điều này trở thành một yêu cầu trong bản đặc tả.</p>
    `,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: "Mô hình ngoại hình và mẫu thử chức năng",
  },
  {
    kicker: "A2.2 · IB Công nghệ thiết kế", title: "Mẫu thử ảo và FEA", sub: "kiểm tra một thiết kế chưa tồn tại",
    body: `
      <p class="lede">Một <b>mẫu thử ảo</b> là một mô hình CAD được đưa qua các bài thử mô phỏng: các chi tiết có lắp vừa và chuyển động mà không va chạm không, một hình nhân kĩ thuật số với tay với đến các nút điều khiển thế nào, không khí chảy qua ra sao, và các chi tiết bị uốn và chịu ứng suất dưới tải như thế nào.</p>
      <p><b>Phân tích phần tử hữu hạn</b> (FEA) chia mô hình thành một lưới các <b>phần tử</b> nhỏ và giải, cho từng phần tử, nó biến dạng thế nào dưới các tải và gối đỡ mà nhà thiết kế đặt ra. Kết quả là một bản đồ ứng suất và độ võng cho thấy chi tiết sẽ hỏng ở đâu trước, để có thể thêm vật liệu ở đó và bớt đi ở nơi nó không làm gì.</p>
      <p><b>Ví dụ.</b> Cánh tay của giá đỡ cắt laser gồm hai tấm acrylic ${F.b / 2} mm (tổng <i>b</i> = ${F.b} mm, sâu <i>h</i> = ${F.h} mm), dài ${r0(F.L)} mm, được cố định ở đế. Một cú gõ mạnh đẩy ${F.F} N ở đỉnh của nó. Ứng suất uốn lớn nhất ở chân:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
      <p>So với độ bền kéo của acrylic khoảng ${F.uts} MPa, đó là hệ số an toàn ${f(F.fos, 1)}. Đầu mút võng <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm (<i>E</i> = ${F.E / 1000} GPa). Các phần tử trong hình được tô bóng theo ứng suất: đỏ ở chân, nhạt dần đến không có gì ở đầu mút.</p>
      <p>Các mẫu thử ảo nhanh và rẻ để thay đổi, và thử những thứ quá tốn kém hoặc nguy hiểm để thử trong thực tế. Nhưng chúng chỉ tốt bằng dữ liệu vật liệu, tải và gối đỡ được đưa vào, nên kết quả của chúng được xác nhận bằng các thử nghiệm vật lí.</p>
    `,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: "Một dầm công-xôn chia lưới chịu tải",
  },
  {
    kicker: "B2.1 · IB Công nghệ thiết kế", title: "Quy trình thiết kế", sub: "kim cương kép",
    body: `
      <p class="lede">Các quy trình thiết kế được vẽ theo nhiều cách, nhưng hầu hết luân phiên giữa tư duy <b>phân kì</b> (mở rộng ra nhiều khả năng) và tư duy <b>hội tụ</b> (thu hẹp về khả năng tốt nhất). <b>Kim cương đôi</b> (Hội đồng Thiết kế Anh, 2005) vẽ điều này hai lần.</p>
      ${tbl(['stage', 'thinking', "điều gì xảy ra"], [["<b>Khám phá</b>", 'divergent', "nghiên cứu vấn đề và người dùng: quan sát, phỏng vấn, các sản phẩm hiện có"], ["<b>Xác định</b>", 'convergent', "hiểu ra những gì đã tìm thấy; viết bản yêu cầu thiết kế"], ["<b>Phát triển</b>", 'divergent', "tạo ra nhiều ý tưởng; phác thảo, dựng mô hình và làm mẫu thử cho chúng"], ["<b>Hoàn thiện</b>", 'convergent', "thử nghiệm, tinh chỉnh và chọn; tạo ra giải pháp cuối cùng"]])}
      <p>Hình kim cương thứ nhất bảo đảm nhóm giải quyết <i>đúng vấn đề</i>; hình thứ hai, rằng nhóm giải quyết nó <i>đúng cách</i>.</p>
      <p>Quy trình mang tính <b>lặp</b>, không phải một đường một chiều: thử nghiệm ở giai đoạn cuối thường đưa nhóm quay lại phát triển tiếp, hoặc thậm chí phát hiện rằng vấn đề không như họ nghĩ. Các bước mà một nhà thiết kế đi qua (bản yêu cầu → đặc tả → ý tưởng → phát triển → thử nghiệm → đánh giá) nằm bên trong nó, và hai trang tiếp theo sẽ lần lượt theo dõi chúng.</p>
    `,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: "Mô hình kim cương kép",
  },
  {
    kicker: "B2.1 · IB Công nghệ thiết kế", title: "Bản yêu cầu và đặc tả", sub: "thiết kế phải làm được gì?",
    body: `
      <p class="lede">Một <b>bản yêu cầu thiết kế</b> (design brief) là một phát biểu ngắn về vấn đề: người dùng là ai, họ cần gì, bối cảnh, và các ràng buộc chính. Một <b>bản đặc tả thiết kế</b> biến nó thành một danh sách các yêu cầu, mỗi yêu cầu <b>đo được</b>, để mọi thiết kế đều có thể được kiểm tra theo nó.</p>
      <p><b>Bản yêu cầu.</b> Thiết kế một giá đỡ để bàn giữ điện thoại ở một góc nhìn thoải mái cho các cuộc gọi video, dành cho học sinh học ở nhà.</p>
      ${tbl(['requirement', 'specification', "thiết kế đầu tiên", ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
      <p>“Một góc thoải mái” không thể kiểm tra; “60° đến 70° so với mặt bàn” thì có thể. Một bản đặc tả tốt bao gồm chức năng, người dùng, công thái học, kích thước, vật liệu, an toàn, chi phí, môi trường và chế tạo.</p>
      <p><b>Thử thiết kế đầu tiên.</b> Một chiếc điện thoại dày <i>t</i> tựa vào một cánh tay ở θ = ${f(M.ARM.angle, 1)}° cần một khe dọc theo đế bằng <i>t</i>/sin θ, nên một khe ${M.GAP} mm vừa với những điện thoại tới</p>
      <div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
      <p>không đạt yêu cầu 12 mm: một chiếc điện thoại trong ốp dày sẽ trồi lên trên gờ. Dời gờ ra phía trước ${M.GAP2 - M.GAP} mm cho ${M.GAP2} sin ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm, và thiết kế được thay đổi.</p>
    `,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: "Kiểm tra theo bản đặc tả",
  },
  {
    kicker: "B2.1 · IB Công nghệ thiết kế", title: "Ý tưởng, phát triển và đánh giá", sub: "chọn giữa các phương án",
    body: `
      <p class="lede">Với một bản đặc tả đã viết xong, nhóm tạo ra nhiều ý tưởng nhất có thể, phát triển những ý tưởng có triển vọng, và chọn giữa chúng dựa trên bằng chứng thay vì sở thích.</p>
      <p><b>Tạo ý tưởng</b>: động não, phác thảo các hình thu nhỏ, SCAMPER (thay thế, kết hợp, điều chỉnh, sửa đổi, dùng cho mục đích khác, loại bỏ, đảo ngược), một bảng hình thái các phương án cho mỗi chức năng, và nghiên cứu các sản phẩm hiện có. <b>Phát triển</b> tinh chỉnh các ý tưởng đã chọn bằng các bản vẽ, mô hình và thử nghiệm chi tiết hơn, chốt vật liệu, kích thước và cách chế tạo.</p>
      <p>Một <b>ma trận quyết định có trọng số</b> so sánh các phương án với bản đặc tả. Mỗi tiêu chí có một trọng số cho tầm quan trọng của nó; mỗi phương án có một điểm trên 5; các điểm có trọng số được cộng lại:</p>
      ${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
      <p>Chẳng hạn phương án A: ${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.TOTALS[0]} trên ${M.MAXTOTAL}. ${M.CONCEPTS[M.BEST][0]} thắng, nhưng sít sao: đổi một trọng số có thể đổi đáp án, nên một ma trận hỗ trợ một quyết định chứ không đưa ra quyết định.</p>
      <p><b>Đánh giá</b> xét thiết kế cuối cùng theo từng điểm của bản đặc tả, với bằng chứng từ thử nghiệm và người dùng, và nói rõ điều gì nên cải thiện tiếp theo.</p>
    `,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: "Một ma trận quyết định có trọng số",
  },
  {
    kicker: "B2.2 · IB Công nghệ thiết kế", title: "Bản vẽ hình chiếu vuông góc và bản vẽ đẳng cự", sub: "những bản vẽ có thể được làm từ",
    body: `
      <p class="lede">Một bản vẽ <b>chiếu vuông góc</b> thể hiện một vật dưới dạng một tập các hình chiếu phẳng, mỗi hình nhìn thẳng vào một mặt, nên mọi kích thước đều có thể được thể hiện đúng độ dài thật.</p>
      <p>Hãy tưởng tượng vật nằm trong một hộp kính. Nhìn thẳng vào từng mặt sẽ chiếu đường viền của nó lên kính: <b>hình chiếu đứng</b>, <b>hình chiếu bằng</b> (nhìn từ trên) và <b>hình chiếu cạnh</b>. Hộp được mở phẳng ra trên giấy. Trong <b>phép chiếu góc phần tư thứ nhất</b> (dùng khắp châu Âu và nhiều nơi trên thế giới), vật nằm giữa người xem và mỗi mặt phẳng, nên hình chiếu bằng nằm dưới hình chiếu đứng và hình nhìn từ bên trái nằm bên phải (hình chiếu mỗi hình lên mặt phẳng phía sau vật); trong <b>phép chiếu góc phần tư thứ ba</b> (Mỹ), mặt phẳng nằm giữa, nên hình chiếu bằng nằm phía trên. Một kí hiệu trên bản vẽ cho biết là loại nào.</p>
      <p>Quy ước: cạnh khuất là nét đứt, đường tâm là nét chấm gạch, kích thước tính bằng milimét, khung tên có tỉ lệ.</p>
      <p>Một bản vẽ <b>trục đo đẳng cự</b> (isometric) là một hình duy nhất có tính hình ảnh: các cạnh thẳng đứng vẫn thẳng đứng và hai trục còn lại được vẽ nghiêng 30° so với phương ngang, với độ dài thật dọc theo cả ba trục. Nó cho thấy hình dáng ngay một cái nhìn nhưng làm méo hình tròn thành elip và khó ghi kích thước hơn. Bản vẽ <b>phối cảnh</b> trông tự nhiên hơn nữa, với các đường gặp nhau ở điểm tụ, nhưng không có độ dài nào là thật.</p>
    `,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: "Các hình chiếu lên một hộp kính",
  },
  {
    kicker: "B2.2 · IB Công nghệ thiết kế", title: "Hình vẽ tách rời", sub: "các chi tiết được lắp với nhau như thế nào",
    body: `
      <p class="lede">Một <b>hình tách rời</b> (exploded view) vẽ một cụm lắp ráp với các chi tiết được kéo rời ra theo các hướng mà chúng ghép vào nhau, để thấy được cùng lúc từng chi tiết và vị trí của nó.</p>
      <p>Các chi tiết di chuyển dọc theo các <b>đường tâm</b> thẳng (nét chấm gạch mảnh) cho thấy đường quay về vị trí; mỗi chi tiết thường được đánh số bằng một <b>bóng số</b> khớp với một <b>danh sách chi tiết</b> (bảng kê vật tư) ghi tên, số lượng và vật liệu. Hình tách rời xuất hiện trong hướng dẫn lắp ráp, sách hướng dẫn bảo trì và trên đồ nội thất lắp ghép dạng phẳng.</p>
      <p>Hình tách rời bản giá đỡ lắp ghép dạng phẳng: hai tấm bên acrylic ${M.LASER.sheet} mm cắt laser, ba thanh ngang bằng nhôm ấn vào các lỗ trên chúng, và bốn chân cao su.</p>
      ${tbl(['part', 'quantity', 'material'], [["tấm bên", 2, `acrylic ${M.LASER.sheet} mm`], ['crossbar', 3, "ống nhôm"], ['foot', 4, 'rubber']])}
      <p>Phần mềm CAD tạo hình tách rời trực tiếp từ mô hình lắp ráp, và có thể làm hoạt hình trình tự lắp ráp cho hướng dẫn hoặc kiểm tra xem mọi chi tiết có thực sự đến được vị trí của nó không.</p>
    `,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: "Một hình vẽ tách rời",
  },
  {
    kicker: "B2.2 · IB Công nghệ thiết kế", title: "In 3D", sub: "chế tạo mẫu nhanh bằng cách thêm vật liệu",
    body: `
      <p class="lede"><b>Tạo mẫu nhanh</b> (rapid prototyping) làm một mô hình vật lí thẳng từ một tệp CAD, trong vài giờ thay vì vài tuần làm dụng cụ mà một chi tiết sản xuất cần. <b>In 3D</b> (chế tạo bồi đắp) xây chi tiết từng lớp một.</p>
      <p>Mô hình CAD được xuất ra (chẳng hạn thành lưới STL) và được <b>cắt lát</b> thành các lớp ngang mỏng. Trong <b>mô hình hóa lắng đọng nóng chảy</b> (FDM), phổ biến nhất, một đầu phun làm chảy sợi nhựa (PLA, ABS, PETG) và vẽ đường viền cùng phần lấp đầy của mỗi lớp; sau đó bàn in hoặc đầu phun nâng lên một lớp. <b>Quang khắc lập thể</b> (SLA) làm đông cứng nhựa lỏng bằng ánh sáng để có chi tiết mịn; <b>thiêu kết laser chọn lọc</b> (SLS) làm chảy kết bột và không cần giá đỡ.</p>
      <p><b>Ví dụ.</b> Giá đỡ được in đặc bằng PLA, nằm nghiêng sao cho bề rộng ${M.WIDTH} mm là chiều cao in:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Khối lượng của nó là ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g. In với phần lấp đầy thưa thay vì đặc làm giảm cả thời gian lẫn khối lượng. Nằm phẳng thì không cần giá đỡ, nhưng khi đó các lớp chạy ngang qua cánh tay, nơi liên kết giữa các lớp yếu nhất: hướng đặt là một sự đánh đổi giữa thời gian, giá đỡ, bề mặt và độ bền.</p>
      <p>Ưu điểm: hình phức tạp, không cần dụng cụ, đồ đơn chiếc rẻ. Hạn chế: chậm với mỗi chi tiết, thấy rõ các đường lớp, yếu hơn các chi tiết ép khuôn.</p>
    `,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: "In từng lớp một",
  },
  {
    kicker: "B2.2 · IB Công nghệ thiết kế", title: "Cắt laser", sub: "chế tạo mẫu nhanh từ tấm vật liệu",
    body: `
      <p class="lede">Một <b>máy cắt laser</b> đi theo một bản vẽ vector 2D (chẳng hạn một tệp DXF hay SVG) bằng một chùm tia hội tụ làm chảy, cháy hoặc hóa hơi một đường hẹp xuyên qua vật liệu tấm: acrylic, ván ép, MDF, bìa cứng, vải. Nó là <b>cắt gọt</b>: chi tiết được cắt ra khỏi tấm.</p>
      <p>Các đường có thể được <b>cắt</b> xuyên qua, <b>rạch</b> hoặc <b>khắc</b> ở công suất thấp hơn. Các chi tiết phẳng được ghép thành hình 3D bằng các chốt và rãnh, mối ghép ngón tay, hoặc bản lề sống (một mẫu các đường cắt cho phép tấm uốn cong).</p>
      <p>Chùm tia lấy đi một dải hẹp, gọi là <b>khe cắt</b> (kerf), ở đây khoảng ${L.kerf} mm. Với các chi tiết phải khít chặt, các đường của bản vẽ được dịch đi một nửa khe cắt, ${L.kerf / 2} mm, để chi tiết ra đúng kích thước thật.</p>
      <p><b>Ví dụ.</b> Đường viền của một tấm bên dài ${f(M.PERIM, 0)} mm. Ở ${L.speed} mm/s qua acrylic ${L.sheet} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
      <p>Ưu điểm: nhanh, chính xác và rẻ cho các chi tiết phẳng; mép acrylic ra bóng. Hạn chế: chỉ dùng cho tấm phẳng, một số vật liệu sinh khói độc (tuyệt đối không được cắt PVC), và các kim loại dày hoặc phản quang cần máy công nghiệp.</p>
    `,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: "Cắt một tấm bên",
  },
  {
    kicker: "B2.2 · IB Công nghệ thiết kế", title: "Thử nghiệm với người dùng", sub: "người thật, nhiệm vụ thật",
    body: `
      <p class="lede">Một mẫu thử chỉ được chứng minh khi những người mà nó dành cho dùng nó. <b>Thử nghiệm với người dùng</b> yêu cầu những người dùng tiêu biểu thực hiện các nhiệm vụ đã định với một mẫu thử trong khi nhà thiết kế quan sát và đo.</p>
      <p>Các thước đo thông thường: mỗi người dùng có hoàn thành nhiệm vụ không (<b>tỉ lệ thành công</b>), mất bao lâu, mắc bao nhiêu lỗi, và người dùng hài lòng đến đâu (một thang điểm hoặc phỏng vấn sau đó). Người dùng “nghĩ thành lời” khi làm để nhà thiết kế nghe được lí do. Một <b>cuộc dùng thử</b> đi xa hơn: người dùng mang sản phẩm vào bối cảnh thực của nó, trong nhiều ngày hoặc nhiều tuần, và báo cáo nó phù hợp với cuộc sống của họ ra sao. <b>Các bài kiểm tra hiệu năng</b> không có người dùng (thử rơi, thử tải) và <b>đánh giá của chuyên gia</b> kiểm tra những gì người dùng không thể.</p>
      <p><b>Ví dụ.</b> Sáu người dùng (giả định) lắp giá đỡ với một chiếc điện thoại trong ốp dày. Thời gian: ${M.TRIAL.map(([n, t]) => `${n} ${t === null ? "bỏ cuộc" : `${t} s`}`).join(', ')}. Tỉ lệ thành công ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%; thời gian trung bình của những người thành công (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} s. P6 bỏ cuộc vì ốp dày không lọt qua được gờ: cùng một lỗi mà bài thử đặc tả đã tìm ra, nay được một người dùng xác nhận.</p>
      <p>Thử nghiệm trên con người chỉ đạo đức khi có sự đồng ý có hiểu biết, quyền được dừng lại, kết quả ẩn danh, và không có nguy cơ gây hại.</p>
    `,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: "Sáu người dùng thử giá đỡ",
  },
];

export const PLATES = {
  stand: { text: "Giá đỡ điện thoại: một đế, một cánh tay nghiêng và một gờ, được đùn rộng 70 mm.", facts: () => [["góc của tay đỡ", `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: "Một chiếc điện thoại, tựa vào cánh tay với đáy của nó chạm gờ.", facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: "Một bản phác thảo: mặt cắt bằng bút chì. Độ trung thực thấp nhất, và nhanh nhất.", facts: () => [['fidelity', 'low']] },
  mockup: { text: "Một mô hình bìa cứng: hai mặt bên và ba dải bằng bìa cứng. Có thể đánh giá kích thước và tỉ lệ bằng một chiếc điện thoại thật.", facts: () => [['fidelity', 'low']] },
  foam: { text: "Một mô hình xốp: hình dáng thật, được khắc, không có chi tiết.", facts: () => [['fidelity', 'medium']] },
  printed: { text: "Một bản in 3D bằng PLA: hình học thật và gần như vật liệu thật.", facts: () => [['fidelity', 'high']] },
  fidmark: { text: "Mẫu thử đang được xem xét, từ độ trung thực thấp đến cao.", facts: s => [['now', ['sketch', "mô hình bằng bìa", "mô hình bằng xốp", "bản in 3D"][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: "Một mô hình ngoại hình: được sơn và hoàn thiện như sản phẩm, với một điện thoại giả. Nó không hoạt động.", facts: () => [] },
  functional: { text: "Một mẫu thử chức năng bằng bìa cứng: thô, nhưng cánh tay của nó chuyển động được để thử góc.", facts: () => [] },
  hinge: { text: "Cánh tay, được ghim ở chân để người dùng đặt được bất kì góc nào.", facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: "Gối đỡ cố định: chân của cánh tay, được mô hình hóa là cứng.", facts: () => [] },
  mesh: { text: `Cánh tay được chia lưới thành ${F.n} phần tử, mỗi phần tử được tô bóng theo ứng suất uốn của nó. Độ võng được vẽ gấp 12 lần thực.`, facts: () => [["σ lớn nhất", `${f(F.sigma, 1)} MPa`], ["hệ số an toàn", f(F.fos, 1)], ["độ võng ở đầu mút", `${f(F.defl, 2)} mm`]] },
  load: { text: "Tải: một cú gõ mạnh lên đỉnh của cánh tay.", facts: () => [['F', `${F.F} N`], ["mô-men tại chân", `${r0(F.M)} N mm`]] },
  diamonds: { text: "Kim cương đôi: khám phá, xác định, phát triển, hoàn thiện.", facts: () => [] },
  ideas: { text: "Các phương án của nhóm: nhiều khi phân kì, ít khi hội tụ.", facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ["Khám phá", "Xác định", "Phát triển", "Hoàn thiện"][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: "Thiết kế đầu tiên, theo đúng đặc tả.", facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: "Các điện thoại dày từ 6 mm đến 13 mm lần lượt được thử. Vượt quá giới hạn của khe, điện thoại trồi lên trên gờ.", facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: "Khe dọc theo đế giữa cánh tay và gờ.", facts: () => [['gap', `${M.GAP} mm`], ["chiếc điện thoại dày nhất", `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)}, trọng số ×${w}: điểm trên 5 của mỗi phương án nhân với trọng số.`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: "Phương án có tổng có trọng số cao nhất.", facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: "Giá đỡ, bên trong một hộp kính tưởng tượng.", facts: () => [] },
  planes: { text: "Ba mặt phẳng của hộp kính: đứng, ngang và cạnh.", facts: () => [] },
  views: { text: "Mỗi hình chiếu là vật bị ép phẳng theo một hướng: hình chiếu đứng, hình chiếu bằng và hình chiếu cạnh (góc phần tư thứ nhất).", facts: () => [] },
  sideL: { text: "Một tấm bên, cắt laser từ acrylic.", facts: () => [['material', `acrylic ${M.LASER.sheet} mm`], ['quantity', '2']] },
  sideR: { text: "Tấm bên còn lại.", facts: () => [] },
  bars: { text: "Ba thanh ngang, được ấn vào các lỗ trên cả hai tấm bên.", facts: () => [['quantity', '3']] },
  feet: { text: "Các chân cao su dưới các tấm bên.", facts: () => [['quantity', '4']] },
  centre: { text: "Đường tâm: các đường mà chi tiết đi về vị trí của nó.", facts: () => [] },
  printer: { text: "Một máy in FDM: một bàn in và một khung dàn mang đầu in.", facts: () => [["chiều cao lớp", `${P.layer} mm`]] },
  part: { text: `Giá đỡ được in nằm nghiêng: ${P.layers} lớp, đã vẽ ${M.SHOWN} lớp.`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ["thời gian, đặc", `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: "Đầu phun vẽ đường viền của từng lớp, rồi lấp đầy nó.", facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: "Một tấm acrylic trên bàn của máy cắt.", facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: "Đường cắt, và tấm bên được cắt ra khỏi tấm vật liệu.", facts: s => [["đã cắt được đến đây", `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} trên ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: "Đầu laser và chùm tia của nó, hội tụ trên bề mặt của tấm.", facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: "Sáu người dùng thử (giả định).", facts: () => [] },
  times: { text: "Thời gian mỗi người dùng lắp giá đỡ. Đỏ: bỏ cuộc.", facts: () => [["tỉ lệ thành công", `${f(M.SUCCESS, 0)}%`], ["thời gian trung bình", `${f(M.MEANT, 1)} s`]] },
};
