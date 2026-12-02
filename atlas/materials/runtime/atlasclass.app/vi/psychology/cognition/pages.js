// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; data marked hypothetical or illustrative are invented to show a
// pattern, and the published results (Miller, Ebbinghaus, Loftus and Palmer) are the published figures.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MS = M.MILLER, G = M.GLASS, I = M.IQ;
const ebbTable = tbl(["thời gian kể từ lúc học", ...M.EBB_T.slice(0, 4)], [['savings', ...M.EBB.slice(0, 4).map(r => `${r[1]}%`)]]) +
  tbl(["thời gian kể từ lúc học", ...M.EBB_T.slice(4)], [['savings', ...M.EBB.slice(4).map(r => `${r[1]}%`)]]);
const ctxTable = tbl(['learned', "kiểm tra trên cạn", "kiểm tra dưới nước"], [["trên cạn", M.CTX[0].words, M.CTX[1].words], ['underwater', M.CTX[2].words, M.CTX[3].words]]);
const glassTable = tbl(["câu hỏi một tuần trước đó", "trả lời có kính vỡ"], G.map(g => [g.verb === 'no speed question' ? "không hỏi về tốc độ" : `‘…khi họ ${g.verb} nhau?’`, `${g.yes} trên ${g.n} (${pc(g.yes / g.n)})`]));

export const PAGES = [
  {
    kicker: "Chương 2", title: "Nhận thức", sub: "tri giác, tư duy, trí nhớ và trí thông minh",
    body: `
      <p class="lede">Nhận thức là mọi điều tâm trí làm với thông tin: tiếp nhận và hiểu nó, suy nghĩ và quyết định bằng nó, lưu giữ và lấy lại nó, cùng những khả năng mà các bài kiểm tra trí thông minh cố đo.</p>
      <p>Hình theo dõi thông tin đi qua trí nhớ như <b>mô hình đa kho</b> hình dung. Trong mỗi vòng, ${M.STORE.n} kích thích đến (một minh họa, không phải dữ liệu). Hầu hết phai đi khỏi <b>trí nhớ giác quan</b> trong chốc lát vì không ai chú ý đến chúng. ${M.STORE_ATT} kích thích được chú ý (đỏ) đi vào <b>trí nhớ ngắn hạn</b> và được giữ sống bằng cách ôn lại; ${M.STORE_LTM} trong số đó được <b>mã hóa</b> vào <b>trí nhớ dài hạn</b>, từ đó <b>truy xuất</b> có thể đưa chúng trở lại.</p>
      <p>Chương này lần lượt bàn về:</p>
      <ul>
        <li><b>Tri giác</b> (2.1): não tổ chức cảm giác ra sao, sự chú ý cho điều gì vào, và ta thấy chiều sâu thế nào.</li>
        <li><b>Tư duy</b> (2.2): khái niệm và nguyên mẫu, giải quyết vấn đề, và những lối tắt cùng thiên kiến trong phán đoán.</li>
        <li><b>Trí nhớ</b> (2.3–2.7): các hệ thống của nó, rồi mã hóa, lưu trữ, truy xuất và quên, và cách ký ức được dựng lại mỗi lần được nhớ.</li>
        <li><b>Trí thông minh</b> (2.8): các lý thuyết về nó là gì, các bài kiểm tra được xây dựng và chấm điểm thế nào, và điều gì làm một bài kiểm tra đáng tin cậy, có giá trị và công bằng.</li>
      </ul>
      <p>Kỳ thi AP dành cho đơn vị này 15–25% trọng số. Hầu hết các câu hỏi mô tả một tình huống (một học sinh đang học, một nhân chứng, một bài kiểm tra) và hỏi nó cho thấy khái niệm nào, hoặc yêu cầu bạn đọc thiết kế và dữ liệu của một nghiên cứu.</p>`,
    cam: { target: [ST.stores + 0.6, 2.4, 0], az: -8, el: 14, dist: 72 }, lit: 'items', look: {}, scene: 'stores',
    fig: "Thông tin đi qua trí nhớ",
  },
  {
    kicker: '2.1', title: "Tri giác", sub: "xử lý từ dưới lên và từ trên xuống; gom nhóm Gestalt",
    body: `
      <p class="lede"><b>Cảm giác</b> là các giác quan phát hiện năng lượng; <b>tri giác</b> là việc não tổ chức và diễn giải nó. Cùng một đầu vào có thể được tri giác theo những cách khác nhau.</p>
      <ul>
        <li><b>Xử lý từ dưới lên</b> dựng nên một tri giác từ các đặc điểm thô của đầu vào: đường nét, cạnh, màu sắc.</li>
        <li><b>Xử lý từ trên xuống</b> dùng điều bạn đã biết và mong đợi để diễn giải nó. Nhờ vậy bạn đọc được một chữ viết tay lem nhem, hay nghe ra lời trong một bài hát quen thuộc.</li>
        <li><b>Lược đồ</b> là những khung tinh thần tổ chức kiến thức và dẫn dắt điều bạn mong đợi. <b>Tập tri giác</b> là sự sẵn sàng tri giác điều này mà không phải điều kia, do lược đồ, bối cảnh, kỳ vọng, cảm xúc và văn hóa tạo nên: được báo rằng một bức phác họa mơ hồ là con vịt, bạn sẽ thấy con vịt.</li>
      </ul>
      <p><b>Tâm lý học Gestalt</b> (Wertheimer, Köhler, Koffka) cho rằng cái toàn thể khác với tổng các phần của nó: tâm trí gom các đặc điểm thành tổng thể theo những quy tắc riêng. Hình lấy ${M.GRID * M.GRID} đĩa giống hệt nhau và mỗi lần chỉ đổi một thứ:</p>
      <ul>
        <li><b>Hình và nền</b>: các đĩa nổi lên như hình trên tấm bảng, tức nền của chúng. Trong các tranh đảo nghĩa (một chiếc bình hay hai gương mặt) hai thứ này đổi chỗ cho nhau.</li>
        <li><b>Gần nhau</b>: những thứ ở gần nhau được gom nhóm. Trượt các cột thành từng cặp và bạn thấy ba cặp.</li>
        <li><b>Tương đồng</b>: những thứ giống nhau về màu, hình dạng hay kích thước được gom nhóm. Tô màu xen kẽ các hàng và bạn thấy các hàng.</li>
        <li><b>Khép kín</b>: khoảng hở được lấp đầy để thấy một hình hoàn chỉnh, quen thuộc. Bốn cung được thấy như một vòng tròn.</li>
      </ul>
      <p>Không có gì ở các đĩa thay đổi từ cách gom nhóm này sang cách khác: việc gom nhóm do người tri giác thực hiện.</p>`,
    cam: { target: [ST.gestalt, 3.4, 0], az: -6, el: 6, dist: 46 }, lit: 'discs', look: {}, scene: 'gestalt',
    fig: "Tâm trí gom nhóm những gì nó thấy",
  },
  {
    kicker: '2.1', title: "Chú ý", sub: "chú ý chọn lọc, hiệu ứng bữa tiệc cocktail, và những gì ta không nhìn thấy",
    body: `
      <p class="lede">Ở mỗi thời điểm, các giác quan tiếp nhận nhiều hơn rất nhiều so với những gì tâm trí xử lý được. <b>Chú ý chọn lọc</b> tập trung nhận thức vào một phần nhỏ của nó, còn phần còn lại phần lớn không được để ý.</p>
      <ul>
        <li><b>Hiệu ứng bữa tiệc cocktail</b>: trong một căn phòng ồn ào bạn theo dõi một cuộc trò chuyện, nhưng tên của chính bạn được nhắc ở chỗ khác vẫn thu hút sự chú ý của bạn, nghĩa là đầu vào không được chú ý vẫn được theo dõi ở một mức độ nào đó (Cherry, 1953, nghiên cứu việc nghe một trong hai thông điệp).</li>
        <li><b>Mù do không chú ý</b>: không nhìn thấy một vật hiển nhiên khi sự chú ý hướng đi nơi khác. Trong nghiên cứu của Simons và Chabris (1999), người xem đếm số lần chuyền bóng của các cầu thủ áo trắng. Một người mặc bộ đồ khỉ đột đi xuyên qua trận đấu, dừng lại và đấm ngực; khoảng một nửa số người xem không hề nhận ra.</li>
        <li><b>Mù thay đổi</b>: không nhận ra sự thay đổi trong cảnh, chẳng hạn người đang trò chuyện bị thay bằng một người khác trong lúc có người khiêng một cánh cửa đi giữa họ.</li>
      </ul>
      <p>Trong hình, sự chú ý (đèn rọi xanh lam) đi theo quả bóng khi nó được chuyền giữa đội áo trắng, ${M.PASSES} lần chuyền mỗi vòng. Con khỉ đột (màu đỏ) băng qua sân ngay trước mắt, bên ngoài vùng đèn rọi.</p>
      <p>Bài học cho kỳ thi: ta tri giác điều ta chú ý, không phải mọi thứ trước mắt. Nhân chứng, người lái xe dùng điện thoại và bất kỳ ai mải mê với một việc đều dễ mắc điều này.</p>`,
    cam: { target: [ST.attend, 1.8, 0], az: -10, el: 26, dist: 46 }, lit: 'spot', look: {}, scene: 'attend',
    fig: "Đếm lượt chuyền, bỏ sót con khỉ đột",
  },
  {
    kicker: '2.1', title: "Chiều sâu, tính bất biến và chuyển động", sub: "dấu hiệu hai mắt và một mắt; tính bất biến tri giác; chuyển động biểu kiến",
    body: `
      <p class="lede">Hình ảnh trên mỗi võng mạc là phẳng, vậy mà ta thấy một thế giới ba chiều. Não khôi phục chiều sâu từ các dấu hiệu; trẻ sơ sinh biểu lộ tri giác chiều sâu vào lúc biết bò (vách đá thị giác của Gibson và Walk, 1960).</p>
      <p><b>Dấu hiệu hai mắt</b> cần cả hai mắt:</p>
      <ul>
        <li><b>Chênh lệch võng mạc</b>: hai mắt cách nhau vài xentimét nên mỗi mắt nhận một hình hơi khác nhau. Vật càng gần thì hai hình càng khác nhau nhiều.</li>
        <li><b>Hội tụ</b>: hai mắt xoay vào trong để nhìn một vật ở gần, và não đọc xem chúng xoay bao nhiêu. Trong hình, góc giữa hai đường nhìn tăng từ ${M.convergence(M.DEPTH[1]).toFixed(0)}° lên ${M.convergence(M.DEPTH[0]).toFixed(0)}° khi vật đi từ cách ${M.DEPTH[1]} đến cách ${M.DEPTH[0]} đơn vị.</li>
      </ul>
      <p><b>Dấu hiệu một mắt</b> dùng được với một mắt, và là thứ họa sĩ dùng trên tấm vải phẳng (bức tranh trong hình):</p>
      <ul>
        <li><b>Kích thước tương đối</b>: trong hai vật được cho là cùng cỡ, vật có hình nhỏ hơn trông xa hơn (hai chiếc cột).</li>
        <li><b>Phối cảnh tuyến tính</b>: các đường song song, như đường ray, có vẻ hội tụ khi ra xa.</li>
        <li><b>Gradient kết cấu</b>: kết cấu của một bề mặt trở nên mịn hơn và dày đặc hơn khi ra xa (các thanh tà vẹt).</li>
        <li><b>Chồng lấp</b>: một vật che một phần vật khác được thấy là ở gần hơn.</li>
        <li><b>Độ rõ tương đối</b>: những vật mờ, kém sắc nét trông xa hơn.</li>
      </ul>
      <p><b>Tính bất biến tri giác</b> giữ cho vật ổn định trong khi hình ảnh của chúng thay đổi: <b>bất biến kích thước</b> (người đi xa không có vẻ thu nhỏ lại), <b>bất biến hình dạng</b> (cánh cửa đang mở vẫn trông là hình chữ nhật), và <b>bất biến độ sáng (màu sắc)</b> (tờ giấy trắng vẫn trông trắng trong bóng râm). <b>Chuyển động biểu kiến</b> là chuyển động thấy ở nơi không có chuyển động, như trong một cuốn phim gồm chuỗi nhanh các khung hình tĩnh.</p>`,
    cam: { target: [ST.depth - 1.2, 2.4, 0], az: -18, el: 30, dist: 50 }, lit: 'sight', look: {}, scene: 'depth',
    fig: "Hai mắt và một bức tranh",
  },
  {
    kicker: '2.2', title: "Khái niệm, nguyên mẫu và lược đồ", sub: "tư duy tổ chức thế giới như thế nào",
    body: `
      <p class="lede">Tư duy vận hành nhờ <b>khái niệm</b>: những nhóm tinh thần gồm các vật, sự kiện, ý tưởng hay con người giống nhau. ‘Chim’ cho bạn biết một thứ chưa từng gặp sẽ đẻ trứng và có lông vũ.</p>
      <ul>
        <li>Ta thường hình thành khái niệm quanh một <b>nguyên mẫu</b>, một hình ảnh tinh thần hay ví dụ tốt nhất của loại (nghiên cứu của Eleanor Rosch). Với hầu hết người Mỹ, chim robin là loài chim điển hình hơn chim cánh cụt.</li>
        <li>Trường hợp mới càng gần nguyên mẫu thì ta xếp nó vào loại càng nhanh và dễ. ‘Chim sẻ có phải là chim không?’ được trả lời nhanh hơn ‘Chim cánh cụt có phải là chim không?’, còn những trường hợp mờ nhạt (cà chua có phải là rau không?) thì chậm và gây tranh cãi.</li>
      </ul>
      <p>Trong hình (là minh họa, không phải khoảng cách đo được) các thành viên của khái niệm nằm cách nguyên mẫu một khoảng tùy theo mức độ điển hình. Mỗi vật thăm dò (màu xanh lam) được đánh giá theo mức giống chim robin: chim sẻ nằm gần và được xác định nhanh, chim cánh cụt gần mép và chậm, còn dơi nằm bên ngoài.</p>
      <p><b>Lược đồ</b> là những khung lớn hơn gồm các khái niệm: một bữa ăn nhà hàng hay một buổi học gồm những gì. Jean Piaget mô tả hai cách chúng thay đổi:</p>
      <ul>
        <li><b>Đồng hóa</b>: diễn giải trải nghiệm mới theo một lược đồ sẵn có (đứa trẻ mới biết đi gọi mọi con vật bốn chân là ‘cún’).</li>
        <li><b>Điều tiết</b>: thay đổi lược đồ cho khớp với thông tin mới (biết rằng mèo không phải là chó).</li>
      </ul>`,
    cam: { target: [ST.proto + 0.8, 0.6, 0], az: -8, el: 38, dist: 40 }, lit: 'proto', look: {}, scene: 'proto',
    fig: "Một khái niệm quanh nguyên mẫu của nó",
  },
  {
    kicker: '2.2', title: "Giải quyết vấn đề", sub: "thuật toán và quy tắc kinh nghiệm; tập tâm thế và cố định chức năng; sáng tạo",
    body: `
      <p class="lede">Có hai chiến lược giải quyết vấn đề: làm theo một quy trình chắc chắn đúng, hoặc đi đường tắt thường đúng.</p>
      <ul>
        <li><b>Thuật toán</b> là một quy trình có phương pháp, từng bước, đảm bảo tìm ra lời giải: thử mọi cách sắp xếp có thể của các chữ cái trong một từ đảo chữ. Chắc chắn, nhưng thường chậm.</li>
        <li><b>Quy tắc kinh nghiệm</b> (heuristic) là một chiến lược tư duy đơn giản, một quy tắc ngón tay cái, nhanh nhưng có thể sai: thử trước những tổ hợp chữ cái có khả năng nhất.</li>
      </ul>
      <p>Trong hình, đáp án nằm trong một trong ${M.SEARCH.n} chiếc hộp. Thuật toán mở lần lượt từng hộp và tìm thấy ở lần kiểm tra thứ ${M.ALG_CHECKS}; quy tắc kinh nghiệm thử những chỗ mà kinh nghiệm chỉ ra (màu xanh lam) và tìm thấy ở lần kiểm tra thứ ${M.HEU_CHECKS}. Nếu đáp án nằm ở một chỗ khó ngờ tới, thì quy tắc kinh nghiệm lại là cách chậm.</p>
      <p>Những trở ngại khi giải quyết vấn đề:</p>
      <ul>
        <li><b>Khuôn nếp tư duy</b> (mental set): tiếp cận một vấn đề theo cách đã hiệu quả trước đây. Trong các bài toán bình đựng nước của Luchins, những người đã giải vài bài bằng một công thức dài vẫn tiếp tục dùng nó cả khi có công thức đơn giản hơn.</li>
        <li><b>Sự cố định chức năng</b> (functional fixedness): chỉ nghĩ về một đồ vật theo công dụng thông thường của nó. Trong bài toán cây nến của Duncker, những người được đưa một cây nến, diêm và một hộp đinh ghim khó nhận ra chiếc hộp có thể làm giá đỡ cho cây nến.</li>
      </ul>
      <p><b>Chức năng điều hành</b>, chủ yếu nằm ở các thùy trán, là những kỹ năng nhận thức quản lý việc giải quyết vấn đề: lập kế hoạch, sắp xếp, giữ mục tiêu trong đầu, chuyển đổi chiến lược và kiềm chế xung động. Chúng cũng giúp có <b>tư duy phản biện</b>: cân nhắc bằng chứng và đặt câu hỏi về các giả định trước khi đi đến kết luận.</p>
      <p><b>Sáng tạo</b> là khả năng tạo ra những ý tưởng vừa mới lạ vừa có giá trị. Nó dựa vào <b>tư duy phân kỳ</b>, mở rộng số lời giải có thể có (một viên gạch có bao nhiêu công dụng?), cũng như <b>tư duy hội tụ</b>, thu hẹp các khả năng về một lời giải tốt nhất (một câu hỏi trắc nghiệm).</p>`,
    cam: { target: [ST.search, 1.4, 0], az: -4, el: 48, dist: 38 }, lit: 'lids', look: {}, scene: 'search',
    fig: "Mọi chỗ lần lượt, hay những chỗ có khả năng cao",
  },
  {
    kicker: '2.2', title: "Phán đoán và quyết định", sub: "quy tắc kinh nghiệm, định khung, mồi và các ngụy biện",
    body: `
      <p class="lede">Amos Tversky và Daniel Kahneman cho thấy các phán đoán nhanh dựa vào những quy tắc kinh nghiệm gây ra các sai lầm có thể dự đoán.</p>
      <ul>
        <li><b>Quy tắc kinh nghiệm đại diện</b>: đánh giá khả năng xảy ra của một việc theo mức nó khớp với một nguyên mẫu, bỏ qua tỉ lệ nền. Được kể rằng một người đàn ông ít nói thích thơ, người ta đoán ‘giáo sư văn học cổ điển’ hơn ‘tài xế xe tải’, dù tài xế xe tải đông hơn giáo sư văn học cổ điển rất nhiều.</li>
        <li><b>Quy tắc kinh nghiệm sẵn có</b>: đánh giá khả năng xảy ra của một sự kiện theo mức dễ nghĩ ra ví dụ. Những sự kiện sống động, gần đây, được đưa tin rộng rãi (một vụ rơi máy bay, một vụ cá mập tấn công) có vẻ phổ biến hơn thực tế.</li>
        <li><b>Định khung</b>: cách một vấn đề được nêu ra làm thay đổi quyết định và phán đoán. Thịt bò xay dán nhãn ‘75% nạc’ được ưa chuộng hơn cùng loại thịt dán nhãn ‘25% mỡ’; một ca phẫu thuật có ‘tỉ lệ sống sót 90%’ được chọn nhiều hơn ca có ‘tỉ lệ tử vong 10%’.</li>
        <li><b>Mồi</b>: kích hoạt các liên tưởng, thường không có nhận thức, định hình điều bạn tri giác, nhớ lại và quyết định tiếp theo.</li>
        <li><b>Ngụy biện chi phí chìm</b>: tiếp tục đầu tư vào một thứ vì những gì đã bỏ ra cho nó (ngồi xem hết một bộ phim dở vì đã trả tiền vé).</li>
        <li><b>Ngụy biện của người đánh bạc</b>: tin rằng các sự kiện ngẫu nhiên bị ảnh hưởng bởi các sự kiện trước, nên sau một chuỗi cùng một kết quả thì kết quả kia ‘đến lượt’.</li>
      </ul>
      <p>Hình tung một đồng xu công bằng. Trước khi tung lần nào, xác suất được năm mặt ngửa liên tiếp là ½<sup>5</sup> = ${pc(M.RUN5, 1)}. Nhưng khi bốn lần đã ra, lần thứ năm vẫn là ${pc(M.P_HEADS)} ngửa: đồng xu không có trí nhớ. Các cột cho lần tung tiếp theo không bao giờ dịch chuyển, bất kể chuỗi trước ra sao.</p>
      <p>Những sai lầm liên quan bạn có thể gặp: <b>thiên kiến xác nhận</b> (tìm bằng chứng ủng hộ điều mình đã tin) và <b>tự tin quá mức</b> (tự tin hơn mức đúng).</p>`,
    cam: { target: [ST.coins - 1.2, 2.2, 0], az: -6, el: 18, dist: 52 }, lit: 'chance', look: {}, scene: 'coins',
    fig: "Đồng xu không có trí nhớ",
  },
  {
    kicker: '2.3', title: "Giới thiệu về trí nhớ", sub: "mã hóa, lưu trữ và truy xuất; mô hình đa kho",
    body: `
      <p class="lede"><b>Trí nhớ</b> là việc học được lưu giữ theo thời gian. Nó cần ba quá trình: <b>mã hóa</b> (đưa thông tin vào), <b>lưu trữ</b> (giữ nó) và <b>truy xuất</b> (lấy nó ra lại).</p>
      <p><b>Mô hình đa kho</b> (Atkinson và Shiffrin, 1968) mô tả trí nhớ qua ba giai đoạn:</p>
      ${tbl(['store', 'holds', "bao lâu"], [["trí nhớ cảm giác", "một bản ghi lớn, ngắn ngủi của mọi đầu vào cảm giác", `thị giác (iconic): ${M.SENSE.iconic}; thính giác (echoic): ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} giây`], ["trí nhớ ngắn hạn", `khoảng ${MS.span} ± ${MS.pm} mục`, `dưới khoảng ${M.STM_S} giây nếu không nhắc lại`], ["trí nhớ dài hạn", "về cơ bản không giới hạn", "tới suốt đời"]])}
      <ul>
        <li><b>Chú ý</b> chuyển thông tin từ trí nhớ cảm giác vào trí nhớ ngắn hạn; phần còn lại bị mất.</li>
        <li><b>Nhắc lại duy trì</b>, tức lặp lại thông tin, giữ nó trong trí nhớ ngắn hạn (vòng lặp phía trên hộp trong hình).</li>
        <li><b>Mã hóa</b> chuyển nó vào trí nhớ dài hạn; <b>truy xuất</b> đưa nó trở lại trí nhớ ngắn hạn, nơi bạn nhận biết được nó.</li>
      </ul>
      <p>Các nhà nghiên cứu sau đó đã tinh chỉnh mô hình: trí nhớ ngắn hạn là một <b>trí nhớ làm việc</b> chủ động (trang sau), và một số thông tin đến trí nhớ dài hạn một cách tự động, không cần nhắc lại. Mô hình <b>các mức xử lý</b> (Craik và Lockhart, 1972) giải thích việc ghi nhớ bằng độ sâu xử lý thông tin hơn là bằng kho chứa nó (trang 2.4).</p>`,
    cam: { target: [ST.stores - 1.2, 2.6, 0], az: 8, el: 10, dist: 60 }, lit: 'stm', look: {}, scene: 'stores',
    fig: "Ba kho",
  },
  {
    kicker: '2.3', title: "Trí nhớ làm việc và trí nhớ dài hạn", sub: "mô hình trí nhớ làm việc; trí nhớ tường minh và ngầm định; trí nhớ trong não",
    body: `
      <p class="lede">Alan Baddeley và Graham Hitch (1974) tái định nghĩa trí nhớ ngắn hạn thành <b>trí nhớ làm việc</b>: một không gian làm việc giữ và xử lý thông tin trong lúc bạn dùng nó.</p>
      <ul>
        <li><b>Bộ điều hành trung tâm</b> điều khiển sự chú ý và phối hợp các bộ phận còn lại (màu đỏ trong hình, gửi sự chú ý đến từng bộ phận phụ trợ một lần).</li>
        <li><b>Vòng lặp âm vị</b> giữ âm thanh và từ bằng cách nhắc lại, như đọc đi đọc lại một số điện thoại.</li>
        <li><b>Bảng phác thị giác không gian</b> giữ hình ảnh và bố cục không gian, như hình dung đường về nhà.</li>
        <li><b>Bộ đệm giai đoạn</b> (Baddeley bổ sung năm 2000) liên kết các bộ phận với trí nhớ dài hạn thành một giai đoạn thống nhất.</li>
      </ul>
      <p>Vì vòng lặp và bảng phác tách biệt nhau, một nhiệm vụ bằng lời và một nhiệm vụ thị giác cản nhau ít hơn hai nhiệm vụ bằng lời.</p>
      <p><b>Trí nhớ dài hạn</b> có hai loại lớn:</p>
      ${tbl(['kind', "nó là gì", 'example'], [["tường minh (khai báo)", "sự kiện và trải nghiệm bạn biết một cách có ý thức và có thể nói ra", ''], ["· giai đoạn (episodic)", "trải nghiệm cá nhân, gắn với một thời điểm và địa điểm", "ngày đầu tiên của bạn ở trường cấp ba"], ["· ngữ nghĩa (semantic)", "sự kiện và kiến thức chung", "Paris là thủ đô của nước Pháp"], ["ngầm định (không khai báo)", "được lưu giữ mà không có hồi tưởng có ý thức", ''], ["· thủ tục (procedural)", "kỹ năng và thói quen", "đi xe đạp, gõ phím"]])}
      <p><b>Trí nhớ triển vọng</b> là nhớ làm một việc trong tương lai (uống thuốc lúc 8 giờ tối).</p>
      <p><b>Trong não.</b> <b>Hồi hải mã</b> là then chốt để hình thành ký ức tường minh mới, sau đó được củng cố để lưu trữ trong vỏ não; <b>tiểu não</b> và hạch nền hỗ trợ các ký ức ngầm định như phản xạ có điều kiện và kỹ năng; thùy trán hỗ trợ trí nhớ làm việc. Ở mức khớp thần kinh, <b>tăng cường lâu dài</b> (LTP) là sự tăng bền vững độ mạnh của một khớp thần kinh sau kích thích ngắn, nhanh, và được cho là cơ sở thần kinh của học tập và trí nhớ.</p>`,
    cam: { target: [ST.wm, 2.8, 0], az: -4, el: 10, dist: 44 }, lit: 'exec', look: {}, scene: 'wm',
    fig: "Một không gian làm việc cùng các bộ phận phụ trợ",
  },
  {
    kicker: '2.4', title: "Mã hóa ký ức", sub: "xử lý tự động và xử lý có nỗ lực; các mức xử lý; chia khối và mẹo ghi nhớ",
    body: `
      <p class="lede">Một số thông tin được mã hóa mà không cần cố gắng; nhiều thông tin đòi hỏi nỗ lực, và cách bạn mã hóa quyết định bạn sẽ nhớ nó tốt đến đâu.</p>
      <ul>
        <li><b>Xử lý tự động</b>: mã hóa vô thức những thông tin ngẫu nhiên, như bạn đã ở đâu sáng nay, bạn đã gặp một từ bao nhiêu lần, hay thứ tự các sự kiện trong ngày.</li>
        <li><b>Xử lý có nỗ lực</b>: mã hóa đòi hỏi sự chú ý và nỗ lực có ý thức, như học các thuật ngữ trên trang này.</li>
      </ul>
      <p><b>Các mức xử lý</b> (Craik và Lockhart, 1972): <b>xử lý nông</b> mã hóa bề mặt, tức các chữ cái của một từ (cấu trúc) hoặc âm của nó (âm vị); <b>xử lý sâu</b> mã hóa nghĩa của nó (ngữ nghĩa). Xử lý càng sâu thì ghi nhớ càng tốt. Gắn tài liệu với bản thân, tức <b>hiệu ứng tự quy chiếu</b>, đặc biệt sâu.</p>
      <p>Những cách mã hóa được nhiều hơn:</p>
      <ul>
        <li><b>Chia khối</b>: tổ chức các mục thành những đơn vị quen thuộc, vừa tầm. Trong hình, ${M.LETTERS.length} chữ cái nhiều hơn mức trí nhớ ngắn hạn giữ được khi xét từng chữ (${MS.span} ± ${MS.pm}, Miller, ${MS.year}); gom lại thành ${M.CHUNKS.join(', ')}, chúng chỉ còn ${M.CHUNKS.length} khối, nằm gọn trong mức đó.</li>
        <li><b>Mẹo ghi nhớ</b>: các công cụ hỗ trợ trí nhớ, thường là hình ảnh sống động hoặc cách tổ chức. <b>Phương pháp lâu đài trí nhớ (method of loci)</b> đặt từng mục tại một điểm dọc theo lộ trình quen thuộc và ‘đi bộ’ qua lộ trình đó để nhớ lại chúng; từ viết tắt (ROY G BIV) và vần điệu là những cách khác.</li>
        <li><b>Phân loại và phân cấp</b>: tổ chức tài liệu thành các khái niệm rộng được chia thành những khái niệm hẹp hơn, như một dàn ý.</li>
      </ul>`,
    cam: { target: [ST.chunk, 1.4, -0.6], az: -4, el: 26, dist: 42 }, lit: 'chunks', look: {}, scene: 'chunk',
    fig: "Mười hai chữ cái, bốn khối",
  },
  {
    kicker: '2.4', title: "Vị trí trong chuỗi và giãn cách", sub: "hiệu ứng đầu và hiệu ứng gần nhất; luyện tập phân tán",
    body: `
      <p class="lede">Học một danh sách rồi thử nhớ lại ngay: bạn nhớ rõ nhất các mục đầu và cuối. Đây là <b>hiệu ứng vị trí trong chuỗi</b>.</p>
      <ul>
        <li><b>Hiệu ứng đầu</b>: nhớ lại tốt hơn các mục đầu tiên. Chúng được nhắc lại nhiều hơn nên nhiều mục trong số đó đi vào trí nhớ dài hạn.</li>
        <li><b>Hiệu ứng gần nhất</b>: nhớ lại tốt hơn các mục cuối cùng, vẫn còn trong trí nhớ ngắn hạn khi việc nhớ lại bắt đầu.</li>
      </ul>
      <p>Hình vẽ dữ liệu giả định theo kiểu mẫu kinh điển: phần trăm số người nhớ lại từng từ của một danh sách ${M.SERIAL.now.length} từ. Khi nhớ lại ngay (màu đỏ), đường cong có dạng chữ U: ${M.SERIAL.now[0]}% cho từ đầu tiên, ${Math.min(...M.SERIAL.now)}% ở giữa, ${M.SERIAL.now.at(-1)}% cho từ cuối cùng. Sau một khoảng trễ được lấp bằng việc đếm lùi (màu xanh lam), trí nhớ ngắn hạn đã bị xóa sạch: hiệu ứng gần nhất biến mất và hiệu ứng đầu vẫn còn.</p>
      <p>Kiểu mẫu đó là bằng chứng cho các kho ngắn hạn và dài hạn tách biệt. Trong một câu hỏi ‘hiệu ứng nào?’, hãy xét đầu nào của danh sách được ưu ái và việc nhớ lại diễn ra lúc nào.</p>
      <p><b>Hiệu ứng giãn cách</b>: ta ghi nhớ thông tin tốt hơn khi việc học được dàn trải theo thời gian (<b>luyện tập phân tán</b>) so với khi nhồi nhét vào một buổi (<b>luyện tập dồn</b>), kể cả khi tổng thời gian như nhau. Ebbinghaus nhận ra điều này vào những năm 1880. Học giãn cách kèm tự kiểm tra hiệu quả hơn một đêm đọc đi đọc lại.</p>`,
    cam: { target: [ST.serial, 3.0, 0], az: -4, el: 6, dist: 42 }, lit: 'now', look: {}, scene: 'serial',
    fig: "Đầu và cuối được nhớ rõ nhất",
  },
  {
    kicker: '2.5', title: "Lưu trữ ký ức", sub: "trí nhớ giác quan, ngắn hạn và dài hạn; củng cố; chứng mất trí nhớ",
    body: `
      <p class="lede">Mỗi kho lưu trữ có dung lượng và thời gian lưu giữ riêng.</p>
      <ul>
        <li><b>Trí nhớ giác quan</b> giữ một bản sao gần như đầy đủ của những gì các giác quan ghi nhận, trong rất ngắn. <b>Trí nhớ hình ảnh</b> (thị giác) kéo dài ${M.SENSE.iconic}: trong các thí nghiệm của George Sperling (1960), những người thoáng nhìn một lưới chữ cái có thể kể lại bất kỳ hàng nào được gợi ý ngay sau khi lưới biến mất, nhưng không kể được cả lưới. <b>Trí nhớ âm thanh</b> (thính giác) kéo dài ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} giây, nên bạn vẫn có thể ‘phát lại’ điều ai đó vừa nói.</li>
        <li><b>Trí nhớ ngắn hạn</b> giữ khoảng ${MS.span} ± ${MS.pm} mục (George Miller, ${MS.year}); các nghiên cứu sau này cho thấy khoảng ${M.COWAN} khối thông tin. Nếu không nhẩm lại, nó phai đi trong khoảng ${M.STM_S} giây.</li>
        <li><b>Trí nhớ dài hạn</b> có dung lượng về cơ bản là không giới hạn và có thể kéo dài cả đời.</li>
      </ul>
      <p>Hình minh họa dạng đường cong mà Peterson và Peterson (1959) tìm thấy khi họ đưa cho người tham gia ba phụ âm rồi bảo họ đếm lùi từng ba để không nhẩm lại được (giá trị chỉ mang tính minh họa): khả năng nhớ lại giảm mạnh chỉ trong vài giây, từ ${Math.round(M.recallAt(0))}% ngay lập tức xuống còn khoảng ${Math.round(M.recallAt(M.DECAY.max))}% sau ${M.DECAY.max} giây.</p>
      <p><b>Nhẩm lại để duy trì</b> (lặp lại đơn giản) giữ thông tin trong trí nhớ ngắn hạn; <b>nhẩm lại có xử lý sâu</b> (liên kết nó với những gì bạn đã biết) giúp chuyển nó vào kho lưu trữ dài hạn.</p>
      <p><b>Củng cố trí nhớ</b> là sự lưu trữ trong hệ thần kinh của một ký ức dài hạn: theo thời gian, và đặc biệt trong lúc ngủ, những ký ức hình thành với sự trợ giúp của hồi hải mã được ổn định trong vỏ não. <b>Trí nhớ tự truyện</b> là trí nhớ về các sự kiện trong cuộc đời mình, một sự pha trộn giữa trí nhớ tình tiết và trí nhớ ngữ nghĩa. Một số rất ít người có <b>trí nhớ tự truyện siêu việt</b> (hyperthymesia) có thể nhớ lại các sự kiện của gần như mọi ngày trong đời.</p>
      <p><b>Khi việc lưu trữ thất bại.</b> Chấn thương, bệnh tật và sự phát triển đều có thể làm suy giảm việc lưu trữ. <b>Chứng mất trí nhớ</b> (amnesia) là sự mất ký ức, thường do chấn thương hoặc bệnh của não:</p>
      <ul>
        <li><b>Mất trí nhớ thuận chiều</b>: không thể hình thành ký ức mới sau chấn thương. Henry Molaison (‘H.M.’), sau cuộc phẫu thuật năm 1953 cắt bỏ phần lớn cả hai thùy thái dương trong, bao gồm hồi hải mã, không thể hình thành ký ức tường minh mới, nhưng ông vẫn tiến bộ nhờ luyện tập bài vẽ qua gương: trí nhớ ngầm (thủ tục) của ông còn nguyên vẹn.</li>
        <li><b>Mất trí nhớ ngược chiều</b>: không thể truy xuất những ký ức hình thành trước chấn thương.</li>
        <li><b>Mất trí nhớ thời thơ ấu</b>: người lớn nhớ rất ít hoặc không nhớ gì về giai đoạn trước khoảng 3–4 tuổi, khi các vùng não cho trí nhớ tường minh bền vững vẫn đang phát triển.</li>
        <li><b>Bệnh Alzheimer</b> là một bệnh não tiến triển, thường bắt đầu bằng khó khăn trong việc hình thành ký ức mới rồi tiếp tục bào mòn các ký ức cũ hơn.</li>
      </ul>`,
    cam: { target: [ST.decay, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'stmcurve', look: {}, scene: 'decay',
    fig: "Trí nhớ ngắn hạn khi không nhắc lại",
  },
  {
    kicker: '2.6', title: "Truy xuất ký ức", sub: "nhớ lại, nhận ra và học lại; gợi ý truy xuất; bối cảnh và trạng thái",
    body: `
      <p class="lede">Một ký ức có thể được lưu trữ mà vẫn không quay lại khi bạn cần. Ba thước đo truy xuất cho thấy những lượng khác nhau:</p>
      <ul>
        <li><b>Nhớ lại</b>: truy xuất thông tin mà không có gợi ý (câu hỏi điền vào chỗ trống).</li>
        <li><b>Nhận ra</b>: xác định thông tin bạn đã học trước đó trong số các lựa chọn (câu hỏi trắc nghiệm). Dễ hơn nhớ lại.</li>
        <li><b>Học lại</b>: học một điều lần thứ hai nhanh hơn lần đầu. Ngay cả điều bạn không nhớ lại hay nhận ra được cũng có thể để lại <b>mức tiết kiệm</b> (trang 2.7).</li>
      </ul>
      <p><b>Gợi ý truy xuất</b> là những mỏ neo của ký ức: càng nhiều gợi ý gắn với một ký ức lúc mã hóa càng tốt. <b>Mồi</b> kích hoạt các liên tưởng khiến những ký ức liên quan dễ chạm tới hơn. <b>Nguyên lý đặc thù mã hóa</b> nói rằng các gợi ý có mặt lúc mã hóa là gợi ý truy xuất tốt nhất, điều này giải thích ba hiện tượng tiếp theo:</p>
      <ul>
        <li><b>Trí nhớ phụ thuộc bối cảnh</b>: nhớ lại tốt hơn ở khung cảnh nơi bạn đã học. Godden và Baddeley (1975) cho thợ lặn học từ trên cạn hoặc dưới nước; họ nhớ được nhiều hơn khi được kiểm tra ở nơi đã học. Hình đưa ra số liệu giả định theo kiểu mẫu đó:</li>
      </ul>
      ${ctxTable}
      <ul>
        <li><b>Trí nhớ phụ thuộc trạng thái</b>: nhớ lại tốt hơn khi ở cùng trạng thái bên trong như lúc học (tỉnh táo, mệt mỏi, đã dùng caffeine).</li>
        <li><b>Trí nhớ phù hợp tâm trạng</b>: ta có xu hướng nhớ lại những trải nghiệm khớp với tâm trạng hiện tại, tốt hay xấu.</li>
      </ul>
      <p><b>Hiệu ứng kiểm tra</b> (luyện tập truy xuất): trí nhớ được tăng cường sau khi truy xuất thông tin thay vì chỉ đọc lại. <b>Siêu nhận thức</b>, tức suy nghĩ về chính suy nghĩ của mình, giúp bạn đánh giá mình thực sự biết điều gì.</p>`,
    cam: { target: [ST.context, 3.2, 0], az: -6, el: 8, dist: 38 }, lit: 'same', look: {}, scene: 'context',
    fig: "Nhớ lại tốt nhất ở nơi bạn đã học",
  },
  {
    kicker: '2.7', title: "Lãng quên", sub: "đường cong lãng quên; thất bại mã hóa, phai mờ và thất bại truy xuất",
    body: `
      <p class="lede">Hermann Ebbinghaus (1885) học thuộc các danh sách âm tiết vô nghĩa (như JIH và BAZ), rồi học lại chúng sau những khoảng trễ. Ông đo phần còn lại bằng <b>mức tiết kiệm</b>: thời gian học lại ít hơn thời gian học lần đầu bao nhiêu.</p>
      ${ebbTable}
      <p>mức tiết kiệm = (thời gian học − thời gian học lại) ÷ thời gian học</p>
      <p><b>Đường cong lãng quên</b>: lúc đầu quên rất nhanh, sau đó chậm dần. Trong số liệu của ông, mức tiết kiệm giảm xuống ${M.EBB[0][1]}% trong vòng ${M.EBB_T[0]} và xuống ${M.EBB[3][1]}% trong vòng ${M.EBB_T[3]}, nhưng vẫn còn ${M.EBB.at(-1)[1]}% sau ${M.EBB_T.at(-1)}. Hình vẽ các điểm của ông trên thang thời gian logarit.</p>
      <p>Vì sao ta quên:</p>
      <ul>
        <li><b>Thất bại mã hóa</b>: thông tin chưa bao giờ đi vào trí nhớ dài hạn. Hầu hết mọi người không vẽ được mặt trước của đồng xu mà họ đã cầm hàng nghìn lần.</li>
        <li><b>Phai mờ lưu trữ</b>: dấu vết ký ức vật lý phai đi theo thời gian.</li>
        <li><b>Thất bại truy xuất</b>: ký ức được lưu nhưng không thể chạm tới. Hiện tượng <b>đầu lưỡi</b> là ví dụ kinh điển: bạn biết chữ cái đầu của từ nhưng không nhớ ra được, và một gợi ý có thể giải phóng nó.</li>
      </ul>
      <p>Học quá mức (luyện tập vượt quá lần đọc thuộc hoàn hảo đầu tiên) làm tăng khả năng ghi nhớ, và học lại giãn cách làm đường cong phẳng hơn.</p>`,
    cam: { target: [ST.forget, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'ebb', look: {}, scene: 'forget',
    fig: "Đường cong lãng quên",
  },
  {
    kicker: '2.7', title: "Sự nhiễu và sự đè nén", sub: "nhiễu xuôi và nhiễu ngược; quên có động cơ",
    body: `
      <p class="lede">Các ký ức cạnh tranh nhau. Học điều này có thể làm gián đoạn việc nhớ lại điều khác, theo cả hai chiều thời gian.</p>
      <ul>
        <li><b>Nhiễu xuôi</b> (proactive interference): cái đã học cũ làm gián đoạn việc nhớ lại thông tin mới (pro = về phía trước). Mật mã tủ khóa năm ngoái cứ hiện ra khi bạn cố nhớ mật mã năm nay.</li>
        <li><b>Nhiễu ngược</b> (retroactive interference): cái học mới làm gián đoạn việc nhớ lại thông tin cũ (retro = về phía sau). Sau khi học từ vựng tiếng Tây Ban Nha, những từ tiếng Pháp bạn học trước đó khó nhớ lại hơn.</li>
      </ul>
      <p>Trong hình, danh sách A được học trước và danh sách B học sau. Khi kiểm tra B, các từ của A đẩy về phía trước và một số từ của B bị mất (nhiễu xuôi); khi kiểm tra A, B vươn ngược về sau (nhiễu ngược). Mẹo ghi nhớ: gọi tên sự nhiễu theo hướng mà sự gián đoạn đi từ cái học <i>gây nhiễu</i>.</p>
      <p>Sigmund Freud đề xuất <b>sự đè nén</b> (repression), tức là đẩy những ký ức gây lo âu ra khỏi ý thức; nhiều nhà nghiên cứu nghi ngờ nó xảy ra như ông mô tả, vì các sự kiện sang chấn thường được nhớ lại quá rõ.</p>`,
    cam: { target: [ST.interfere, 2.8, 0], az: -4, el: 10, dist: 42 }, lit: 'pull', look: {}, scene: 'interfere',
    fig: "Cũ đẩy tới, mới vươn ngược",
  },
  {
    kicker: '2.7', title: "Trí nhớ như sự tái dựng", sub: "hiệu ứng thông tin sai lệch, quên nguồn và ký ức giả",
    body: `
      <p class="lede">Trí nhớ không phải là một bản ghi. Mỗi lần truy xuất một ký ức, ta dựng lại nó, và những gì ta đã học từ đó đến nay có thể được đan vào: đó là <b>tái củng cố</b> (reconsolidation) và <b>trí nhớ kiến tạo</b>.</p>
      <p><b>Hiệu ứng thông tin sai lệch</b> (Elizabeth Loftus): thông tin gây hiểu lầm sau một sự kiện làm méo mó ký ức về nó. Loftus và Palmer (1974) cho sinh viên xem phim về các vụ va chạm xe hơi. Khi được hỏi hai xe chạy nhanh bao nhiêu lúc ‘đâm sầm vào’ nhau, họ ước lượng trung bình khoảng ${M.SPEED.smashed} dặm/giờ; khi được hỏi về hai xe ‘chạm vào’ nhau, khoảng ${M.SPEED.contacted} dặm/giờ. Trong thí nghiệm thứ hai, một tuần sau những câu hỏi đó, tất cả được hỏi liệu họ có thấy kính vỡ không. Trong phim không có cảnh nào như vậy:</p>
      ${glassTable}
      <p>Chỉ một động từ, từ một tuần trước, đã làm số câu trả lời ‘có’ sai tăng hơn gấp đôi: ${pc(G[0].yes / G[0].n)} so với ${pc(G[1].yes / G[1].n)} và ${pc(G[2].yes / G[2].n)}.</p>
      <ul>
        <li><b>Mất trí nhớ về nguồn</b> (source amnesia, nhầm nguồn): nhớ một điều nhưng quên nó từ đâu đến, như khi bạn nhớ một giấc mơ như một sự kiện có thật, hoặc nhớ điều mình đọc như điều mình đã thấy.</li>
        <li><b>Phóng đại do tưởng tượng</b> (imagination inflation): tưởng tượng một sự kiện nhiều lần khiến nó giống một ký ức hơn. Sự gợi ý còn có thể đi xa hơn và gieo một ký ức sai: trong nghiên cứu ‘lạc trong trung tâm thương mại’ của Loftus và Pickrell (1995), ${M.LOST_MALL.yes} trong ${M.LOST_MALL.n} người lớn đã nhớ lại, đầy đủ hoặc một phần, một sự kiện thời thơ ấu mà gia đình họ nói là chưa bao giờ xảy ra.</li>
      </ul>
      <p>Với kỳ thi: lời khai của nhân chứng, những câu hỏi dẫn dắt trong phỏng vấn, và các ký ức ‘được phục hồi’ về sang chấn bị quên từ lâu đều dễ chịu những tác động này. Sự tự tin vào một ký ức không phải là bằng chứng cho thấy nó chính xác.</p>`,
    cam: { target: [ST.loftus - 2.4, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'glass', look: {}, scene: 'loftus',
    fig: "Kính vỡ chưa từng có ở đó",
  },
  {
    kicker: '2.8', title: "Các lý thuyết về trí thông minh", sub: "g, đa trí tuệ, thuyết tam nguyên, trí tuệ lưu động và kết tinh",
    body: `
      <p class="lede"><b>Trí thông minh</b> là khả năng học từ kinh nghiệm, giải quyết vấn đề và dùng kiến thức để thích nghi với tình huống mới. Các nhà tâm lý học không đồng ý với nhau về việc nó là một năng lực hay nhiều năng lực.</p>
      <ul>
        <li><b>Trí thông minh chung (<i>g</i>)</b>. Charles Spearman (1904) nhận thấy những người đạt điểm cao ở một loại bài kiểm tra thường đạt điểm cao ở các loại khác. Dùng <b>phân tích nhân tố</b>, một phương pháp thống kê tìm ra các cụm mục có liên quan, ông lập luận rằng có một năng lực chung nằm dưới tất cả chúng. Trong hình, mỗi điểm bài kiểm tra đứng trên cùng một khối đỏ, <i>g</i>, cộng với một khối xanh lam riêng cho bài kiểm tra đó (minh họa).</li>
        <li><b>Năng lực tinh thần cơ bản</b>: L. L. Thurstone xác định bảy cụm năng lực (như lưu loát ngôn từ, năng lực không gian và trí nhớ), nhưng người mạnh ở một cụm thường mạnh ở các cụm khác, điều này ủng hộ <i>g</i>.</li>
        <li><b>Đa trí tuệ</b>: Howard Gardner đề xuất tám trí tuệ tương đối độc lập: ngôn ngữ, logic–toán học, âm nhạc, không gian, vận động cơ thể, nội tâm, giao tiếp và tự nhiên. Bằng chứng ông nêu: những người mắc <b>hội chứng savant</b>, có kỹ năng đặc biệt ở một lĩnh vực bên cạnh năng lực hạn chế ở các lĩnh vực khác, và tổn thương não phá hủy một năng lực mà để nguyên những năng lực còn lại.</li>
        <li><b>Thuyết tam nguyên</b>: ba trí tuệ của Robert Sternberg: <b>phân tích</b> (giải quyết vấn đề mang tính học thuật), <b>sáng tạo</b> (thích nghi với tình huống mới, nảy sinh ý tưởng) và <b>thực tiễn</b> (các việc hằng ngày có nhiều hơn một lời giải).</li>
        <li><b>Trí tuệ lưu động và trí tuệ kết tinh</b> (Raymond Cattell): trí tuệ <b>lưu động</b> là khả năng suy luận nhanh và trừu tượng, thường suy giảm ở tuổi trưởng thành muộn; trí tuệ <b>kết tinh</b> là kiến thức tích lũy và kỹ năng ngôn ngữ, thường giữ nguyên hoặc tăng theo tuổi.</li>
      </ul>
      <p><b>Trí tuệ cảm xúc</b> (Salovey và Mayer) là khả năng nhận biết, hiểu, quản lý và sử dụng cảm xúc.</p>`,
    cam: { target: [ST.g, 2.4, 0], az: -10, el: 14, dist: 40 }, lit: 'gpart', look: {}, scene: 'g',
    fig: "Một năng lực nằm dưới mọi điểm số",
  },
  {
    kicker: '2.8', title: "Đo lường trí thông minh", sub: "tuổi tâm thần, IQ, chuẩn hóa và đường cong chuẩn",
    body: `
      <p class="lede">Alfred Binet và Théodore Simon (1905) xây dựng bài kiểm tra thực tiễn đầu tiên để tìm những học sinh tiểu học Pháp cần được giúp đỡ thêm. Bài kiểm tra ước lượng <b>tuổi trí tuệ</b>: mức thể hiện điển hình của một độ tuổi theo năm sinh.</p>
      <p>Lewis Terman ở Stanford chỉnh sửa nó cho người Mỹ (<b>Stanford-Binet</b>, 1916) và dùng <b>chỉ số thông minh</b>:</p>
      <p>IQ = tuổi trí tuệ ÷ tuổi thực × 100</p>
      <p>Một em ${M.RATIO_EX.ca} tuổi thể hiện như một em ${M.RATIO_EX.ma} tuổi bình thường có IQ là ${M.ratioIQ(M.RATIO_EX.ma, M.RATIO_EX.ca)}. Tỉ số này dùng không tốt cho người lớn, nên các bài kiểm tra hiện đại như <b>WAIS</b> (người lớn) và <b>WISC</b> (trẻ em) của David Wechsler so sánh một người với những người cùng tuổi. WAIS cho một điểm tổng và các điểm thành phần (như hiểu ngôn ngữ, suy luận tri giác, trí nhớ làm việc và tốc độ xử lý). Ngày nay điểm IQ thường được dùng để xác định học sinh cần các dịch vụ giáo dục, chẳng hạn giáo dục đặc biệt hoặc chương trình cho học sinh năng khiếu.</p>
      <p><b>Chuẩn hóa</b> là cho một <b>mẫu chuẩn hóa</b> lớn, mang tính đại diện làm bài kiểm tra trong cùng điều kiện, để xác lập các <b>chuẩn</b> dùng so sánh với điểm số. Điểm được đặt sao cho rơi theo một <b>đường cong chuẩn</b> với trung bình ${I.mean} và độ lệch chuẩn ${I.sd}:</p>
      ${tbl(['within', 'scores', "tỉ lệ người"], M.BANDS.map(b => [`${b.k} SD`, `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`, `${b.pct}%`]))}
      <p>Như vậy khoảng ${((100 - M.BANDS[1].pct) / 2).toFixed(1)}% có điểm trên ${I.mean + 2 * I.sd} và cũng bấy nhiêu có điểm dưới ${I.mean - 2 * I.sd}. <b>Khuyết tật trí tuệ</b> được chẩn đoán từ điểm khoảng ${I.mean - 2 * I.sd} trở xuống cùng với khó khăn trong việc thích nghi với các yêu cầu của cuộc sống hằng ngày; năng khiếu thường được xác định gần mức ${I.mean + 2 * I.sd}.</p>
      <p><b>Hiệu ứng Flynn</b>: hiệu suất thô trung bình trên các bài kiểm tra trí thông minh tăng lên suốt thế kỷ 1900, khoảng ${M.FLYNN} điểm mỗi thập kỷ ở nhiều quốc gia, nên các bài kiểm tra phải được chuẩn hóa lại. Sự tăng này gắn với những thay đổi của xã hội như địa vị kinh tế – xã hội cao hơn, chăm sóc sức khỏe tốt hơn và dinh dưỡng tốt hơn. <b>Bài kiểm tra thành tích</b> đo những gì bạn đã học (một kỳ thi AP); <b>bài kiểm tra năng khiếu</b> (aptitude) dự đoán khả năng học của bạn (SAT được xây dựng như vậy).</p>`,
    cam: { target: [ST.normal - 1.6, 3.0, 0], az: -4, el: 6, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Điểm số trên đường cong chuẩn",
  },
  {
    kicker: '2.8', title: "Độ tin cậy, độ giá trị và tính công bằng", sub: "điều làm nên một bài kiểm tra tốt; mối đe dọa định kiến; tư duy",
    body: `
      <p class="lede">Một bài kiểm tra hữu ích phải vừa <b>đáng tin cậy</b> (nhất quán) vừa <b>giá trị</b> (đo đúng điều nó nói là đo).</p>
      <ul>
        <li><b>Độ tin cậy</b>: mức độ một bài kiểm tra cho kết quả nhất quán. Được kiểm tra bằng <b>kiểm tra lặp lại</b> (cùng một bài ở hai lần), <b>chia đôi</b> (điểm hai nửa phù hợp nhau) hoặc các dạng đề thay thế.</li>
        <li><b>Độ giá trị</b>: mức độ một bài kiểm tra đo hoặc dự đoán đúng điều nó cần đo hoặc dự đoán. <b>Giá trị nội dung</b>: nó lấy mẫu hành vi cần quan tâm (một bài thi lái xe thực sự kiểm tra việc lái xe). <b>Giá trị dự đoán</b>: nó dự đoán được hành vi mà nó nhằm dự đoán (điểm năng khiếu và điểm số sau này). <b>Giá trị cấu trúc</b>: nó đo đúng đặc điểm lý thuyết (trí thông minh, lo âu) mà nó nói là đo.</li>
      </ul>
      <p>Trong hình, tâm bia là giá trị thật. Các mũi tên tụm lại ở đó: đáng tin cậy và có giá trị. Tụm lại lệch sang một bên: đáng tin cậy nhưng không có giá trị (một chiếc cân luôn hiện nặng hơn năm pound). Tản mác: không đạt cả hai. <b>Một bài kiểm tra có thể đáng tin cậy mà không có giá trị, nhưng không thể có giá trị nếu không đáng tin cậy.</b></p>
      <p><b>Công bằng và thiên lệch.</b> Một bài kiểm tra bị thiên lệch nếu nó dự đoán kém chính xác hơn cho nhóm này so với nhóm khác; những câu hỏi phụ thuộc vào trải nghiệm của một nền văn hóa có thể khiến nó thiên lệch về văn hóa. Vào đầu những năm 1900, các bài kiểm tra trí thông minh bị lạm dụng ở Hoa Kỳ để hỗ trợ phong trào ưu sinh, kể cả việc hạn chế nhập cư và triệt sản cưỡng bức. Điểm số cũng từng được dùng để hạn chế cơ hội tiếp cận việc làm, cấp bậc quân đội và trường học.</p>
      <ul>
        <li><b>Mối đe dọa định kiến</b> (stereotype threat): nỗi lo tự ứng nghiệm rằng mình sẽ bị đánh giá theo một định kiến tiêu cực, có thể làm giảm thành tích (Steele và Aronson, 1995). <b>Hiệu ứng nâng đỡ định kiến</b> (stereotype lift) là sự thúc đẩy mà một số người nhận được từ định kiến tích cực về nhóm của mình. Người ra đề hướng tới các bài kiểm tra nhạy cảm về văn hóa – xã hội để giảm cả hai.</li>
        <li><b>Tư duy</b> (mindset, Carol Dweck): <b>tư duy phát triển</b> (growth mindset), niềm tin rằng năng lực có thể được phát triển bằng nỗ lực, gắn với sự kiên trì vượt khó; <b>tư duy cố định</b> coi năng lực là không thể thay đổi.</li>
      </ul>
      <p>Di truyền và môi trường đều quan trọng: các cặp sinh đôi cùng trứng, kể cả được nuôi riêng, có điểm số giống nhau hơn cặp sinh đôi khác trứng, và môi trường giàu kích thích hay thiếu thốn nâng lên hoặc hạ thấp điểm số. Điểm số khác nhau trong cùng một nhóm nhiều hơn so với giữa các nhóm, và nghèo đói, phân biệt đối xử cùng nền giáo dục không bình đẳng có thể làm giảm điểm số của cá nhân và của cả nhóm. Sự khác biệt giữa các nhóm không chứng tỏ rằng chúng do di truyền.</p>`,
    cam: { target: [ST.target, 2.4, 0], az: -4, el: 6, dist: 46 }, lit: 'darts', look: {}, scene: 'target',
    fig: "Đáng tin cậy, có giá trị, hoặc không cái nào",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const storeFacts = () => [["mỗi vòng", `${M.STORE.n} stimuli`], ['attended', `${M.STORE_ATT}`], ['encoded', `${M.STORE_LTM}`], ['', "hình minh họa, không phải dữ liệu"]];
const flip = s => M.flipsLanded(M.U(s, 'coins'));
export const PLATES = {
  sensory: { text: "Trí nhớ cảm giác: một bản ghi lớn, ngắn ngủi của mọi thứ giác quan tiếp nhận. Điều không được chú ý sẽ mất đi.", facts: () => [["hình ảnh (thị giác)", M.SENSE.iconic], ["âm thanh (thính giác)", `${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} giây`]] },
  stm: { text: "Trí nhớ ngắn hạn: vài mục bạn đang nhận biết. Nhắc lại giữ chúng lại; không có nó chúng phai đi.", facts: () => [['capacity', `${M.MILLER.span} ± ${M.MILLER.pm} mục`], ["khi không nhắc lại", `dưới khoảng ${M.STM_S} giây`]] },
  ltm: { text: "Trí nhớ dài hạn: kho lưu trữ bền vững, có dung lượng về cơ bản không giới hạn.", facts: () => [['in', 'encoding'], ['out', "truy xuất, trở lại trí nhớ ngắn hạn"]] },
  flow: { text: "Các quá trình giữa các kho: chú ý (cảm giác sang ngắn hạn), mã hóa (ngắn hạn sang dài hạn) và truy xuất (quay trở lại).", facts: () => [['model', "Atkinson và Shiffrin, 1968"]] },
  items: { text: "Các kích thích đang đến: kích thích xám không bao giờ được chú ý và phai đi khỏi trí nhớ cảm giác; kích thích đỏ được chú ý, và một số được mã hóa.", facts: storeFacts },
  ground: { text: "Nền: phông mà từ đó hình nổi lên. Trong các hình đảo nghĩa, hình và nền có thể đổi chỗ.", facts: () => [['principle', "hình và nền"]] },
  discs: { text: "Vẫn là những đĩa ấy suốt từ đầu đến cuối. Chỉ khoảng cách, màu sắc hay cách sắp xếp của chúng thay đổi, và tâm trí gom nhóm chúng lại theo cách mới.", facts: s => { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return [['now', g.name], ['', g.text]]; } },
  players: { text: "Đội áo trắng. Người xem được dặn đếm số lần họ chuyền bóng.", facts: () => [['task', "đếm số lần chuyền"]] },
  others: { text: "Đội áo đen, chuyền quả bóng riêng của họ. Bỏ qua họ cũng cần sự chú ý.", facts: () => [['task', "bỏ qua họ"]] },
  ball: { text: "Quả bóng, được sự chú ý đi theo từ cầu thủ này sang cầu thủ khác.", facts: s => [["số lần chuyền đến giờ", `${M.passCount(M.U(s, 'attend'))} of ${M.PASSES}`]] },
  spot: { text: "Chú ý chọn lọc: tập trung vào một phần nhỏ của những gì giác quan tiếp nhận.", facts: () => [["bên trong nó", "các lần chuyền"], ["bên ngoài nó", "gần như mọi thứ còn lại"]] },
  gorilla: { text: "Một người mặc bộ đồ khỉ đột đi xuyên qua, dừng lại và đấm ngực, ngay trước mắt mọi người. Khoảng một nửa số người xem trong nghiên cứu của Simons và Chabris (1999) không hề thấy: mù do không chú ý.", facts: () => [['study', "Simons và Chabris, 1999"], ["bỏ sót", "khoảng một nửa"]] },
  eyes: { text: "Hai mắt cách nhau vài xentimét, mỗi mắt có một góc nhìn hơi khác: nguồn gốc của các dấu hiệu hai mắt.", facts: () => [['cues', "chênh lệch võng mạc, hội tụ"]] },
  object: { text: "Vật, di chuyển lại gần và ra xa.", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [['distance', `${d.toFixed(1)} units`], ['convergence', `${M.convergence(d).toFixed(0)}°`]]; } },
  sight: { text: "Các đường nhìn từ mỗi mắt. Vật càng gần thì hai mắt càng xoay vào trong (hội tụ) và hai hình càng khác nhau (chênh lệch võng mạc).", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [["góc giữa chúng", `${M.convergence(d).toFixed(0)}°`], ['range', `${M.convergence(M.DEPTH[1]).toFixed(0)}° khi xa đến ${M.convergence(M.DEPTH[0]).toFixed(0)}° khi gần`]]; } },
  picture: { text: "Một bức tranh phẳng vẫn cho thấy chiều sâu nhờ các dấu hiệu một mắt.", facts: () => [['shown', "phối cảnh tuyến tính, gradient kết cấu, kích thước tương đối"], ['also', "chồng lấp, độ rõ tương đối"]] },
  concept: { text: "Khái niệm ‘chim’: một nhóm tinh thần gồm những thứ giống nhau. Rìa của nó mờ, không sắc nét.", facts: () => [['typicality', "khoảng cách từ tâm (minh họa)"]] },
  proto: { text: "Nguyên mẫu: ví dụ tốt nhất của loại, dùng để so sánh các trường hợp mới.", facts: () => [['bird', 'robin'], ['researcher', "Eleanor Rosch"]] },
  members: { text: "Các thành viên của loại, từ điển hình (gần chim robin) đến không điển hình (gần rìa).", facts: () => [['typical', "chim sẻ, chim giẻ cùi xanh"], ['atypical', "chim cánh cụt, đà điểu"]] },
  probe: { text: "Một trường hợp mới được đánh giá theo mức giống nguyên mẫu: nhanh khi ở gần, chậm khi ở xa.", facts: s => { const p = M.PROBES[M.part(s, 'proto', 3).k]; return [['case', p.name], ['judged', `${p.yes ? "một loài chim, " : ''}${p.speed}`]]; } },
  grid: { text: "Không gian vấn đề: mọi chỗ mà đáp án có thể nằm.", facts: () => [['possibilities', `${M.SEARCH.n}`]] },
  lids: { text: "Mỗi nắp được nhấc lên là một khả năng đã được kiểm tra.", facts: s => { const p = M.part(s, 'search', 2); return [['strategy', p.k ? 'heuristic' : 'algorithm'], ['checks', `${M.searchOpen(p.k, p.u)}`]]; } },
  answer: { text: "Đáp án. Thuật toán chắc chắn tìm ra nó; quy tắc kinh nghiệm tìm ra nhanh ở đây vì nó nằm đúng chỗ kinh nghiệm bảo hãy tìm.", facts: () => [['algorithm', `${M.ALG_CHECKS} checks`], ['heuristic', `${M.HEU_CHECKS} checks`]] },
  hunch: { text: "Những chỗ có khả năng cao: quy tắc ngón tay cái của một quy tắc kinh nghiệm về nơi nên tìm trước.", facts: () => [["thử trước", `${M.SEARCH.likely.length} places`]] },
  coins: { text: "Các lần tung đồng xu công bằng: đỏ là ngửa, xanh lam là sấp. Một chuỗi ngửa không làm thay đổi gì ở lần tung tiếp theo.", facts: s => { const n = flip(s); return [['flipped', `${n} of ${M.FLIPS.length}`], ['run', n ? `${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : '–']]; } },
  chance: { text: "Xác suất ra ngửa ở lần tung tiếp theo: luôn là 50%. Tin rằng sấp ‘đến lượt’ sau một chuỗi ngửa là ngụy biện của người đánh bạc.", facts: () => [['heads', pc(M.P_HEADS)], ['tails', pc(1 - M.P_HEADS)], ["năm lần ngửa, trước khi tung", pc(M.RUN5, 1)]] },
  ltm2: { text: "Trí nhớ dài hạn, nơi trí nhớ làm việc lấy từ đó và bổ sung vào đó.", facts: () => [['link', "bộ đệm giai đoạn"]] },
  exec: { text: "Bộ điều hành trung tâm: điều hướng sự chú ý giữa các bộ phận khác và phối hợp chúng.", facts: s => [["đang chú ý vào", M.WM[M.part(s, 'wm', 2).k].name]] },
  loop: { text: "Vòng lặp âm vị: giữ từ và âm thanh bằng cách lặp lại chúng.", facts: () => [['example', "đọc lại một số điện thoại"]] },
  pad: { text: "Bảng phác thị giác không gian: giữ hình ảnh và bố cục của không gian.", facts: () => [['example', "hình dung đường về nhà"]] },
  buffer: { text: "Bộ đệm giai đoạn: gắn âm thanh, hình ảnh và ký ức dài hạn thành một giai đoạn thống nhất.", facts: () => [['added', "Baddeley, 2000"]] },
  letters: { text: "Mười hai chữ cái rời rạc: quá nhiều để giữ từng chữ một.", facts: () => [['letters', M.LETTERS]] },
  chunks: { text: "Khối: các chữ cái được tổ chức thành những đơn vị quen thuộc, mỗi khối được giữ như một mục.", facts: () => [['chunks', M.CHUNKS.join(', ')]] },
  span: { text: "Phạm vi của trí nhớ ngắn hạn: khoảng bảy mục, hơn kém hai.", facts: s => [["đang dùng", M.chunkW(M.U(s, 'chunk')) < 0.5 ? `cả ${M.MILLER.span}, và hơn` : `${M.CHUNKS.length} of ${M.MILLER.span}`]] },
  now: { text: "Nhớ lại ngay: hiệu ứng đầu và hiệu ứng gần nhất (dữ liệu giả định).", facts: () => [["từ đầu tiên", `${M.SERIAL.now[0]}%`], ['middle', `${Math.min(...M.SERIAL.now)}%`], ["từ cuối cùng", `${M.SERIAL.now.at(-1)}%`]] },
  late: { text: "Nhớ lại sau 30 giây đếm lùi: hiệu ứng gần nhất biến mất, hiệu ứng đầu vẫn còn (dữ liệu giả định).", facts: () => [["từ cuối cùng", `${M.SERIAL.late.at(-1)}%`]] },
  stmcurve: { text: "Khả năng nhớ vài chữ cái khi bị chặn nhắc lại: mất nhanh trong vài giây. Giá trị là minh họa; dạng đường cong là của Peterson và Peterson (1959).", facts: () => [["ngay lập tức", `${Math.round(M.recallAt(0))}%`], [`sau ${M.DECAY.max} s`, `${Math.round(M.recallAt(M.DECAY.max))}%`]] },
  delay: { text: "Khoảng trễ, dùng để đếm lùi từng ba nhằm không thể nhắc lại các chữ cái.", facts: s => { const t = M.decayT(M.U(s, 'decay')); return [['delay', `${t.toFixed(1)} s`], ['recalled', `${Math.round(M.recallAt(t))}%`]]; } },
  water: { text: "Dưới nước: một trong hai bối cảnh học.", facts: () => [['study', "Godden và Baddeley, 1975"]] },
  same: { text: "Kiểm tra ở cùng nơi đã học: nhớ lại được nhiều từ hơn (số liệu giả định).", facts: () => M.CTX.filter(c => c.learn === c.test).map(c => [`học và kiểm tra ${c.test === 'land' ? "trên cạn" : 'underwater'}`, `${c.words}`]) },
  diff: { text: "Kiểm tra ở nơi khác: nhớ lại được ít từ hơn (số liệu giả định).", facts: () => M.CTX.filter(c => c.learn !== c.test).map(c => [`học ${c.learn === 'land' ? "trên cạn" : 'underwater'}, kiểm tra ${c.test === 'land' ? "trên cạn" : 'underwater'}`, `${c.words}`]) },
  ebb: { text: "Mức tiết kiệm khi học lại của Ebbinghaus, sau mỗi khoảng thời gian: mất nhanh, rồi một cái đuôi dài, chậm.", facts: s => { const k = M.ebbShown(M.U(s, 'forget')); return k ? [['after', M.EBB_T[k - 1]], ['savings', `${M.EBB[k - 1][1]}%`]] : [['savings', "Ebbinghaus, 1885"]]; } },
  listA: { text: "Danh sách A, được học trước.", facts: () => [['words', `${M.LIST}`]] },
  listB: { text: "Danh sách B, được học sau.", facts: () => [['words', `${M.LIST}`]] },
  pull: { text: "Nhiễu: nhiễu xuôi khi cái học cũ làm rối cái mới, nhiễu ngược khi cái học mới làm rối cái cũ.", facts: s => { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return [['now', g.name], ['', g.text]]; } },
  cars: { text: "Đoạn phim: hai xe va chạm. Trong đó không có kính vỡ.", facts: () => [['‘smashed’', `khoảng ${M.SPEED.smashed} mph`], ['‘contacted’', `khoảng ${M.SPEED.contacted} mph`]] },
  glass: { text: "Một tuần sau các câu hỏi, tỉ lệ người nói đã thấy kính vỡ (Loftus và Palmer, 1974, thí nghiệm 2).", facts: () => G.map(g => [g.verb, `${g.yes} of ${g.n}`]) },
  tests: { text: "Bốn bài kiểm tra các năng lực khác nhau. Điểm của chúng tương quan với nhau: người cao ở bài này thường cao ở các bài khác.", facts: () => [['tests', M.ABIL.map(a => a.name).join(', ')]] },
  gpart: { text: "g, trí thông minh chung: năng lực chung mà Spearman tìm ra bằng phân tích nhân tố, nằm dưới mọi bài kiểm tra.", facts: () => [["do ai đề xuất", "Charles Spearman, 1904"], ['method', "phân tích nhân tố"]] },
  spart: { text: "s: phần mà mỗi bài kiểm tra đo ngoài g. Chiều cao là minh họa.", facts: () => M.ABIL.map(a => [a.name, `${a.s.toFixed(1)}`]) },
  curve: { text: "Đường cong chuẩn của điểm trí thông minh, theo thiết kế: trung bình 100, độ lệch chuẩn 15.", facts: () => [['mean', `${I.mean}`], ['SD', `${I.sd}`]] },
  band: { text: "Điểm số nằm trong khoảng một, hai và ba độ lệch chuẩn quanh trung bình.", facts: s => { const b = M.BANDS[M.part(s, 'normal', 3).k]; return [['band', `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`], ['share', `${b.pct}%`]]; } },
  targets: { text: "Ba bài kiểm tra nhắm vào cùng một giá trị thật, hồng tâm.", facts: () => M.TARGETS.map(t => [t.name, t.key === 'both' ? "tụ vào đích" : t.key === 'rel' ? "tụ lại, lệch đích" : 'scattered']) },
  darts: { text: "Mỗi phi tiêu là một lần đo. Gần nhau: đáng tin cậy. Tập trung ở hồng tâm: có giá trị.", facts: () => [["mỗi bài kiểm tra", `${M.DARTS}`]] },
};
