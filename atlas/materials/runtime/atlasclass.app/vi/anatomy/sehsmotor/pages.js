// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "Chương 13", title: "Học vận động", sub: "kĩ năng và năng lực",
    body: `
      <p class="lede">Học vận động là sự thay đổi tương đối lâu dài về khả năng thực hiện một kĩ năng nhờ luyện tập và kinh nghiệm. Nó bắt đầu từ việc phân biệt kĩ năng với những năng lực mà kĩ năng được xây dựng trên đó.</p>
      <ul>
        <li><b>Năng lực</b> là một đặc điểm di truyền, khá ổn định, làm nền tảng cho thành tích: phối hợp, thăng bằng, thời gian phản ứng, sức mạnh tức thời, độ dẻo, sự khéo léo của tay. Năng lực phần lớn đã cố định vào tuổi vị thành niên.</li>
        <li><b>Kĩ năng</b> là điều học được: một động tác thực hiện có mục tiêu, với hiệu quả cao nhất và tốn ít thời gian, năng lượng nhất. Thực hiện kĩ năng thành thạo thì nhất quán, trôi chảy, có kiểm soát và thích nghi được.</li>
      </ul>
      <p>Mỗi kĩ năng dựa vào nhiều năng lực. Trong hình, mỗi kĩ năng làm sáng các năng lực nó cần:</p>
      ${tbl(['skill', "những năng lực mà nó dựa vào"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>Hai người luyện tập như nhau có thể đạt các mức khác nhau, vì năng lực của họ khác nhau; và một người có năng lực cao vẫn phải học kĩ năng. Các chương trình phát hiện tài năng kiểm tra năng lực ở vận động viên trẻ để đoán môn nào phù hợp với họ.</p>
      <p>Kĩ năng có thể là <b>vận động</b> (chuyển động), <b>tri giác</b> (đọc diễn biến), <b>nhận thức</b> (quyết định chiến thuật), hoặc, thường gặp nhất trong thể thao, <b>tri giác–vận động</b>: cả ba cùng lúc.</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "Năng lực là nền tảng của kĩ năng",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Phân loại kĩ năng", sub: "bốn thang liên tục",
    body: `
      <p class="lede">Kĩ năng được phân loại trên các thang liên tục, tức những đường giữa hai cực, thay vì trong các ô, vì phần lớn kĩ năng nằm ở đâu đó giữa hai cực. Vị trí của một kĩ năng cho huấn luyện viên biết cách dạy nó.</p>
      ${tbl(['continuum', "từ … đến", "nó đo cái gì"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>Mở–đóng</b>: kĩ năng mở thực hiện trong môi trường thay đổi và phải thích nghi (một đường chuyền trong trận); kĩ năng đóng thực hiện trong môi trường ổn định, lần nào cũng như nhau (một quả ném phạt).</li>
        <li><b>Rời rạc–chuỗi–liên tục</b>: kĩ năng rời rạc có điểm đầu và điểm cuối rõ ràng (một cú sút); kĩ năng chuỗi là một chuỗi các kĩ năng rời rạc (nhảy ba bước, một bài thể dục dụng cụ); kĩ năng liên tục không có điểm đầu hay điểm cuối rõ ràng (chạy, bơi).</li>
        <li><b>Thô–tinh</b>: các nhóm cơ lớn (chạy nước rút) hoặc các động tác nhỏ, chính xác (ném phi tiêu).</li>
        <li><b>Theo nhịp bên ngoài–tự định nhịp</b>: môi trường quyết định thời điểm (đỡ một cú giao bóng) hoặc người thực hiện quyết định (giao bóng).</li>
      </ul>
      <p>Hình lần lượt đặt sáu kĩ năng lên cả bốn thang liên tục. Kĩ năng mở, theo nhịp bên ngoài phù hợp với luyện tập đa dạng và bài tập ra quyết định; kĩ năng đóng, tự định nhịp phù hợp với việc lặp lại một kĩ thuật cố định.</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "Các kĩ năng trên bốn thang liên tục",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Mô hình xử lí thông tin", sub: "đầu vào, quyết định, đầu ra, phản hồi",
    body: `
      <p class="lede">Các mô hình xử lí thông tin coi người thực hiện như một chiếc máy tính: thông tin đi vào, được xử lí, và một động tác đi ra. Mô hình giải thích vì sao ra quyết định cần thời gian và lỗi phát sinh thế nào.</p>
      ${tbl(['stage', "điều gì xảy ra"], M.IPM.map(x => [x.name, x.is]))}
      <p><b>Màn hiển thị</b> là mọi thứ mà người thực hiện có thể cảm nhận. <b>Tri giác</b> gồm ba bước: phát hiện, so sánh với kinh nghiệm cũ trong bộ nhớ, và nhận ra (DCR). <b>Chú ý chọn lọc</b> lọc bỏ những gì không liên quan để dung lượng hạn chế của bộ nhớ ngắn hạn không bị quá tải.</p>
      <p>Trong <b>ra quyết định</b>, người thực hiện chọn một phản ứng và truy xuất <b>chương trình vận động</b> của nó, một tập hướng dẫn vận động đã lưu, từ bộ nhớ dài hạn. <b>Đầu ra</b> gửi chương trình đến các cơ. Sau đó <b>phản hồi</b> trả về thông tin về động tác, được dùng để sửa cho lần thử sau.</p>
      <p>Mô hình là một sự đơn giản hóa: nó coi xử lí là một chuỗi các giai đoạn riêng rẽ, trong khi những người thực hiện giỏi dự đoán trước, chồng các giai đoạn lên nhau và đưa ra một số quyết định trước khi kích thích xuất hiện.</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "Xử lí thông tin",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Thời gian phản ứng và định luật Hick", sub: "thời gian phản ứng đơn giản và thời gian phản ứng lựa chọn",
    body: `
      <p class="lede">Thời gian phản ứng là khoảng thời gian từ lúc kích thích bắt đầu đến lúc bắt đầu phản ứng. Đó là giai đoạn ra quyết định được làm cho đo được.</p>
      <ul>
        <li><b>Thời gian phản ứng đơn giản</b>: một kích thích, một phản ứng (vận động viên chạy nước rút và tiếng súng lệnh).</li>
        <li><b>Thời gian phản ứng lựa chọn</b>: nhiều kích thích có thể xảy ra, mỗi kích thích có một phản ứng riêng (thủ môn đối mặt quả phạt đền).</li>
        <li><b>Thời gian đáp ứng</b> = thời gian phản ứng + thời gian vận động. Với thời gian phản ứng ${f(M.rt(1), 2)} s và thời gian vận động ${M.MOVE} s, thời gian đáp ứng là ${f(M.rt(1) + M.MOVE, 2)} s.</li>
      </ul>
      <p><b>Định luật Hick</b>: thời gian phản ứng lựa chọn tăng theo logarit của số lựa chọn <i>N</i>, vì mỗi lần tăng gấp đôi thêm một "bit" thông tin cần xử lí:</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(["số lựa chọn N", "log₂N (bit)", "thời gian phản ứng (s)"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p>Vẽ theo <i>N</i> thì đường cong dẹt dần; vẽ theo log₂<i>N</i> thì là một đường thẳng. Một cầu thủ có nhiều phương án che giấu phương án nào sắp đến, nên phản ứng của đối thủ chậm hơn. Một bài kiểm tra đơn giản ngoài thực địa là <b>thả thước</b>: một chiếc thước rơi ${f(100 * M.RULER.d)} cm trước khi bị bắt được đã mất √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s.</p>
      <p>Một kích thích thứ hai đến rất sớm sau kích thích đầu (một cú đổi hướng, một động tác giả) chỉ được xử lí khi kích thích đầu đã xong: đó là <b>giai đoạn trơ tâm lí</b>, cơ sở của một động tác giả thành công.</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "Định luật Hick",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Bộ nhớ", sub: "bộ nhớ giác quan, bộ nhớ ngắn hạn và bộ nhớ dài hạn",
    body: `
      <p class="lede">Bộ nhớ là nơi màn hiển thị được diễn giải và nơi các chương trình vận động được lưu giữ. Mô hình đa kho chia nó thành ba kho, nối với nhau bằng chú ý và diễn tập.</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li><b>Kho giác quan</b> giữ trong chốc lát mọi thứ mà các giác quan thu nhận; phần lớn mờ đi gần như ngay lập tức.</li>
        <li><b>Chú ý chọn lọc</b> chuyển một vài mục liên quan sang <b>bộ nhớ ngắn hạn</b>, "bộ nhớ làm việc" nơi các quyết định được đưa ra. Nó giữ khoảng ${M.STM_ITEMS} ± 2 mục trong khoảng 20–30 giây; <b>gom nhóm</b> (gộp vài mục thành một, như một đường bóng chiến thuật) mở rộng dung lượng đó.</li>
        <li><b>Diễn tập</b> (luyện tập) chuyển thông tin vào <b>bộ nhớ dài hạn</b>, nơi lưu các chương trình vận động đã học và kinh nghiệm trước đó. Những kĩ năng đã học tốt khó quên: bạn vẫn đi xe đạp được sau nhiều năm.</li>
      </ul>
      <p>Trong hình, phần lớn các mục mờ đi trong kho giác quan; một vài mục qua được bộ lọc chú ý, một số được diễn tập rồi mất, và một vài mục đến được bộ nhớ dài hạn, từ đó chúng được truy xuất (màu xanh) khi cần. Huấn luyện viên giúp việc lưu trữ bằng cách giữ hướng dẫn ngắn, nối kĩ năng mới với kĩ năng đã biết, làm cho việc luyện tập có ý nghĩa và khen thưởng thành công.</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "Ba kho trí nhớ",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Các giai đoạn học tập", sub: "nhận thức, liên kết, tự động",
    body: `
      <p class="lede">Fitts và Posner mô tả ba giai đoạn mà người học đi qua. Chúng là các pha trên một thang liên tục, không phải các bước có ranh giới rõ ràng.</p>
      ${tbl(['stage', "trông như thế nào"], M.STAGES.map(x => [x.name, x.is]))}
      <p>Hình theo dõi một người chơi phi tiêu giả định: khi luyện tập tiếp tục, độ phân tán của các mũi phi tiêu của cô thu hẹp (minh họa ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')}) và thành tích của cô tăng theo một đường cong học tập dốc lúc đầu rồi chững lại.</p>
      <ul>
        <li><b>Nhận thức</b>: người học đang cố hiểu nhiệm vụ. Huấn luyện viên dùng làm mẫu, hướng dẫn đơn giản và nhiều phản hồi ngoại tại tích cực.</li>
        <li><b>Liên kết</b>: chương trình vận động đang hình thành. Người học luyện tập, bắt đầu cảm nhận lỗi (phản hồi nội tại) và sửa chúng. Nhiều người không bao giờ rời giai đoạn này.</li>
        <li><b>Tự động</b>: kĩ năng đã tự động. Sự chú ý được giải phóng để dành cho chiến thuật và môi trường; thành tích giữ vững dưới áp lực. Phản hồi trở thành hiểu biết về thực hiện, những chi tiết nhỏ.</li>
      </ul>
      <p>Một người thực hiện ở giai đoạn tự động mà đổi kĩ thuật có thể tụt về giai đoạn trước trong khi mẫu vận động mới được học.</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "Các giai đoạn học tập",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Các kiểu luyện tập", sub: "tập trung và phân tán, cố định và đa dạng, toàn thể và bộ phận",
    body: `
      <p class="lede">Cách tổ chức luyện tập làm thay đổi mức độ học được kĩ năng. Loại phù hợp phụ thuộc vào kĩ năng, người học và giai đoạn học.</p>
      ${tbl(['practice', "nó là gì", "tốt nhất cho"], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>Hình bày ba kế hoạch cho một buổi tập. Tập trung: ${M.MASSED.work} phút liên tục. Phân tán: ${M.DIST.blocks} đợt, mỗi đợt ${M.DIST.work} phút với ${M.DIST.rest} phút nghỉ (tỉ lệ làm:nghỉ ${f(M.WORK_REST)}:1), cũng ${M.DIST.blocks * M.DIST.work} phút luyện tập nhưng trải ra trong ${M.total(M.DIST)} phút. Những quãng nghỉ cho phép hồi phục và diễn tập trong đầu, và mệt mỏi thấp hơn, nên luyện tập phân tán thường phù hợp với người mới và các kĩ năng gây mệt.</p>
      <p><b>Toàn thể–bộ phận–toàn thể</b>: người học thử cả kĩ năng, luyện riêng phần yếu (ở đây là động tác tung bóng của cú giao bóng tennis), rồi ghép lại vào tổng thể. Luyện tập <b>bộ phận tiến dần</b> (xâu chuỗi) thêm từng phần một.</p>
      <p><b>Luyện tập đa dạng</b> xây dựng <b>lược đồ</b>: các quy tắc chung cho phép người thực hiện điều chỉnh một động tác theo tình huống mới, thiết yếu với các kĩ năng mở. Luyện tập tinh thần (hình dung) bổ sung cho luyện tập thể chất, đặc biệt với người có kinh nghiệm.</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "Ba kế hoạch luyện tập",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Lần chuyển", sub: "việc học một kĩ năng ảnh hưởng đến kĩ năng khác như thế nào",
    body: `
      <p class="lede">Chuyển giao là ảnh hưởng của việc học hoặc thực hiện một kĩ năng lên kĩ năng khác. Huấn luyện viên dùng nó để đẩy nhanh việc học và tránh những thói quen cản trở.</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>Các đường cong minh họa cho thấy việc học một kĩ năng mới B: với chuyển giao dương, người học bắt đầu cao hơn và tiến bộ nhanh hơn; với chuyển giao âm, thói quen cũ lúc đầu kéo thành tích xuống, dù được khắc phục nhờ luyện tập.</p>
      <p>Các loại khác:</p>
      <ul>
        <li><b>Hai bên</b>: từ chi này sang chi kia (học rê bóng bằng tay yếu nhanh hơn sau khi đã học bằng tay khỏe).</li>
        <li><b>Thuận</b> (kĩ năng học trước ảnh hưởng kĩ năng học sau) và <b>ngược</b> (kĩ năng mới ảnh hưởng kĩ năng đã học trước).</li>
        <li><b>Từ giai đoạn này sang giai đoạn khác</b>: từ bài tập luyện đến trận đấu đầy đủ; bài tập nên giống trận đấu càng nhiều càng tốt.</li>
      </ul>
      <p>Chuyển giao dương dễ xảy ra nhất khi các kĩ năng có chung yếu tố (động tác, tín hiệu và quyết định tương tự) và khi huấn luyện viên chỉ ra điểm giống nhau. Chuyển giao âm dễ xảy ra nhất khi kích thích giống nhau nhưng phản ứng lại khác.</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "Chuyển giao sang một kĩ năng mới",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Phản hồi", sub: "nội tại và ngoại tại; hiểu biết về kết quả và về thực hiện",
    body: `
      <p class="lede">Phản hồi là thông tin về một động tác mà người thực hiện dùng để thay đổi động tác kế tiếp. Chính nó biến luyện tập thành học tập.</p>
      ${tbl(['type', "nó là gì"], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>Trong hình, một người chơi golf putt từ ${M.PUTT.dist} m và quả bóng dừng ngắn ${f(100 * M.PUTT.short)} cm. "Ngắn ${f(100 * M.PUTT.short)} cm" là <b>hiểu biết về kết quả</b> (KR): nó cho biết điều gì đã xảy ra nhưng không cho biết vì sao. "Mặt gậy mở ${M.PUTT.face}° lúc chạm bóng" là <b>hiểu biết về thực hiện</b> (KP): nó cho biết cần thay đổi gì trong động tác.</p>
      <ul>
        <li>Người mới (giai đoạn nhận thức) cần phản hồi đơn giản, tích cực, ngoại tại và KR; quá nhiều thông tin cùng lúc làm họ quá tải.</li>
        <li>Người giỏi dùng phản hồi nội tại (cảm giác vận động: họ <i>cảm thấy</i> lỗi) và KP chi tiết, thường từ video.</li>
        <li>Phản hồi sau mỗi lần thử có thể tạo ra sự phụ thuộc; giảm dần phản hồi (phản hồi mờ dần) giúp người học dựa vào các giác quan của chính mình.</li>
      </ul>
      <p>Phản hồi tốt thì chính xác, cụ thể, được đưa ra ngay sau động tác và giới hạn ở một hoặc hai điểm.</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "Phản hồi về một cú đánh nhẹ",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Đường cong học tập", sub: "các hình dạng của sự tiến bộ, và các giai đoạn đình trệ",
    body: `
      <p class="lede">Đường cong học tập vẽ thành tích theo luyện tập. Hình dạng của nó cho biết điều gì đó về kĩ năng, người học và cách luyện tập.</p>
      ${tbl(['curve', "cho thấy gì"], M.CURVES.map(c => [c.name, c.is]))}
      <p>Hình lần lượt làm sáng từng dạng (minh họa). Đường cong của người học thật thì gồ ghề; những đường này đã được làm trơn.</p>
      <p><b>Giai đoạn bình nguyên</b> là khoảng thời gian không tiến bộ. Nguyên nhân gồm mệt mỏi, chán, thiếu động lực, chạm tới giới hạn của một năng lực, huấn luyện kém, hoặc một thay đổi kĩ thuật đang được củng cố. Huấn luyện viên phá vỡ bình nguyên bằng cách đa dạng hóa luyện tập, đặt mục tiêu mới, cho nghỉ ngơi và đưa ra phản hồi mới.</p>
      <p>Thành tích không giống với việc học. Một đường cong cho thấy thành tích trong ngày, có thể giảm vì mệt hoặc lo lắng dù việc học vẫn tiếp diễn; việc học được đánh giá bằng <b>sự lưu giữ</b> (sau một thời gian nghỉ) và <b>chuyển giao</b> sang tình huống mới.</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "Đường cong học tập",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Chú ý chọn lọc", sub: "lọc những gì được hiển thị",
    body: `
      <p class="lede">Màn hiển thị chứa nhiều hơn rất nhiều so với những gì người thực hiện xử lí được. Chú ý chọn lọc chọn ra các tín hiệu liên quan và bỏ qua phần còn lại, để dung lượng hạn chế của bộ nhớ ngắn hạn được dùng cho điều quan trọng.</p>
      <p>Trong hình, một vận động viên tennis đỡ giao bóng cho qua ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')} (màu đỏ) và lọc bỏ ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}.</p>
      <ul>
        <li>Chú ý chọn lọc tốt làm thời gian phản ứng nhanh hơn, vì ít kích thích hơn tranh nhau để được xử lí, và giảm khả năng bị mất tập trung.</li>
        <li>Người giỏi biết <i>tín hiệu nào</i> dự báo điều sắp xảy ra (cú tung bóng của người giao, hông của người đá phạt đền), nên họ chú ý đến ít tín hiệu hơn, sớm hơn và có thể đoán trước.</li>
        <li>Chú ý được cải thiện nhờ luyện tập, nhờ làm cho tín hiệu nổi bật (quả bóng sáng màu), nhờ huấn luyện viên gọi tên các tín hiệu cần quan sát, và nhờ giữ ở mức kích thích phù hợp: quá cao thì chú ý thu hẹp đến mức bỏ lỡ các tín hiệu liên quan.</li>
      </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "Chú ý chọn lọc",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Các kiểu chú ý: Nideffer", sub: "rộng hoặc hẹp, hướng nội hoặc hướng ngoại",
    body: `
      <p class="lede">Nideffer mô tả chú ý theo hai chiều: <b>độ rộng</b> (rộng, tiếp nhận nhiều tín hiệu; hẹp, một hai tín hiệu) và <b>hướng</b> (bên ngoài, vào môi trường; bên trong, vào suy nghĩ và cảm xúc của chính mình). Kết hợp lại cho bốn kiểu.</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>Không có kiểu nào là tốt nhất: người thực hiện phải <b>chuyển đổi</b> giữa chúng theo đòi hỏi của tình huống. Một người chơi golf dùng kiểu rộng bên ngoài để đọc gió và mặt cỏ green, rộng bên trong để lập kế hoạch cú đánh, hẹp bên trong để diễn tập và ổn định, và hẹp bên ngoài để đánh bóng. Đèn rọi trong hình di chuyển quanh bốn kiểu theo một chuỗi như vậy.</p>
      <p>Lỗi đến từ việc ở sai kiểu hoặc bị kẹt ở một kiểu. Khi kích thích cao, chú ý có xu hướng thu hẹp và hướng vào trong, nên một cầu thủ chịu áp lực có thể bỏ lỡ đồng đội đang trống. Huấn luyện gồm các bài tập chuyển đổi chú ý, các thói quen gợi từng kiểu, và các kĩ năng thư giãn và hình dung của chương tâm lí học.</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "Các kiểu chú ý của Nideffer",
  },
];

const store = x => ({ text: `${x.name}: chứa ${x.holds}; kéo dài ${x.lasts}.`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "Năng lực: các đặc điểm di truyền, ổn định mà kĩ năng được xây dựng trên đó.", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}: một kĩ năng học được.`, facts: () => [["dựa vào", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "Bốn thang liên tục: môi trường, tính liên tục, cơ, nhịp độ.", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "Vị trí của kĩ năng trên mỗi thang liên tục.", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "Bộ nhớ: bộ nhớ dài hạn được tra cứu trong quá trình tri giác và ra quyết định.", facts: () => [['holds', "các chương trình vận động, kinh nghiệm trước đây"]] },
  flow: { text: "Thông tin di chuyển qua các giai đoạn.", facts: () => [['order', "đầu vào → tri giác → quyết định → đầu ra → phản hồi"]] },
  lamps: { text: "Một bài kiểm tra phản ứng lựa chọn: một trong N đèn bật sáng.", facts: s => [["số lựa chọn hiện tại", hickN(s)]] },
  hick: { text: "Định luật Hick: RT = a + b log₂N.", facts: s => [['N', hickN(s)], ["thời gian phản ứng", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "Thời gian phản ứng theo số bit thông tin: một đường thẳng.", facts: () => [['slope', `${M.HICK.b} s mỗi bit`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "Chú ý chọn lọc: một bộ lọc giữa kho giác quan và bộ nhớ ngắn hạn.", facts: () => [['passes', "một vài mục có liên quan"]] },
  rehearsal: { text: "Diễn tập (luyện tập) lưu thông tin vào bộ nhớ dài hạn; truy xuất đưa nó trở lại.", facts: () => [["được hỗ trợ bởi", "sự lặp lại, ý nghĩa, việc gộp nhóm"]] },
  dartboard: { text: "Bảng phi tiêu.", facts: () => [["số phi tiêu được hiển thị", M.DARTS]] },
  darts: { text: "Mười hai mũi phi tiêu gần nhất: độ phân tán của chúng thu hẹp theo luyện tập (minh họa).", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "Đường cong học tập, với ba giai đoạn được tô bóng.", facts: s => [['sessions', f(sessions(s))], ['performance', `${f(100 * M.perfAt(sessions(s)))}% mức tối đa`]] },
  massed: { text: "Tập dồn: không nghỉ.", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "Luyện tập phân tán: công việc được ngắt bằng nghỉ ngơi.", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} phút, nghỉ ${M.DIST.rest} phút`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "Toàn thể–bộ phận–toàn thể: phần yếu được luyện riêng, rồi ghép trở lại.", facts: () => [['example', "cú tung bóng của một lần giao bóng tennis"]] },
  now: { text: "Thời gian trong buổi tập.", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `Chuyển giao ${t.name}: ${t.is}.`, facts: () => [["hiệu quả lúc bắt đầu", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "Mặt cỏ quanh lỗ golf.", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "Gậy putt: góc mặt gậy lúc chạm bóng quyết định đường bóng.", facts: () => [['face', `mở ${M.PUTT.face}°`]] },
  golfball: { text: "Quả bóng dừng lại ngắn hơn.", facts: () => [["hụt mất", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "Thông tin về kết quả: đầu ra.", facts: () => [['here', `ngắn ${f(100 * M.PUTT.short)} cm`]] },
  kp: { text: "Hiểu biết về thực hiện: động tác gây ra kết quả đó.", facts: () => [['here', `mặt gậy mở ${M.PUTT.face}°`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `Đường cong học tập ${c.name}: ${c.is}.`, facts: () => [["đến giữa buổi tập", `${f(100 * c.fn(0.5))}% mức cuối cùng`]] }])),
  learner: { text: "Một người học đang di chuyển dọc theo đường cong.", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "Chú ý chọn lọc: các tín hiệu liên quan đi qua, phần còn lại bị lọc bỏ.", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "Màn hiển thị: mọi tín hiệu mà người nhận có thể nhận thấy.", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "Tiêu điểm chú ý, chuyển giữa các kiểu.", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
