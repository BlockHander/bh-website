// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s</span>` : `${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Bảo vệ không gian", sub: "rủi ro, biện pháp kiểm soát và an ninh vật lí",
    body: `
      <p class="lede">Kẻ tấn công với tới được một thiết bị có thể vượt qua nhiều biện pháp kiểm soát kỹ thuật đang bảo vệ nó. Bảo vệ không gian vật lí là lớp phòng thủ đầu tiên.</p>
      <p>Hình là một văn phòng (giả định). Một nhân viên quẹt thẻ qua cửa từ sảnh; kẻ tấn công bước vào ngay sau trước khi cửa đóng. Không ai canh hành lang, và cửa phòng máy chủ không có khóa. Trong ${M.ADV[M.ADV.length - 2][0]} giây, kẻ tấn công đã đứng bên các máy chủ, mà không đoán mật khẩu hay vượt tường lửa.</p>
      <p>Để thấy các điểm yếu của một không gian, hãy nghĩ như kẻ tấn công: ở đây có gì giá trị, ai muốn nó, và điểm yếu nào cho phép họ với tới nó?</p>
      <p>Chương này là Đơn vị 2 của AP An ninh mạng, Bảo vệ không gian. Trước hết nó nêu các ý tưởng mà cả môn học dùng (2.1): ai tấn công và tấn công thế nào, cách đánh giá và quản lý rủi ro, và cách chọn biện pháp kiểm soát an ninh. Rồi áp dụng chúng vào một tòa nhà: các cuộc tấn công và lỗ hổng vật lí (2.2), bảo vệ một không gian (2.3) và phát hiện xâm phạm vật lí (2.4). Kỳ thi tính trọng số theo kĩ năng chứ không theo đơn vị: phân tích rủi ro, giảm thiểu rủi ro và phát hiện tấn công mỗi phần chiếm 25–40% phần trắc nghiệm.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "Vào văn phòng bằng cách bám đuôi",
  },
  {
    kicker: '2.1', title: "Kỹ nghệ xã hội", sub: "áp lực, được tạo ra có chủ đích",
    body: `
      <p class="lede">Kẻ kỹ nghệ xã hội dùng các chiến thuật tâm lí để thao túng mục tiêu thực hiện hành động chúng muốn: tiết lộ mật khẩu, giữ cửa, cắm một ổ đĩa.</p>
      <p>Thông điệp trong hình (giả định) dùng bảy chiến thuật, sáng lên từng cái một:</p>
      <ul>
        <li><b>Dựng tình huống (pretexting)</b>: một lý do đáng tin để liên hệ với mục tiêu (chuyển hộp thư).</li>
        <li><b>Quyền uy (authority)</b>: mạo danh người có quyền lực với mục tiêu, hoặc chuyển lời chỉ thị của người đó (giám đốc thông tin).</li>
        <li><b>Đe dọa (intimidation)</b>: nêu hậu quả tiêu cực nếu yêu cầu không được đáp ứng (bị khóa và báo cáo).</li>
        <li><b>Đồng thuận (consensus)</b>: áp lực xã hội, khiến mục tiêu tin rằng mọi người khác đều đang làm.</li>
        <li><b>Khan hiếm (scarcity)</b>: cảm giác số lượng có hạn (chỉ còn 10 suất).</li>
        <li><b>Quen thuộc (familiarity)</b>: giả vờ là, hoặc quen biết, người thân cận với mục tiêu, để mượn lòng tin.</li>
        <li><b>Thúc ép (urgency)</b>: một thời hạn đòi hỏi hành động nhanh để tránh hậu quả tiêu cực (3 giờ chiều hôm nay).</li>
      </ul>
      <p>Các chiến thuật phối hợp với nhau. Thúc ép và đe dọa không để thời gian kiểm tra; quyền uy và quen thuộc khiến việc kiểm tra có vẻ bất lịch sự.</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "Bảy chiến thuật trong một thông điệp",
  },
  {
    kicker: '2.1', title: "Kẻ tấn công", sub: "ai tấn công, và vì sao",
    body: `
      <p class="lede">Biết ai có khả năng tấn công, và vì sao, cho bên phòng thủ biết chúng sẽ nhắm vào đâu và cố gắng đến mức nào.</p>
      <p><b>Script kiddie</b> là kẻ tấn công kĩ năng thấp dùng công cụ do người khác phát triển mà không hiểu chúng hoạt động thế nào. Chúng thường bị thúc đẩy bởi lòng tham hoặc mong muốn được công nhận.</p>
      <p><b>Hacktivist</b> bị thúc đẩy bởi mục đích xã hội, chính trị hoặc cá nhân. Chúng xâm phạm máy tính và mạng để ủng hộ mục đích hoặc ngăn một điều chúng cho là có hại, tin rằng mục tiêu của mình biện minh cho phương pháp phi pháp.</p>
      <p><b>Người trong cuộc (insider)</b> là mối đe dọa đặc biệt vì họ đã có thông tin đăng nhập hợp pháp và quyền truy cập hệ thống, dữ liệu: trong hình, người trong cuộc đứng bên trong bức tường. Họ có thể bị bên thứ ba độc hại tuyển mộ và có thể bị thúc đẩy bởi lòng tham hoặc sự trả thù.</p>
      <p><b>Khủng bố mạng (cyberterrorist)</b> bị thúc đẩy bởi chính trị hoặc niềm tin và tìm cách làm gián đoạn cả cộng đồng, khu vực hay quốc gia, chẳng hạn bằng cách tấn công lưới điện, nhà máy xử lý nước hoặc hạ tầng dân dụng khác. Chúng hành động độc lập hoặc vì chính phủ hay tổ chức tội phạm.</p>
      <p><b>Tổ chức tội phạm xuyên quốc gia</b> tìm lợi ích tài chính, chủ yếu bằng cách triển khai ransomware và đánh cắp tài sản trí tuệ (IP) của doanh nghiệp để bán trên thị trường bất hợp pháp.</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "Năm loại kẻ tấn công",
  },
  {
    kicker: '2.1', title: "Các giai đoạn của một cuộc tấn công", sub: "từ quan sát đến không để lại dấu vết",
    body: `
      <p class="lede">Tấn công mạng nhằm gây gián đoạn, làm hại, đánh cắp hoặc phá hủy thiết bị, mạng hay dữ liệu. Kẻ tấn công làm việc theo các giai đoạn, dù không phải cuộc tấn công nào cũng dùng đủ.</p>
      ${tbl(['phase', "kẻ tấn công làm gì"], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p>Trong <b>do thám</b> (reconnaissance), kẻ tấn công thu thập càng nhiều thông tin về mục tiêu càng tốt, thường là tình báo nguồn mở (OSINT): trang nhân sự, bài đăng mạng xã hội, tin tuyển dụng. Với <b>truy cập ban đầu</b>, chúng dựng một chỗ đứng trên một máy tính, thường qua kỹ nghệ xã hội hoặc thông tin đăng nhập bị xâm phạm hay yếu.</p>
      <p>Để giữ quyền truy cập đó mà không phải giành lại, chúng thiết lập <b>sự tồn tại lâu dài</b> (persistence), thường bằng mã độc như trojan truy cập từ xa (RAT) hoặc rootkit dùng giao thức chỉ huy và điều khiển (C2) để nhận lệnh và gửi kết quả về.</p>
      <p>Trong <b>di chuyển ngang</b>, chúng nâng đặc quyền bằng cách tới các máy tính và tài khoản có quyền cao hơn. Khi <b>thực hiện hành động</b>, chúng thu thập dữ liệu mục tiêu và đánh cắp nó ra ngoài, làm gián đoạn dịch vụ hoặc phá hủy dữ liệu. Cuối cùng, nhiều kẻ cố <b>né tránh phát hiện</b> bằng cách xóa hoặc sửa tệp nhật ký và xóa các tệp chúng đã cài.</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "Một cuộc tấn công, từng giai đoạn",
  },
  {
    kicker: '2.1', title: "Tài sản, mối đe dọa và lỗ hổng", sub: "điều tạo nên một rủi ro",
    body: `
      <p class="lede"><b>Rủi ro</b> xảy ra khi một mối đe dọa có thể khai thác một lỗ hổng để xâm phạm một tài sản.</p>
      <p>Một <b>tài sản</b> là bất cứ thứ gì có giá trị: ${M.ASSETS.slice(0, -1).join(', ')} và ${M.ASSETS[M.ASSETS.length - 1]}. Ở đây nó là một máy chủ chứa dữ liệu khách hàng.</p>
      <p>Một <b>mối đe dọa</b> là thứ có thể gây hại: một kẻ tấn công là con người, hoặc một thiên tai. Một <b>lỗ hổng</b> là điểm yếu hoặc sai sót có thể khiến một tài sản bị xâm phạm: ở đây là một cánh cửa không có khóa.</p>
      <p>Ở nửa đầu hình, cả ba xếp thẳng hàng: mối đe dọa bước qua cánh cửa không khóa và tới máy chủ. Ở nửa sau, một ổ khóa loại bỏ lỗ hổng, và cùng mối đe dọa đó dừng lại ở cửa. Tài sản vẫn giá trị như trước, và kẻ tấn công vẫn quyết tâm như trước, nhưng lối vào này đã đóng.</p>
      <p>Vì vậy đánh giá rủi ro bắt đầu bằng việc liệt kê các tài sản, các mối đe dọa với từng tài sản, và các lỗ hổng cụ thể mà một mối đe dọa có thể dùng để chống lại chúng.</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "Một mối đe dọa, một lỗ hổng, một tài sản",
  },
  {
    kicker: '2.1', title: "Khả năng xảy ra và mức nghiêm trọng", sub: "hai yếu tố của đánh giá rủi ro",
    body: `
      <p class="lede">Đánh giá rủi ro xét hai yếu tố: <b>khả năng xảy ra</b> của một cuộc tấn công vào một lỗ hổng cụ thể, và <b>mức nghiêm trọng</b> của thiệt hại dự kiến nếu nó xảy ra.</p>
      <p>Khả năng xảy ra phụ thuộc vào <b>giá trị của mục tiêu</b> (kẻ tấn công nhắm vào thứ chúng cho là có giá trị), <b>kĩ năng cần có</b> (các mã khai thác được ghi chép đầy đủ cần ít kĩ năng hơn, nên nhiều kẻ tấn công hơn thực hiện được) và <b>động cơ cùng năng lực của những kẻ tấn công có khả năng</b> (kẻ có kĩ năng và động cơ có thể thực hiện các mã khai thác phức tạp hơn).</p>
      <p>Mức nghiêm trọng thường được đo bằng <b>chi phí tài chính</b>, có thể gồm cả tác động đến danh tiếng và vận hành.</p>
      <p>Đánh giá <b>định tính</b> xếp hạng mỗi rủi ro bằng lời. Hình đặt ${M.RISKS.length} rủi ro đối với một phòng khám thú y (giả định) lên lưới khả năng xảy ra theo mức nghiêm trọng; xếp hạng của mỗi ô kết hợp cả hai, từ ${M.RATINGS[0]} đến ${M.RATINGS[M.RATINGS.length - 1]}:</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>Động cơ làm tăng khả năng xảy ra ngay cả khi không có lợi nhuận: một hacktivist phản đối chính sách của phòng khám chẳng được gì khi thay giao diện trang web của nó, nhưng đó vẫn là mục tiêu giá trị cao đối với họ.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "Một ma trận rủi ro định tính",
  },
  {
    kicker: '2.1', title: "Xếp hạng và ghi chép rủi ro", sub: "định tính hoặc định lượng",
    body: `
      <p class="lede">Kết quả của một đánh giá rủi ro có thể là <b>định tính</b> (thấp, trung bình, cao, nghiêm trọng; hoặc “có khả năng, tác động cao”) hoặc <b>định lượng</b>: một con số trên thang như 1–10, hoặc một tác động đo được như khoản lỗ bằng đô la mỗi năm.</p>
      <p>Hình cho cùng ${M.RISKS.length} rủi ro đó một xếp hạng định lượng, khoản lỗ ước tính mỗi năm (giả định), làm chiều cao của mỗi cột. Con số giúp so sánh và xếp hạng rủi ro dễ dàng:</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `${usd(r.loss)} một năm`]))}
      <p>Tài liệu đánh giá rủi ro nên gồm:</p>
      <ul>
        <li>các tài sản dễ bị tổn thương và giá trị của chúng;</li>
        <li>mô tả các mối đe dọa có khả năng đối với tài sản;</li>
        <li>chi tiết các lỗ hổng cụ thể của từng tài sản, và chúng sẽ bị khai thác thế nào;</li>
        <li>giải thích mức nghiêm trọng của thiệt hại (tài chính, vận hành, danh tiếng) nếu một tài sản bị xâm phạm, và khả năng xảy ra việc xâm phạm đó;</li>
        <li>một xếp hạng cuối cùng, định lượng hoặc định tính, cho mỗi rủi ro.</li>
      </ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "Cùng các rủi ro đó, tính bằng đô la",
  },
  {
    kicker: '2.1', title: "Quản lý rủi ro", sub: "tránh, chuyển giao, giảm thiểu, chấp nhận",
    body: `
      <p class="lede">Khi một rủi ro đã được nhận diện và đánh giá, một tổ chức có bốn lựa chọn: <b>tránh</b>, <b>chuyển giao</b>, <b>giảm thiểu</b> hoặc <b>chấp nhận</b> nó.</p>
      <p>Hình theo dõi một rủi ro (giả định): các laptop nhân viên chứa hồ sơ khách hàng, ước tính thiệt hại ${usd(R.start)} mỗi năm do bị trộm.</p>
      <p><b>Tránh</b> là dừng hoạt động tạo ra rủi ro. Nhân viên cần laptop để làm việc, và nếu một hoạt động là phần thiết yếu trong sứ mệnh của tổ chức thì không thể tránh.</p>
      <p><b>Chuyển giao</b> đặt gánh nặng lên một bên khác, như công ty bảo hiểm, chính phủ hoặc người tiêu dùng. Một hợp đồng bảo hiểm gánh ${usd(R.transfer)} của nó.</p>
      <p><b>Giảm thiểu</b> áp dụng các biện pháp kiểm soát an ninh để giảm khả năng xảy ra hoặc tác động của rủi ro. Mã hóa và khóa cáp loại bỏ ${usd(R.mitigate)}.</p>
      <p>Phần còn lại, ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}, là <b>rủi ro còn lại</b>: mức rủi ro mà tổ chức sẵn sàng <b>chấp nhận</b>. Chấp nhận là thừa nhận rằng an ninh tuyệt đối là không thể đạt được.</p>
      <p>Để tiết kiệm tiền và thời gian của nhân viên, các tổ chức ưa chuộng các biện pháp kiểm soát hiệu quả về chi phí và dễ cài đặt, bảo trì. Một biện pháp <b>hiệu quả về chi phí</b> tốn ít chi phí cài đặt và bảo trì hơn khoản thiệt hại kỳ vọng từ một cuộc tấn công: các biện pháp ở đây tốn ${usd(R.control)} mỗi năm và loại bỏ ${usd(R.mitigate)} thiệt hại kỳ vọng.</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "Một rủi ro, bốn cách ứng phó",
  },
  {
    kicker: '2.1', title: "Bộ ba CIA", sub: "điều một biện pháp kiểm soát bảo vệ",
    body: `
      <p class="lede">Mỗi biện pháp kiểm soát an ninh nhắm tới ít nhất một trong ba nguyên tắc: <b>tính bảo mật</b>, <b>tính toàn vẹn</b> và <b>tính sẵn sàng</b>.</p>
      ${tbl(['principle', "đảm bảo rằng", "nếu không có nó"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>Hình lấy một bản ghi khách hàng và phá từng nguyên tắc một. Tính bảo mật bị phá khi một bản sao rời đi tới người không được phép xem nó. Tính toàn vẹn bị phá khi một giá trị bị thay đổi: số dư ghi ${M.CIA_VAL[1]} trong khi trước đó là ${M.CIA_VAL[0]}, và bản ghi không còn đáng tin. Tính sẵn sàng bị phá khi bản ghi vẫn ở đó nhưng người dùng được phép không với tới được.</p>
      <p>Gọi tên nguyên tắc đang bị đe dọa giúp chọn biện pháp kiểm soát: mã hóa bảo vệ tính bảo mật, kiểm tra giá trị băm phát hiện mất tính toàn vẹn, và nguồn điện dự phòng bảo vệ tính sẵn sàng.</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "Bảo mật, toàn vẹn, sẵn sàng",
  },
  {
    kicker: '2.1', title: "Loại và chức năng của biện pháp kiểm soát", sub: "biện pháp kiểm soát là gì, và nó làm gì",
    body: `
      <p class="lede">Các biện pháp kiểm soát an ninh có thể được phân loại theo <b>loại</b>, tức chúng là gì, và theo <b>chức năng</b>, tức chúng làm gì.</p>
      <p>Theo loại: biện pháp <b>vật lí</b> đem lại an ninh trong không gian vật lí (khóa, hàng rào, camera, cột chắn, nhân viên bảo vệ); biện pháp <b>kỹ thuật</b> đem lại an ninh trong không gian số (tường lửa, phần mềm chống mã độc, mã hóa); biện pháp <b>quản lý</b> là các quy tắc, hướng dẫn, chính sách và quy trình nêu rõ cần có an ninh gì (chính sách mật khẩu, rà soát quyền truy cập định kỳ, kế hoạch ứng phó sự cố, IRP).</p>
      <p>Theo chức năng: biện pháp <b>phòng ngừa</b> xử lý các lỗ hổng tiềm tàng để ngăn kẻ tấn công ra tay (khóa, mã hóa); biện pháp <b>phát hiện</b> giúp nhận ra các cuộc tấn công khi chúng xảy ra (hệ thống phát hiện xâm nhập, IDS; camera; hệ thống quản lý thông tin và sự kiện an ninh, SIEM); biện pháp <b>khắc phục</b> sửa vấn đề và giúp đưa hệ thống về trạng thái hoạt động (vá lỗ hổng, sửa đầu đọc thẻ hỏng, hệ thống ngăn chặn xâm nhập, IPS).</p>
      <p>Mỗi biện pháp kiểm soát đều có cả loại và chức năng. Camera là vật lí và phát hiện; mã hóa là kỹ thuật và phòng ngừa. Hình đặt một ví dụ vào mỗi ô.</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "Các biện pháp kiểm soát theo loại và chức năng",
  },
  {
    kicker: '2.1', title: "Phòng thủ chiều sâu", sub: "nhiều lớp, để một chỗ hỏng không phải là hết",
    body: `
      <p class="lede">Chiến lược <b>phòng thủ chiều sâu</b>, hay phòng thủ nhiều lớp, dùng nhiều loại biện pháp kiểm soát an ninh để bảo vệ dữ liệu và hệ thống nhạy cảm.</p>
      <p>Các lớp có thể gồm ${M.LAYERS.slice(0, -1).join(', ')} và ${M.LAYERS[M.LAYERS.length - 1]}. Trong hình, dữ liệu nằm ở trung tâm và mỗi vòng là một lớp.</p>
      <p>Kẻ tấn công vượt qua ${M.STOP} lớp đầu: lớp con người hỏng khi ${M.PASS[0]}; lớp vật lí bị vượt qua khi chúng đã ${M.PASS[1]}; lớp mạng bị vượt qua khi kẻ tấn công ${M.PASS[2]}. Lớp ${M.LAYERS[M.STOP]} (${M.STOPPED_BY}) chặn được chúng, còn các lớp ứng dụng và dữ liệu chưa hề bị đụng tới.</p>
      <p>Việc phân lớp cần thiết vì hai lý do. Mỗi mối đe dọa khác nhau cần biện pháp phù hợp nhất để giảm thiểu: người bảo vệ chẳng làm được gì với thư lừa đảo, và bộ lọc thư rác chẳng làm được gì với kẻ bám đuôi. Và khi một biện pháp bị vượt qua, biện pháp khác vẫn có thể ngăn truy cập hoặc hạn chế thiệt hại: chiến lược này có <b>khả năng phục hồi</b>.</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "Sáu lớp quanh dữ liệu",
  },
  {
    kicker: '2.2', title: "Piggybacking và tailgating", sub: "qua một cánh cửa do người khác mở",
    body: `
      <p class="lede">Kẻ tấn công thường dùng kỹ nghệ xã hội trong một cuộc tấn công vật lí. Hai kiểu tấn công đưa chúng qua cánh cửa mà một người được phép đã mở.</p>
      <p><b>Tailgating</b> là giành quyền vào khu vực hạn chế trái phép bằng cách đi sát theo sau một người được phép <b>mà người đó không hay biết</b>. Ở nửa đầu hình, nhân viên quẹt thẻ vào và không bao giờ ngoái lại.</p>
      <p><b>Piggybacking</b> dùng kỹ nghệ xã hội để thao túng một người được phép <b>cho</b> vào. Ở nửa sau, kẻ tấn công ôm một chiếc hộp lớn, và nhân viên giữ cửa cho họ.</p>
      <p>Các chiêu piggybacking thường gặp: mang vật gì đó lớn để người được phép giữ cửa mở, giả làm người được phép đã quên thẻ ra vào, hoặc giả làm nhân viên bảo trì cần vào một khu vực để kiểm tra hoặc sửa chữa.</p>
      <p>Khác biệt nằm ở sự hay biết của người được phép: không hay biết là tailgating; bị thuyết phục là piggybacking.</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "Tailgating, rồi piggybacking",
  },
  {
    kicker: '2.2', title: "Nhìn trộm qua vai, lục thùng rác, sao chép thẻ", sub: "lấy cắp thứ để lộ ra trước mắt",
    body: `
      <p class="lede">Ba kiểu tấn công vật lí nữa thu thập những gì mục tiêu để lộ.</p>
      <p><b>Nhìn trộm qua vai (shoulder surfing)</b>: kẻ tấn công quan sát khi người dùng truy cập thông tin nhạy cảm để dùng sau. Đôi khi chúng dùng camera ghi lại mục tiêu để phân tích sau. Trong hình, kẻ tấn công đọc mã PIN gõ ở một bàn làm việc.</p>
      <p><b>Lục thùng rác (dumpster diving)</b>: kẻ tấn công lục rác vật lí của mục tiêu để tìm thông tin giúp đạt mục đích: một mật khẩu trên giấy ghi chú, một sơ đồ tổ chức, một hóa đơn của nhà cung cấp để dựng tình huống.</p>
      <p><b>Sao chép thẻ (card cloning)</b>: kẻ tấn công sao một thẻ ra vào của người dùng được phép, để tới được mọi tài nguyên mà người dùng đó được phép truy cập. Bản sao mang cùng số thẻ, ${M.BADGE_ID}, nên cửa không phân biệt được bản sao với bản gốc.</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "Ba cách lấy cắp thứ để lộ trước mắt",
  },
  {
    kicker: '2.2', title: "Lỗ hổng vật lí", sub: "mất mát, hư hại, gián đoạn, phá hủy",
    body: `
      <p class="lede"><b>Mối đe dọa</b> gồm những kẻ tấn công là con người tìm cách gây hại hay gián đoạn, và thiên tai. <b>Lỗ hổng</b> là các điểm yếu hoặc sai sót có thể khiến một tài sản bị xâm phạm.</p>
      <p>Các hình thức xâm phạm thường gặp: truy cập trái phép vào dữ liệu nhạy cảm hoặc không gian vật lí hạn chế; làm gián đoạn dịch vụ; đánh cắp hoặc phá hủy tài nguyên số hay vật lí; và sửa đổi dữ liệu trái phép.</p>
      <p><b>Cổng.</b> Khi có quyền truy cập vật lí vào một thiết bị và các cổng của nó, kẻ tấn công có thể cắm keylogger hoặc ổ ngoài chứa mã độc, có thể thu dữ liệu từ người dùng hoặc thậm chí cho chúng quyền điều khiển thiết bị. Chúng cũng có thể phá hủy thiết bị, khiến nó, dữ liệu và dịch vụ của nó không dùng được.</p>
      <p><b>Nguồn điện.</b> Khi kẻ tấn công làm gián đoạn nguồn điện của một thiết bị, thiết bị và các dịch vụ của nó không dùng được. Chúng có thể làm hỏng cầu chì hoặc cầu dao trong hộp điện, rút hoặc cắt dây, hoặc phá hoại trạm biến áp và máy biến thế.</p>
      <p><b>Thảm họa.</b> Thiên tai có thể làm hỏng hoặc phá hủy máy tính và dữ liệu và làm gián đoạn các dịch vụ số mà máy tính cung cấp.</p>
      <p>Và kẻ tấn công tới được khu vực có thông tin nhạy cảm có thể đơn giản là lấy cắp hoặc sao chép nó.</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "Một cổng, một cầu dao, một trận lụt",
  },
  {
    kicker: '2.2', title: "Đánh giá rủi ro vật lí", sub: "cao, trung bình và thấp",
    body: `
      <p class="lede">Truy cập vật lí vào thiết bị có thể cho phép kẻ tấn công vượt qua nhiều biện pháp kiểm soát kỹ thuật và lớp bảo vệ. Vì vậy các lỗ hổng vật lí được đánh giá và ghi chép như mọi rủi ro khác.</p>
      <p>Rủi ro <b>cao</b> xuất hiện khi thông tin hoặc hệ thống nhạy cảm bị lộ ra trong các không gian vật lí mà không có quyền truy cập được hạn chế và kiểm soát đủ mức. Trong văn phòng: ${rHigh[2]}.</p>
      <p>Rủi ro <b>trung bình</b> xuất hiện khi một phần không trọng yếu hoặc không nhạy cảm của tổ chức bị bỏ ngỏ theo cách có thể cho kẻ tấn công một chỗ đứng để truy cập ban đầu vào các tài nguyên khác. Trong văn phòng: ${rMod[2]}.</p>
      <p>Rủi ro <b>thấp</b> xuất hiện khi một tài sản dễ tổn thương có giá trị thấp và lỗ hổng ít có khả năng bị khai thác. Trong văn phòng: ${rLow[2]}.</p>
      <p>Máy tính của lễ tân không chứa gì quan trọng, nhưng nó là một lối vào: điều khiến nó ở mức trung bình là thứ nó kết nối tới.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "Các rủi ro vật lí trong văn phòng",
  },
  {
    kicker: '2.3', title: "Biện pháp kiểm soát quản lý", sub: "đào tạo và chính sách máy trạm",
    body: `
      <p class="lede">Nhiều biện pháp bảo vệ vật lí mang tính quản lý: các quy tắc mọi người tuân theo. Hai điều quan trọng nhất.</p>
      <p><b>Đào tạo nâng cao nhận thức an ninh</b> dạy nhân viên họ góp phần vào an ninh thế nào: phát hiện các nỗ lực kỹ nghệ xã hội như lừa đảo, không quẹt thẻ cho người khác vào khu vực hạn chế, và ngăn việc mất cắp thiết bị.</p>
      <p><b>Chính sách an ninh máy trạm</b> nêu các biện pháp bảo vệ một nơi làm việc vật lí. Nó có thể có nhiều bậc, dựa trên loại dữ liệu xử lý tại máy trạm. Trong hình, chiếc bàn vi phạm mọi quy tắc, rồi chính sách được áp dụng từng quy tắc một:</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " (đôi khi gọi là chính sách bàn làm việc gọn gàng)" : r.startsWith('a privacy') ? ", hoặc một rào chắn vật lí khác, để người khác không xem được màn hình" : r.startsWith('lock') ? " khi không có người trông coi, để ngăn truy cập trái phép" : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "Một máy trạm, trước và sau chính sách",
  },
  {
    kicker: '2.3', title: "Biện pháp kiểm soát vật lí", sub: "răn đe, ngăn chặn, và cho vào từng người một",
    body: `
      <p class="lede">Để chọn một biện pháp kiểm soát, bên phòng thủ xét kẻ tấn công có thể dùng một lỗ hổng để tấn công thế nào, và làm sao ngăn chặn, phát hiện hoặc khắc phục cuộc tấn công.</p>
      <p><b>Hàng rào, cổng và cột chắn</b> quanh một tòa nhà răn đe kẻ tấn công thử vào tòa nhà. <b>Khóa</b> trên cửa, tủ máy chủ và máy tính ngăn thiết bị bị truy cập hoặc đánh cắp. <b>Đầu đọc thẻ</b> ghi lại thẻ nào dùng ở lối vào nào và khi nào, và từ chối các thẻ không được phép.</p>
      <p>Một <b>tiền sảnh kiểm soát truy cập</b> (hai cửa, mỗi lần chỉ mở một) và <b>cửa xoay</b> ngăn một người được phép cố ý hoặc vô tình cho người không được phép vào. Trong hình, hai người bước vào bằng một thẻ; cửa trong không mở khi có hai người bên trong, và kẻ tấn công phải rời đi.</p>
      <p>Các tổ chức có thể <b>tắt cổng USB</b> để ổ ngoài không nạp được mã độc. <b>Bộ lưu điện (UPS)</b> cấp điện dự phòng cho thiết bị khi mất điện; <b>máy phát điện</b> cấp điện cho một tòa nhà hoặc một nhóm thiết bị trọng yếu.</p>
      <p>Các biện pháp giảm thiểu được ưu tiên theo <b>mức nghiêm trọng</b> của rủi ro và <b>chi phí</b> của biện pháp (số liệu giả định):</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "Một tiền sảnh cho vào từng người một",
  },
  {
    kicker: '2.4', title: "Phát hiện một cuộc tấn công vật lí", sub: "camera, cảm biến, bảo vệ và con người",
    body: `
      <p class="lede">Biện pháp phát hiện chỉ hiệu quả khi được đặt đúng chỗ.</p>
      <p><b>Camera</b> ghi lại hình ảnh hoạt động của kẻ tấn công; luồng hình nên được ghi và giám sát, và bản ghi giúp ích cho điều tra sau sự cố. Hãy đặt chúng theo phạm vi phủ và góc nhìn, ngoài tầm với của kẻ tấn công, nơi chúng ghi được điều có ích. Các điểm vào và ra thường được theo dõi: ở đây là lối vào, cửa sau và phòng máy chủ.</p>
      <p><b>Cảm biến chuyển động</b> báo cho bảo vệ khi có chuyển động. Hãy đặt chúng nơi không ai dự kiến đi lại, như phòng máy chủ, hoặc nơi cất tài liệu nhạy cảm và ít người được vào. Ở khu vực đông người, chúng gây quá nhiều báo động giả khiến một báo động thật ít được coi trọng. Chúng hoạt động tốt nhất khi <b>đi cùng camera</b>: khi cảm biến phòng máy chủ kích hoạt, camera phòng máy chủ xác nhận vụ xâm phạm.</p>
      <p><b>Nhân viên bảo vệ</b> giám sát một khu vực và ứng phó. Bảo vệ <b>đứng cố định</b> bảo vệ liên tục một khu vực, lối vào hay vật có giá trị cao, và hiệu quả nhất nơi dòng người dồn lại (cổng vào, lối vào chính và sảnh, lối vào các khu an ninh cao hơn). Bảo vệ <b>tuần tra</b> khó bị tính toán đối phó hơn, tạo áp lực thời gian, và phù hợp với vành đai và khu vực bên ngoài.</p>
      <p><b>Nhân viên</b> làm việc trong một không gian thường là người đầu tiên nhận ra ai đó không thuộc về đó, và có thể báo cho bảo vệ.</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "Camera, một cảm biến chuyển động, hai bảo vệ",
  },
  {
    kicker: '2.4', title: "Phát hiện trong nhật ký", sub: "một cửa mở quá lâu",
    body: `
      <p class="lede">Khi nhân viên phải quẹt thẻ để mở một cửa hạn chế, một cảm biến có thể ghi lại cửa mở trong bao lâu. Cửa mở lâu hơn bình thường là dấu hiệu của piggybacking hoặc tailgating.</p>
      <p>Nhật ký cửa phòng máy chủ trong một ngày (giả định):</p>
      ${pre(logLines)}
      <p>Một lần mở điển hình kéo dài khoảng ${M.NORMAL_OPEN.toFixed(1)} giây (trung vị). ${flagged.length === 2 ? "Hai" : flagged.length} lần mở, lúc ${flagged.map(r => r[0]).join(' and ')}, kéo dài ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}, hơn ngưỡng ${M.OPEN_LIMIT} giây đặt ra để xem xét, và cả hai đều dùng thẻ ${flagged[0][1]}: một thẻ, nhưng thời gian đủ cho nhiều hơn một người.</p>
      <p>Rồi bên phòng thủ chuyển sang camera. Cảnh quay trực tiếp và đã ghi theo dõi đường đi và hành động của kẻ tấn công khi vụ xâm phạm được phát hiện, và camera kết hợp phần mềm nhận diện khuôn mặt có thể phát cảnh báo khi một người không được phép vào khu vực kiểm soát.</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "Thời gian mở cửa từ nhật ký quẹt thẻ",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "phòng máy chủ" : "trên đường đi";
export const PLATES = {
  office: { text: "Một văn phòng (giả định): một sảnh, một văn phòng mở sau cửa quẹt thẻ, một hành lang, một phòng hồ sơ và một phòng máy chủ.", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "Tài sản: các máy chủ chứa dữ liệu khách hàng. Cửa của nó không có khóa, và hành lang bên ngoài không có ai trông.", facts: () => [['racks', M.RACKS.length], ["khóa cửa", 'none']] },
  badgedoor: { text: "Một cửa quẹt thẻ: một thẻ mở được nó, nhưng nó không thấy được có bao nhiêu người đi qua.", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "Một nhân viên (màu xanh) và một kẻ tấn công (màu đỏ) bám sát phía sau, không ai để ý.", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "Ba mức rủi ro vật lí theo CED, đặt trong văn phòng này.", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "Camera ở các điểm vào và ra và trong phòng máy chủ, mỗi camera có trường nhìn trên sàn.", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "thấy kẻ tấn công" : '—']); } },
  motion: { text: "Một cảm biến chuyển động nơi không ai nên di chuyển: phòng máy chủ. Nó đi cùng camera của phòng để xác minh một báo động.", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "phát hiện chuyển động" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "đã xác minh xâm phạm" : '—']]; } },
  guards: { text: "Một bảo vệ đứng cố định nơi dòng người dồn lại, và một bảo vệ tuần tra ở vành đai.", facts: () => [['stationary', 'lobby'], ['patrolling', "bên ngoài, mỗi vòng một lượt"]] },
  message: { text: "Một thông điệp (giả định) được dựng từ các chiến thuật kỹ nghệ xã hội.", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "Chiến thuật trong dòng đang sáng.", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "Tổ chức: mọi thứ bên trong bức tường của nó chỉ tới được bằng thông tin đăng nhập.", facts: () => [['inside', "người trong cuộc"]] },
  foes: { text: "Năm loại kẻ tấn công, mỗi loại với một động cơ điển hình.", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "Một mạng nhỏ (giả định): hai máy trạm, một máy chủ quản trị, một máy chủ dữ liệu và một máy chủ nhật ký sau một bộ định tuyến.", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "Tiến trình của kẻ tấn công, từng giai đoạn một.", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${p.k + 1} trên ${M.PHASES.length}: ${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "Bản ghi của máy chủ nhật ký về những gì đã xảy ra, cho đến khi kẻ tấn công sửa nó.", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "Tài sản: một máy chủ chứa dữ liệu khách hàng.", facts: () => [['asset', 'data']] },
  vuln: { text: "Lỗ hổng: một cánh cửa không có khóa. Có khóa thì lối vào này đóng lại.", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "không có khóa" : 'locked']] },
  threat: { text: "Mối đe dọa: một kẻ tấn công muốn có dữ liệu.", facts: s => [["tới được tài sản", M.tripleAt(at(s, 'triple')).hit ? "có: một rủi ro đã thành hiện thực" : 'no']] },
  lock: { text: "Một ổ khóa: biện pháp kiểm soát vật lí mang tính phòng ngừa, loại bỏ lỗ hổng.", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "Khả năng xảy ra theo chiều ngang, mức nghiêm trọng theo chiều lên. Xếp hạng định tính của mỗi ô kết hợp cả hai.", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "Các rủi ro đối với một phòng khám thú y (giả định), mỗi rủi ro được đặt theo khả năng xảy ra và mức nghiêm trọng.", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "Một xếp hạng định lượng: khoản lỗ ước tính mỗi năm của mỗi rủi ro (giả định), làm chiều cao cột của nó.", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "Bốn cách quản lý một rủi ro, theo thứ tự đi tới rủi ro còn lại.", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `Rủi ro: ước tính ${usd(R.start)} mỗi năm (giả định). Chiều cao của nó là phần còn lại.`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["rủi ro còn lại", `${usd(Math.round(r.left / 1000) * 1000)} một năm`]]; } },
  insurer: { text: "Chuyển giao: một công ty bảo hiểm gánh một phần gánh nặng.", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "Giảm thiểu: mã hóa và khóa cáp.", facts: () => [['removes', usd(R.mitigate)], ['costs', `${usd(R.control)} một năm`], ["hiệu quả về chi phí", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "Một bản ghi khách hàng (giả định).", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "Tính bảo mật, toàn vẹn và sẵn sàng, bị phá từng cái một.", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["nếu không có nó", c[2]]]; } },
  ctlgrid: { text: "Ba loại biện pháp kiểm soát theo chiều dọc, ba chức năng theo chiều ngang.", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "Một ví dụ cho mỗi loại và chức năng.", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "Sáu lớp phòng thủ quanh dữ liệu.", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "Kẻ tấn công, tiến dần vào trong.", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["số lớp đã qua", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["bị chặn bởi", r.halted ? `lớp ${M.LAYERS[M.STOP]}` : '—']]; } },
  door1: { text: "Một cửa quẹt thẻ vào khu vực hạn chế, với đầu đọc thẻ.", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "Nhân viên (màu xanh) và kẻ tấn công (màu đỏ).", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "giữ cửa: bị thuyết phục" : 'unaware']]; } },
  surf: { text: "Nhìn trộm qua vai: đọc những gì người dùng gõ hoặc nhìn thấy.", facts: () => [["điều nhìn thấy", `PIN ${M.PIN}`]] },
  dumpster: { text: "Lục thùng rác: thùng rác vẫn chứa thông tin.", facts: () => [['found', "một mật khẩu trên giấy ghi chú"]] },
  clone: { text: "Sao chép thẻ: số thẻ được đọc và ghi vào một thẻ trắng.", facts: () => [["số thẻ", M.BADGE_ID], ["bản sao mở được", "mọi thứ bản gốc mở được"]] },
  workstation: { text: "Một máy trạm với các cổng USB để hở.", facts: s => [["đã cắm vào", M.portsAt(at(s, 'ports')).k === 0 ? "một ổ USB chứa mã độc" : '—']] },
  power: { text: "Hộp điện cấp nguồn cho một máy chủ.", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "không dùng được: mất điện" : 'running']]; } },
  flood: { text: "Một thiên tai: nước tràn tới thiết bị.", facts: () => [['threat', "thiên tai"]] },
  desk: { text: "Một chiếc bàn trong văn phòng mở.", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "Một chính sách an ninh máy trạm, áp dụng từng quy tắc một.", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "chưa"]); } },
  perimeter: { text: "Hàng rào, cổng và cột chắn: các biện pháp kiểm soát vật lí mang tính răn đe.", facts: () => [['function', "răn đe, ngăn chặn"]] },
  vestibule: { text: "Một tiền sảnh kiểm soát truy cập: cửa trong chỉ mở khi cửa ngoài đã đóng và có một người bên trong.", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "hai người: cửa trong vẫn khóa" : "một hoặc không ai"]]; } },
  vestpeople: { text: "Nhân viên (màu xanh) và kẻ tấn công (màu đỏ) cố đi theo bằng cùng một thẻ.", facts: () => [['badges', 1]] },
  logbars: { text: "Cửa phòng máy chủ mở trong bao lâu ở mỗi lần quẹt thẻ (giả định). Màu đỏ: lâu hơn ngưỡng xem xét.", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `Ngưỡng xem xét: ${M.OPEN_LIMIT} giây.`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
