// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 hàng" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `bị từ chối bởi ${M.REQ_OUT[j]}` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "bị từ chối: không đọc lên" : "bị từ chối: không ghi xuống"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Bảo vệ ứng dụng và dữ liệu", sub: "tấn công vào dữ liệu, kiểm soát truy cập, mật mã học và phát hiện",
    body: `
      <p class="lede">Một biểu mẫu đăng nhập hỏi tên. Nếu ứng dụng dán nguyên những gì được gõ vào một truy vấn cơ sở dữ liệu, thì điều được gõ có thể <b>trở thành một phần của truy vấn</b>.</p>
      <p>Trong hình (một ứng dụng giả định và bảng users có ${M.USERS.length} hàng), gõ “${esc(M.SQL_OK)}” tạo ra truy vấn</p>
      ${pre([Q_OK], { b: [0] })}
      <p>và trả về ${rowsN(M.SQL_ROWS_OK.length)}. Gõ ${c(M.SQL_BAD)} tạo ra</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>Dấu nháy đóng tên sớm, ${c("OR '1'='1'")} đúng với mọi hàng, còn ${c(';--')} kết thúc câu lệnh và biến phần còn lại thành chú thích. Cơ sở dữ liệu trả về cả ${M.SQL_ROWS_BAD.length} hàng.</p>
      <p>Chương này là Đơn vị 5 của AP An ninh mạng, <b>Bảo vệ ứng dụng và dữ liệu</b> (khoảng 30 tiết học): kẻ tấn công tấn công ứng dụng và dữ liệu thế nào (5.1), các biện pháp kiểm soát quản lý và truy cập (5.2), bảo vệ dữ liệu lưu trữ bằng mật mã đối xứng (5.3), mật mã bất đối xứng (5.4), bảo vệ ứng dụng (5.5), và phát hiện các cuộc tấn công vào dữ liệu và ứng dụng trong nhật ký (5.6).</p>
      <p>Kỳ thi tính trọng số theo kĩ năng chứ không theo đơn vị: Phân tích rủi ro, Giảm thiểu rủi ro và Phát hiện tấn công, mỗi phần 25–40%. Câu hỏi tự luận của đề kết thúc bằng việc yêu cầu tìm một cuộc tấn công ứng dụng trong nhật ký máy chủ web, kèm các dòng cho thấy điều đó.</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "Một ô nhập, hai truy vấn",
  },
  {
    kicker: '5.1', title: "Tệp, tài khoản và truy cập yếu", sub: "kẻ tấn công có thể với tới những gì",
    body: `
      <p class="lede">Đánh cắp, sửa đổi hoặc chặn truy cập dữ liệu thường là mục tiêu cuối cùng của kẻ tấn công. Ba điểm yếu trao dữ liệu cho chúng.</p>
      <p><b>Tệp không mã hóa.</b> Kẻ tấn công có thể đọc bất kỳ tệp không mã hóa nào nếu chúng truy cập được thiết bị hoặc ổ đĩa lưu tệp đó.</p>
      <p><b>Người dùng có đặc quyền quản trị.</b> Máy tính có người dùng thường và người dùng quản trị. Người dùng quản trị có thể điều khiển các cài đặt hệ thống và thường truy cập được mọi tệp hoặc ứng dụng. Nếu một người dùng bình thường được cấp đặc quyền quản trị và kẻ tấn công chiếm được tài khoản của người đó, kẻ tấn công có đặc quyền nâng cao trên hệ thống.</p>
      <p>Hình (giả định) cho thấy một tài khoản, sam, bị chiếm hai lần. Là người dùng thường, nó chỉ với tới ${own} tệp của chính sam. Là quản trị viên, cũng tài khoản bị đánh cắp đó với tới cả ${M.FILES.length} tệp, gồm cả bảng lương của bộ phận nhân sự và các cài đặt hệ thống.</p>
      <p><b>Cài đặt kiểm soát truy cập yếu.</b> Khi các biện pháp kiểm soát truy cập được cấu hình lỏng lẻo, nhiều người dùng có thể xem, và đôi khi sửa, những tệp họ không cần đến. Kẻ tấn công lợi dụng điều này để đánh cắp hoặc phá hủy tệp, hoặc làm gián đoạn một ứng dụng.</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "Một tài khoản thường và một tài khoản quản trị",
  },
  {
    kicker: '5.1', title: "Dữ liệu nhập, kiểm tra hợp lệ và chèn mã SQL", sub: "khi các ký tự được gõ làm thay đổi một chương trình",
    body: `
      <p class="lede">Ứng dụng là các chương trình chạy lệnh trên máy tính: chúng là <b>dữ liệu thực thi được</b>. Một số chạy cục bộ trên máy của người dùng; số khác, như ứng dụng web, chạy trên máy chủ và được truy cập qua mạng.</p>
      <p>Nhiều ứng dụng nhận dữ liệu qua các ô mở, nơi người dùng có thể gõ bất kỳ ký tự nào. Lập trình viên nên kiểm tra dữ liệu nhập có khớp với điều mong đợi (một con số khi được hỏi số lượng mặt hàng) và từ chối mọi thứ nằm ngoài các tham số mong đợi. Xác minh dữ liệu nhập trước khi xử lý gọi là <b>kiểm tra tính hợp lệ của dữ liệu</b>. Ứng dụng bỏ qua bước này dễ bị <b>tấn công kiểu chèn mã</b>: những chuỗi ký tự bất ngờ được gõ vào một ô để làm thay đổi hành vi của chương trình.</p>
      <p><b>Ngôn ngữ truy vấn có cấu trúc (SQL)</b> dùng để yêu cầu thông tin từ cơ sở dữ liệu và thay đổi chúng. Ứng dụng tạo truy vấn từ dữ liệu nhập chưa được kiểm tra hợp lệ hoặc chưa được làm sạch sẽ dễ bị <b>chèn mã SQL</b>: các lệnh SQL và ký tự điều khiển được đặt vào ô nhập.</p>
      <p>Hậu quả có thể là vi phạm <b>tính bảo mật</b>, khi ứng dụng trả về nhiều hơn mức cần thiết (hình trả về ${M.SQL_ROWS_BAD.length} hàng trong khi chỉ định lấy ${M.SQL_ROWS_OK.length}), hoặc vi phạm <b>tính toàn vẹn</b>, khi dữ liệu trong cơ sở dữ liệu bị sửa hoặc xóa.</p>
      <p>Các dấu hiệu nhận biết, trong ô nhập hoặc trong nhật ký, là dấu nháy, một điều kiện luôn đúng như ${c("OR 1=1")}, dấu gạch ngang đôi ${c('--')}, và các từ điều khiển SQL như WHERE, FROM và IN.</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "Mọi hàng đều được trả về",
  },
  {
    kicker: '5.1', title: "Cross site scripting", sub: "một đoạn script chạy trong trình duyệt của người khác",
    body: `
      <p class="lede">Trang web được viết bằng HTML, và nhiều trang dùng JavaScript cho nội dung động. JavaScript chạy <b>trong trình duyệt của khách truy cập</b>, nơi nó có thể với tới dữ liệu nhạy cảm lưu ở đó: tên người dùng, mật khẩu, khóa mật mã.</p>
      <p>Một cuộc tấn công <b>cross site scripting (XSS)</b> chèn mã độc vào một trang web, rồi trình duyệt của người dùng chạy nó. Hình (trang web và khách truy cập giả định) cho thấy cả hai loại, với đoạn mã vô hại thay thế là ${c(M.XSS.script)}:</p>
      <p><b>Phản chiếu (Loại I).</b> Mã được nhúng trong một liên kết. Khách truy cập nhấp vào, trang web dội mã trở lại trong trang của nó, và trình duyệt của riêng khách đó chạy mã: ${M.XSS_VICTIMS.reflected} nạn nhân cho mỗi lần nhấp.</p>
      <p><b>Được lưu (Loại II).</b> Mã được chèn vào chính trang web, qua ô bình luận, bài đăng diễn đàn hoặc nhật ký khách truy cập. Mọi người dùng vào trang đều chạy nó: cả ${M.XSS_VICTIMS.stored} khách truy cập trong hình.</p>
      <p>Dù loại nào, trang web đã không kiểm tra hợp lệ những gì nó nhận. Trong dữ liệu nhập hoặc nhật ký, dấu hiệu là một thẻ đáng ngờ, trước hết là ${c('<script>…</script>')}.</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "Phản chiếu qua liên kết, được lưu trong bình luận",
  },
  {
    kicker: '5.1', title: "Tràn bộ đệm", sub: "dữ liệu nhập nhiều hơn vùng nhớ dành cho nó",
    body: `
      <p class="lede">Khi một ứng dụng nhận dữ liệu nhập, nó ghi dữ liệu đó vào một <b>bộ đệm</b>: một vùng nhớ được chỉ định có kích thước cố định.</p>
      <p>Trong hình, bộ đệm chứa ${M.BUF.size} byte. “${M.BUF.ok}” (${M.BUF.ok.length} byte) vừa khít. Dữ liệu nhập ${M.BUF.bad.length} byte thì không: ${M.BUF.over} byte cuối <b>tràn sang vùng nhớ liền kề</b> và ghi đè lên bất cứ thứ gì chương trình để ở đó.</p>
      <p>Một <b>cuộc tấn công tràn bộ đệm</b> cố ý đưa vào bộ nhớ nhiều dữ liệu hơn mức được cấp. Nó có thể làm sập hệ thống, hoặc khiến hệ thống thực thi mã nằm ngoài phạm vi chính sách bảo mật của chương trình, cho phép kẻ tấn công truy cập, sửa hoặc xóa tệp.</p>
      <p>Cách phòng thủ là kiểm tra độ dài dữ liệu nhập trước khi ghi (kiểm tra giới hạn): ${M.BUF.bad.length} &gt; ${M.BUF.size}, nên dữ liệu nhập bị từ chối.</p>
      <p>Với ứng dụng web, một nỗ lực gây tràn hiện ra dưới dạng một trường dài bất thường: URL, cookie, chuỗi truy vấn, hoặc cả yêu cầu. Trong nhật ký của hình ở trang cuối, một yêu cầu mang tên người dùng dài ${n0(M.LONG)} byte.</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "Mười hai byte vào tám byte",
  },
  {
    kicker: '5.1', title: "Duyệt thư mục trái phép", sub: "một đường dẫn trèo ra khỏi thư mục web",
    body: `
      <p class="lede">Các tệp chạy một ứng dụng web được lưu trong các thư mục trên máy chủ. Trình duyệt yêu cầu một tệp bằng <b>yêu cầu GET</b> của HTTP, truy cập một tệp ở đâu đó trong hệ thống tệp của máy chủ.</p>
      <p>Ví dụ của CED: một máy chủ để ảnh của trang web trong ${c(M.BASE + '/')}. Kẻ tấn công đổi yêu cầu lấy một ảnh thành ${c(M.REQ_BAD)}.</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>Mỗi ${c('..')} đi lên một thư mục. Từ ${c(M.BASE)}, ${M.UPS} lần như vậy trèo lên ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}, thư mục gốc; từ đó đường dẫn đi xuống ${c(M.WALK_BAD.at(-1))}, tệp liệt kê mọi tên người dùng được phép trên thiết bị.</p>
      <p>Trong một <b>cuộc tấn công duyệt thư mục trái phép</b>, kẻ tấn công sửa URL và yêu cầu GET để với tới dữ liệu nhạy cảm trong hệ thống tệp của máy chủ. Dấu hiệu trong nhật ký máy chủ là một đường dẫn có các chuỗi ${c('../')}. Cách phòng thủ là kiểm tra hợp lệ: xác định đường dẫn thực sự kết thúc ở đâu (${c(M.WALK_BAD.at(-1))}) và từ chối mọi thứ nằm ngoài thư mục gốc của web, đồng thời chạy máy chủ web với quyền ít nhất cần thiết.</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "Lên ba thư mục, xuống passwd",
  },
  {
    kicker: '5.1', title: "Rủi ro đối với dữ liệu", sub: "tính bảo mật, tính toàn vẹn, tính khả dụng",
    body: `
      <p class="lede">Rủi ro an ninh dữ liệu có thể làm tổn hại từng phần của bộ ba CIA.</p>
      <p><b>Tính bảo mật</b>, khi người không được phép truy cập được dữ liệu nhạy cảm; <b>tính toàn vẹn</b>, khi dữ liệu có thể bị thao túng hoặc thay đổi so với trạng thái ban đầu; <b>tính sẵn sàng</b>, khi dữ liệu có thể bị phá hủy hoặc mã hóa khiến người khác không truy cập được. Ba tệp giả định trong hình chịu mỗi tệp một loại.</p>
      <p>Mức rủi ro cao hay thấp phụ thuộc vào độ nhạy cảm của dữ liệu và khả năng bị khai thác. Các ví dụ của CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>Rủi ro cao thường liên quan đến dữ liệu rất nhạy cảm, chẳng hạn dữ liệu chịu sự điều chỉnh của luật hoặc quy định, bị lộ qua một lỗ hổng rất dễ bị khai thác. Rủi ro trung bình liên quan đến dữ liệu nhạy cảm nhưng mã hóa chưa đủ mạnh hoặc kiểm soát truy cập chưa đủ nghiêm. Rủi ro thấp liên quan đến thông tin ít nhạy cảm hơn với khóa ngắn hoặc kiểm soát truy cập lỏng.</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "Bị đọc, bị sửa, bị khóa lại",
  },
  {
    kicker: '5.2', title: "Dữ liệu khi lưu trữ, khi truyền, khi sử dụng", sub: "trạng thái của dữ liệu quyết định cách bảo vệ",
    body: `
      <p class="lede">Các tổ chức áp dụng biện pháp kiểm soát an ninh dựa trên loại dữ liệu họ thu thập, lưu trữ, xử lý và truyền đi, và dựa trên <b>trạng thái</b> của dữ liệu.</p>
      <p><b>Dữ liệu khi lưu trữ</b> nằm trên một ổ đĩa. Hãy bảo vệ ổ đĩa vật lí khỏi bị phá hủy hoặc đánh cắp; mã hóa dữ liệu để kẻ trộm không đọc được ngay.</p>
      <p><b>Dữ liệu khi truyền</b> đang được gửi từ thiết bị này sang thiết bị khác. Trên môi trường vật lí như dây cáp, hãy bảo vệ môi trường đó; mã hóa dữ liệu để ai chặn được cũng không đọc được ngay.</p>
      <p><b>Dữ liệu khi sử dụng</b> đang được phần mềm hoặc con người xử lý. Kiểm soát truy cập giới hạn ai hoặc cái gì được dùng dữ liệu theo các cách khác nhau (xem hoặc sửa). Dữ liệu <b>phải ở dạng chưa mã hóa mới sử dụng được</b>, đó là lý do trong hình ổ khóa mở ra ở laptop và các biện pháp kiểm soát truy cập tiếp quản.</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "Một tệp ở ba trạng thái",
  },
  {
    kicker: '5.2', title: "Dữ liệu được quy định và các biện pháp kiểm soát quản lý", sub: "PII, PHI, PCI; chính sách mật mã và ứng dụng web",
    body: `
      <p class="lede">Các tổ chức phân loại dữ liệu theo độ nhạy cảm và bảo vệ dữ liệu nhạy cảm hơn bằng nhiều biện pháp hơn. Luật và quy định yêu cầu một số dữ liệu phải được lưu trữ, truyền và xử lý theo các quy tắc cụ thể.</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>, thông tin nhận dạng cá nhân", "họ tên, chữ ký, số điện thoại, địa chỉ, dữ liệu sinh trắc học, số An sinh Xã hội, ngày sinh, địa chỉ email", "Privacy Act of 1974; COPPA (1998) đối với trẻ dưới 13 tuổi"],
        ["<b>PHI</b>, thông tin sức khỏe được bảo vệ", "kết quả xét nghiệm, hồ sơ điều trị, hồ sơ bệnh viện, ghi chú khám bệnh, hồ sơ thanh toán của nhà cung cấp dịch vụ y tế", "HIPAA (1996)"],
        ["<b>PCI</b>, thông tin thẻ thanh toán", "họ tên, số tài khoản, ngày hết hạn, địa chỉ, mã CVV", 'PCI-DSS']])}
      <p>Hình xếp ${M.FIELDS.length} trường của một bản ghi giả định. Các tổ chức thu thập dữ liệu được quy định sẽ <b>gắn nhãn</b> cho chúng và có chính sách đáp ứng các quy tắc về lưu trữ, truyền và xử lý.</p>
      <p>Hai biện pháp kiểm soát quản lý áp dụng ở đây. <b>Chính sách mật mã</b> đặt ra cách mã hóa chấp nhận được: các thuật toán được duyệt cho từng mục đích, độ dài khóa tối thiểu hoặc tối đa, và yêu cầu về tạo và lưu khóa. <b>Chính sách an ninh ứng dụng web</b> quy định khi nào một ứng dụng được đánh giá an ninh, thời hạn sửa lỗ hổng theo mức rủi ro, và cách tiến hành đánh giá (công cụ hoặc khung cụ thể).</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "Một bản ghi, ba loại dữ liệu được quy định",
  },
  {
    kicker: '5.2', title: "Các mô hình kiểm soát truy cập", sub: "RBAC, RuBAC, DAC và đặc quyền tối thiểu",
    body: `
      <p class="lede">Kiểm soát truy cập quy định chủ thể nào (<b>subject</b>: người dùng hoặc ứng dụng) được truy cập, sửa, thêm hoặc xóa (<b>thao tác</b>) tệp hoặc ứng dụng nào (<b>đối tượng</b>). Một mô hình kiểm soát truy cập cho biết quyết định đó được đưa ra thế nào.</p>
      <p><b>Kiểm soát truy cập dựa trên vai trò (RBAC)</b> gán cho mỗi chủ thể một vai trò và xác định vai trò nào có quyền truy cập nào vào đối tượng nào: chỉ kế toán mới dùng phần mềm tính lương.</p>
      <p><b>Kiểm soát truy cập dựa trên quy tắc (RuBAC)</b> kiểm tra một tập quy tắc và cho phép hoặc từ chối truy cập theo chúng. Nó thường được đặt chồng lên một mô hình khác. Trong hình (giả định), một quy tắc đóng phần mềm tính lương ngoài ${hours} giờ địa phương, kể cả với kế toán:</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>Kiểm soát truy cập tùy quyền (DAC)</b> cho phép chủ thể đặt quyền truy cập của chủ thể khác vào các đối tượng mình sở hữu; quản trị viên (siêu người dùng) có thể ghi đè. Ví dụ của CED: Bob tạo một tệp, cho Alice sửa, cho Frank chỉ xem, và từ chối mọi người khác.</p>
      <p>Dù mô hình nào, <b>nguyên tắc đặc quyền tối thiểu</b> vẫn áp dụng: cấp cho mỗi thực thể đúng mức truy cập cần để thực hiện chức năng của nó, không hơn.</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "Kiểm tra vai trò, rồi đến quy tắc",
  },
  {
    kicker: '5.2', title: "Kiểm soát truy cập bắt buộc", sub: "Bell-LaPadula: ghi lên, đọc xuống",
    body: `
      <p class="lede"><b>Kiểm soát truy cập bắt buộc (MAC)</b> tuân theo các quy tắc chặt chẽ về việc mỗi cấp chủ thể được làm gì với các đối tượng ở trên, ngang và dưới cấp của nó. Một quản trị viên bên ngoài gán các cấp.</p>
      <p><b>Mô hình Bell-LaPadula</b> là một mô hình MAC thường được chính phủ và quân đội dùng. Hai thuộc tính của nó:</p>
      <p><b>Thuộc tính An ninh Đơn giản</b>: chủ thể không được đọc đối tượng ở cấp cao hơn mình. <b>Thuộc tính An ninh * (Sao)</b>: chủ thể không được ghi vào đối tượng ở cấp thấp hơn mình. Gộp lại: <b>ghi lên, đọc xuống</b> (WURD).</p>
      <p>Chủ thể trong hình được cấp phép ở mức ${M.LEVELS[M.SUBJ]}:</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>Đọc xuống không thể làm lộ gì ở trên mức cấp phép của chủ thể; ghi lên không thể sao chép bí mật xuống nơi các chủ thể có mức cấp phép thấp hơn sẽ đọc được.</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "Đọc xuống, ghi lên",
  },
  {
    kicker: '5.2', title: "Quyền trên Linux: ls -l và chmod", sub: "chín bit, ba chữ số",
    body: `
      <p class="lede"><b>Ủy quyền</b> là cấp cho một thực thể một loại quyền truy cập nhất định vào một tài nguyên. Trên Linux, mỗi tệp có ba loại quyền, luôn theo thứ tự này: <b>r</b>ead (xem nội dung), <b>w</b>rite (thực hiện thay đổi), e<b>x</b>ecute (chạy một chương trình). Dấu ${c('-')} đánh dấu quyền vắng mặt: chỉ đọc và thực thi là ${c('r-x')}.</p>
      <p>Chúng được đặt cho ba thực thể, luôn theo thứ tự này: <b>chủ sở hữu</b> (owner) của tệp, <b>nhóm</b> (group) của nó, và mọi người dùng <b>khác</b> (other), viết liền không có dấu cách, như trong ${c('rwxrwxrwx')}. ${c("ls -l")} hiển thị chúng; dấu ${c('+')} ở cuối nghĩa là còn quyền khác được đặt, xem được bằng ${c('getfacl')}.</p>
      <p>${c('chmod')} thay đổi chúng. Trong <b>cách dùng số</b>, ${c("chmod ### filename")}, mỗi chữ số (chủ sở hữu, nhóm, người khác) cộng 4 cho quyền đọc, 2 cho ghi và 1 cho thực thi; 0 là không có gì. Vậy 3 là ghi và thực thi, 5 là đọc và thực thi, 6 là đọc và ghi, 7 là cả ba.</p>
      ${tbl(['command', "ls -l hiển thị", 'meaning'], numRows)}
      <p>Hình chạy các lệnh này trên một tệp giả định ${c(M.PFILE.name)}: mỗi bit thay đổi sẽ chuyển sang màu đỏ.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "chmod theo số",
  },
  {
    kicker: '5.2', title: "chmod, cách dùng ký hiệu", sub: "thêm hoặc bớt từng quyền một",
    body: `
      <p class="lede"><b>Cách dùng ký hiệu</b> là ${c("chmod entity+permission filename")} (hoặc ${c('-')} để bỏ quyền).</p>
      <p>Thực thể: ${c('u')} chủ sở hữu, ${c('g')} nhóm, ${c('o')} người khác, ${c('a')} tất cả. Quyền: ${c('r')}, ${c('w')}, ${c('x')}. Thực thể và quyền có thể gộp trong một lệnh: ${c("chmod ug+rx testfile")} thêm quyền đọc và thực thi cho chủ sở hữu và nhóm.</p>
      <p>Hình bắt đầu ${c(M.PFILE.name)} ở ${c(M.rwx(M.SYM_START))} (${M.octal(M.SYM_START)}) và chạy:</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>Dấu + chỉ thêm và dấu − chỉ bớt, nên các bit đã được đặt (hoặc đã tắt) giữ nguyên.</p>
      <p>Kiểm tra quyền theo đặc quyền tối thiểu: ${c(M.rwx(M.fromOctal('777')))} (777) cho phép mọi người dùng trên hệ thống sửa và chạy tệp, và hầu như không bao giờ là điều một tệp cần.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "chmod theo ký hiệu",
  },
  {
    kicker: '5.3', title: "Mã hóa đối xứng và AES", sub: "một khoá dùng để khoá và mở",
    body: `
      <p class="lede">Mục đích của mật mã học là che giấu thông tin. Một thuật toán mã hóa kết hợp thông tin, tức <b>bản rõ</b> (plaintext), với một <b>khóa</b> định trước để tạo ra <b>bản mã</b> (ciphertext); giải mã làm ngược lại.</p>
      <p>Số khóa có thể có gọi là <b>không gian khóa</b>: càng lớn thì kẻ tấn công càng mất nhiều thời gian để tìm đúng khóa bằng cách thử may rủi. Thuật toán <b>đối xứng</b> dùng cùng một khóa để mã hóa và giải mã; thuật toán <b>bất đối xứng</b> dùng hai khóa khác nhau.</p>
      <p>Mã hóa <b>khối</b> xử lý các khối kích thước cố định, tạo một khối đầu ra cho mỗi khối đầu vào; mã hóa <b>dòng</b> xử lý đầu vào liên tục, từng phần tử một.</p>
      <p>Thuật toán đối xứng phổ biến nhất là <b>Chuẩn mã hóa nâng cao (AES)</b>, dùng cho Wi-Fi, duyệt web, mã hóa ổ đĩa và trên các bộ xử lý. Đây là mã khối với khối ${M.AES.bits} bit (${M.AES.block} byte) và khóa ${list(M.AES.keys.map(String))} bit: khóa càng dài càng an toàn nhưng càng chậm. Thông điệp ${M.AES.len} byte (giả định) trong hình lấp đầy ${M.AES.blocks} khối, khối cuối được đệm.</p>
      <p>Có thể mã hóa trên dòng lệnh, bằng phần mềm như AES Crypt, hoặc bằng công cụ web. Với OpenSSL (khóa được suy ra từ mật khẩu đã cho):</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "Ba khối, một khóa",
  },
  {
    kicker: '5.4', title: "Mã hóa bất đối xứng", sub: "một khóa công khai và một khóa riêng",
    body: `
      <p class="lede">Mã hóa bất đối xứng cho phép mọi người liên lạc an toàn <b>mà không cần thỏa thuận trước một khóa bí mật chung</b>.</p>
      <p>Mỗi thực thể sẽ nhận dữ liệu trước hết tạo một <b>cặp khóa</b>: hai chuỗi nhị phân có độ dài bằng nhau, được tạo cùng nhau, mỗi khóa là nghịch đảo toán học của khóa kia. Khóa nào cũng có thể mã hóa, nhưng chỉ khóa còn lại của cặp mới giải mã được.</p>
      <p>Một khóa là <b>khóa công khai</b>, được công bố cho bất kỳ ai xem và dùng. Khóa kia, <b>khóa riêng</b>, phải được lưu giữ an toàn. Nếu nó bị lộ, bị chia sẻ, bị đánh cắp, bị hỏng hoặc bị xâm phạm, cặp khóa phải bị xóa và tạo cặp mới: độ an toàn dựa vào khóa riêng.</p>
      <p>Để gửi thông tin an toàn, người gửi mã hóa bằng <b>khóa công khai của người nhận</b>. Chỉ người nhận, giữ khóa riêng tương ứng, mới giải mã được. Trong hình, kẻ nghe lén cũng có khóa công khai, nhưng điều đó không giúp ích gì.</p>
      <p>Các thuật toán bất đối xứng phổ biến là <b>RSA</b> và <b>mật mã đường cong elliptic (ECC)</b>, được dùng trong chữ ký số và chứng chỉ số, cùng nhiều việc khác. Với OpenSSL: tạo cặp khóa RSA 2048 bit, trích khóa công khai, mã hóa bằng nó, giải mã bằng khóa riêng:</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Khóa bằng khóa công khai, mở bằng khóa riêng",
  },
  {
    kicker: '5.4', title: "Độ dài khóa", sub: "mỗi bit làm không gian khóa tăng gấp đôi",
    body: `
      <p class="lede">Khóa dài hơn cho không gian khóa lớn hơn. Một khóa <i>n</i> bit có không gian khóa là 2<sup><i>n</i></sup>.</p>
      <p>Kẻ tấn công đoán ngẫu nhiên sẽ tìm ra khóa, trung bình, sau 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> lần đoán: một nửa không gian khóa. Trong hình, mỗi khối lập phương là một khóa có thể có; mỗi bit thêm vào làm khối tăng gấp đôi, và cuộc tìm kiếm (màu xanh) đến đúng khóa (màu đỏ) khi đi được nửa đường.</p>
      ${tbl(["số bit <i>n</i>", "số khóa 2<sup><i>n</i></sup>", "số lần đoán trung bình 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>Với AES, 2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))} và 2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}.</p>
      <p>Khóa dài hơn an toàn hơn nhưng mất nhiều thời gian hơn để mã hóa và giải mã. Máy tính ngày càng đoán nhanh hơn, nên độ dài khóa khuyến nghị được nâng lên theo thời gian.</p>
      <p>Độ dài khóa chỉ so sánh được <b>trong cùng một thuật toán</b>: khóa AES 256 bit an toàn hơn khóa AES 128 bit, khóa RSA 4096 bit an toàn hơn khóa RSA 2048 bit, nhưng không thể so sánh khóa RSA với khóa AES theo độ dài.</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "Một không gian khóa, tăng gấp đôi",
  },
  {
    kicker: '5.5', title: "An toàn từ thiết kế; làm sạch dữ liệu nhập", sub: "xây dựng an ninh từ đầu, và làm sạch những gì người dùng gõ",
    body: `
      <p class="lede"><b>An toàn từ thiết kế (Secure by design)</b> là một sáng kiến yêu cầu các công ty xây dựng an ninh vào mọi giai đoạn phát triển sản phẩm, kể cả thiết kế: an ninh là một nguyên tắc thiết kế, không chỉ là tính năng kỹ thuật.</p>
      <p>Ba nguyên tắc của nó: các công ty nên <b>chịu trách nhiệm về kết quả an ninh của khách hàng</b>, xây dựng sản phẩm đáp ứng nhu cầu an ninh của khách; <b>chấp nhận minh bạch triệt để và trách nhiệm giải trình</b>, chia sẻ tin tức và bản cập nhật an ninh nhanh chóng; và <b>xây dựng cơ cấu tổ chức và lãnh đạo</b> đặt an ninh lên hàng đầu.</p>
      <p>Nó bao gồm <b>an toàn theo mặc định</b>: các tính năng an ninh được bật sẵn, nên phần mềm và thiết bị dùng được an toàn mà người dùng không phải bật gì.</p>
      <p>Khi một ứng dụng xử lý dữ liệu nhập, nó thường bao dữ liệu trong các <b>ký tự điều khiển</b> đặc biệt: dấu nháy đơn, dấu nháy kép và dấu chấm phẩy. Chương trình nên cho dữ liệu nhập qua một hàm kiểm tra xem nó có đáp ứng tiêu chí mong đợi và không chứa ký tự điều khiển. Hàm có thể <b>làm sạch</b> dữ liệu bằng cách loại bỏ các ký tự có khả năng độc hại, hoặc báo lỗi cho người dùng và yêu cầu nhập lại. Điều này bảo vệ trước chèn mã SQL, XSS và duyệt thư mục trái phép.</p>
      ${tbl(['typed', "sau khi làm sạch", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "hiển thị như văn bản, không có script" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "Ký tự điều khiển đã bị loại bỏ",
  },
  {
    kicker: '5.6', title: "Phát hiện các cuộc tấn công vào dữ liệu", sub: "kế toán truy cập, honeypot và DLP",
    body: `
      <p class="lede">Các thiết bị theo dõi và ghi nhật ký khi nào dữ liệu được truy cập và bởi ai. Ghi lại và giám sát hoạt động của người dùng là <b>kế toán truy cập</b> (accounting).</p>
      <p>Phân tích các nhật ký này có thể phát hiện kẻ tấn công đang cố truy cập, sao chép, di chuyển hoặc xóa dữ liệu. Hoạt động đáng ngờ gồm truy cập các tệp thường không ai truy cập, truy cập tệp ngoài thói quen thông thường của người dùng (giờ trong ngày, vị trí, loại thiết bị), và cố gắng xóa hoặc sao chép tệp nhạy cảm. Trong nhật ký giả định của hình:</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p><b>Honeypot</b> là một tệp trông có giá trị (số thẻ, PII, mật khẩu) nhưng chứa dữ liệu giả. Không có lý do chính đáng nào để mở nó, nên mọi lượt truy cập đều là dấu hiệu của hoạt động độc hại và phát ra cảnh báo: ở đây là dòng ${M.ALERT_AT + 1}, ${c(M.HONEY)}.</p>
      <p>Chọn biện pháp kiểm soát phát hiện phải cân nhắc <b>chi phí</b> (honeypot và kiểm tra băm rẻ; các dịch vụ <b>chống thất thoát dữ liệu (DLP)</b> của bên thứ ba giám sát việc truy cập, sử dụng và truyền dữ liệu trong toàn tổ chức, mạnh nhưng tốn kém hơn), <b>độ nhạy cảm hoặc mức quan trọng</b> của dữ liệu (mục tiêu dễ bị nhắm tới hơn đáng được giám sát chặt hơn), và <b>phân loại</b> của nó (dữ liệu riêng tư, giáo dục, y tế hay tài chính thường có yêu cầu giám sát theo luật).</p>
      <p>Thời điểm rất quan trọng. Công cụ DLP, honeypot và phân tích nhật ký tự động theo thời gian thực cảnh báo <b>trong khi</b> cuộc tấn công đang diễn ra; phân tích nhật ký cần tự động hóa để theo kịp. Phân tích nhật ký hồi cứu và kiểm tra băm phát hiện tấn công <b>sau khi</b> nó xảy ra. Tất cả đều có thể bỏ sót: giá trị băm chỉ phát hiện dữ liệu bị sửa, không phát hiện dữ liệu bị xem hoặc bị lấy cắp mà không đổi, và honeypot bỏ sót kẻ tấn công không bao giờ chạm vào nó.</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "Một honeypot bị mở lúc nửa đêm",
  },
  {
    kicker: '5.6', title: "Xác minh giá trị băm của tệp", sub: "bản băm đổi nghĩa là tệp đã đổi",
    body: `
      <p class="lede">Hàm băm mật mã có tính <b>lặp lại được</b>: cùng đầu vào luôn cho cùng đầu ra. Vì vậy có thể băm một tệp, ghi lại bản băm, rồi băm lại tệp sau đó. Nếu hai bản băm khác nhau, tệp đã bị sửa trong khoảng giữa.</p>
      <p>Trong hình, một ${c(M.HFILE.name)} giả định ghi “${esc(M.HFILE.before)}”. Bản băm SHA-256 của nó được ghi lại:</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>Có người đổi một ký tự, $1,200 thành $9,200. Băm lại:</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>Hai bản băm chỉ có ${M.H_SAME} trên 64 chữ số thập lục phân giống nhau ở cùng vị trí: tệp đã bị sửa.</p>
      <p>Có thể tính giá trị băm trên dòng lệnh, trên một trang web hoặc bằng phần mềm chuyên dụng:</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "Đổi một ký tự, bản băm đổi theo",
  },
  {
    kicker: '5.6', title: "Đọc nhật ký máy chủ web", sub: "mỗi kiểu tấn công ứng dụng để lại dấu vết",
    body: `
      <p class="lede">Có thể phát hiện tấn công ứng dụng bằng cách xem lại nhật ký ứng dụng và máy chủ về dữ liệu người dùng nhập. Nhật ký trong hình (giả định, ${M.LOG.length} yêu cầu) chứa mỗi kiểu một lần:</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>Chèn mã SQL</b>: một dấu nháy đơn hoặc kép, một điều kiện Boolean như ${c("OR 1=1")}, dấu gạch ngang đôi ${c('--')} (chú thích trong SQL), hoặc các từ điều khiển SQL (viết hoa) như WHERE, IN, FROM.</p>
      <p><b>XSS</b>: các thẻ đáng ngờ trong dữ liệu người dùng nhập, đặc biệt là ${c('<script>…</script>')}.</p>
      <p><b>Duyệt thư mục trái phép</b>: các yêu cầu GET có đường dẫn chứa chuỗi ${c('../')}.</p>
      <p><b>Tràn bộ đệm</b>: chuỗi dài trong URL, cookie, chuỗi truy vấn hoặc toàn bộ yêu cầu. Ở đây là tên người dùng ${n0(M.LONG)} byte, bị đánh dấu vì dài hơn ${M.URL_MAX} byte (một giới hạn giả định).</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "Nhật ký truy cập, từng cuộc tấn công một",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "Một ô nhập mở: người dùng có thể gõ bất kỳ ký tự nào. Không kiểm tra hợp lệ, tất cả đều đến được truy vấn.", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "Truy vấn mà ứng dụng tạo ra: dữ liệu nhập được dán vào giữa hai dấu nháy.", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `Bảng users (${M.USERS.length} hàng giả định). Các hàng được trả về trượt lên phía trước.`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "Một ổ đĩa chứa các tệp không mã hóa: ai với tới được ổ đĩa đều đọc được chúng.", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "Tài khoản bị chiếm quyền. Đặc quyền của nó quyết định kẻ tấn công với tới được những gì.", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["tệp truy cập được", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "Trang web. Bảng bình luận của nó nhận bất cứ gì được đăng, không kiểm tra hợp lệ.", facts: s => [["script được lưu", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "Kẻ tấn công tạo script và đưa nó đến nạn nhân, qua một liên kết hoặc một bình luận được lưu.", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "Trình duyệt của khách truy cập. Script chạy ở đây, với quyền truy cập vào những gì trình duyệt lưu.", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "được lưu (Loại II)" : "phản chiếu (Loại I)"], ["đã chạy script", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `Bộ đệm: ${M.BUF.size} byte, kích thước cố định.`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} trên ${M.BUF.size} byte`]] },
  adjacent: { text: "Vùng nhớ ngay sau bộ đệm, chứa dữ liệu khác mà chương trình dựa vào. Tràn bộ đệm sẽ ghi đè lên nó.", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "Dữ liệu nhập. Kiểm tra giới hạn so sánh độ dài của nó với bộ đệm trước khi ghi.", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "Hệ thống tệp của máy chủ, tính từ thư mục gốc.", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "Thư mục gốc của web: phần duy nhất của hệ thống tệp mà trang web nên cung cấp.", facts: () => [["thư mục gốc web", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "Đường dẫn được yêu cầu, đi theo từng đoạn một. Mỗi .. đi lên một thư mục.", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["giải quyết về", c(v.path.at(-1))]]; } },
  conf: { text: "Mất tính bảo mật: tệp bị người không được phép đọc.", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "Mất tính toàn vẹn: tệp bị thay đổi so với trạng thái ban đầu.", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "Mất tính sẵn sàng: tệp bị phá hủy hoặc mã hóa nên người khác không dùng được.", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "Dữ liệu khi lưu trữ: nằm trên ổ đĩa. Bảo vệ ổ đĩa; mã hóa dữ liệu.", facts: () => [["bảo vệ bằng", M.STATES[0][2]]] },
  transit: { text: "Dữ liệu khi truyền: được gửi từ thiết bị này sang thiết bị khác. Bảo vệ môi trường truyền; mã hóa dữ liệu.", facts: () => [["bảo vệ bằng", M.STATES[1][2]]] },
  use: { text: "Dữ liệu khi sử dụng: được phần mềm hoặc con người xử lý. Nó phải ở dạng chưa mã hóa, nên kiểm soát truy cập bảo vệ nó.", facts: () => [["bảo vệ bằng", M.STATES[2][2]]] },
  data: { text: "Cùng một dữ liệu ở mỗi trạng thái; ổ khóa là phần mã hóa của nó.", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "đang dùng" : d.go2 > 0.01 ? "khi truyền" : "đứng yên"]]; } },
  recordbox: { text: "Một bản ghi khách hàng giả định.", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "Thông tin nhận dạng cá nhân: dữ liệu xác định một con người.", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "Thông tin sức khỏe được bảo vệ: sức khỏe, điều trị và chi trả cho chăm sóc.", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "Thông tin thẻ thanh toán: những gì cần để xử lý một giao dịch bằng thẻ.", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "Các chủ thể, mỗi chủ thể được gán một vai trò (giả định).", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "Kiểm tra vai trò: kế toán được dùng phần mềm tính lương, kỹ sư được dùng tệp thiết kế.", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `Một quy tắc đặt chồng lên: không truy cập bảng lương ngoài ${hours} giờ địa phương, bất kể vai trò.`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["giờ địa phương", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "Các đối tượng được bảo vệ.", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "Các mức phân loại, từ Unclassified đến Top Secret, do quản trị viên gán.", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `Chủ thể, được cấp phép ở mức ${M.LEVELS[M.SUBJ]}.`, facts: () => [["được đọc", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["được ghi", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "Mỗi lần một thao tác: thông tin đi xuống tới chủ thể (đọc) hoặc đi lên từ chủ thể (ghi).", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "Chín bit phân quyền: r w x cho chủ sở hữu, nhóm và người khác. Mỗi nhóm cộng thành một chữ số bát phân (4 + 2 + 1).", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "Cửa sổ dòng lệnh: lệnh chmod, và ls -l hiển thị kết quả.", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `Bản rõ, ${M.AES.len} byte, chia thành các khối ${M.AES.block} byte; khối cuối được đệm.`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "Mã hóa AES: từng khối bản rõ và khóa đi vào, một khối bản mã đi ra.", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "Giải mã AES bằng cùng khóa trả lại bản rõ.", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "Một khóa duy nhất cả hai máy cùng dùng: mã hóa đối xứng.", facts: () => [["độ dài khóa", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "Người gửi mã hóa bằng khóa công khai của người nhận.", facts: () => [['uses', "khóa công khai của người nhận"]] },
  receiver: { text: "Người nhận tạo cặp khóa, công bố khóa công khai và giữ khóa riêng.", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "Kẻ nghe lén cũng có thể có khóa công khai. Nó không thể giải mã những gì nó mã hóa.", facts: () => [["có thể giải mã", 'no']] },
  pubkey: { text: "Khóa công khai: được công bố để ai cũng mã hóa được.", facts: () => [['shared', "với mọi người"]] },
  privkey: { text: "Khóa riêng: được lưu giữ an toàn. Nếu bị lộ, cặp khóa bị xóa và tạo cặp mới.", facts: () => [['shared', "với không ai"]] },
  msg5: { text: "Thông điệp: là bản mã khi đã khóa bằng khóa công khai.", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "Không gian khóa: mỗi khối lập phương là một khóa có thể có. Khối xanh đã bị đoán; khối đỏ là khóa.", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["số lần đoán trung bình", M.avgGuess(n)]]; } },
  sanin: { text: "Dữ liệu nhập như được gõ. Ký tự điều khiển màu đỏ.", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "Một hàm kiểm tra: nó loại bỏ các ký tự có khả năng độc hại trước khi dữ liệu nhập được dùng.", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "Những gì ứng dụng thực sự dùng.", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "Nhật ký truy cập của thư mục chia sẻ tệp: kế toán truy cập. Các dòng đỏ nằm ngoài thói quen thông thường.", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "Thư mục chia sẻ tệp (giả định).", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "Một honeypot: trông có giá trị, nhưng dữ liệu của nó là giả, nên không ai có lý do để mở.", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `được mở bởi ${M.ACCESS[M.ALERT_AT][1]}` : "chưa có"]] },
  hfile: { text: "Tệp đang được kiểm tra.", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256: lặp lại được, nên tệp không đổi luôn cho đúng bản băm đã ghi.", facts: () => [['digest', "256 bit, 64 chữ số hex"]] },
  digests: { text: "Bản băm đã ghi và bản mới. Các chữ số đỏ khác nhau.", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["chữ số giống nhau", `${M.H_SAME} trên 64`]] },
  weblog: { text: "Nhật ký truy cập của một máy chủ web (giả định). Các dòng có dấu hiệu tấn công chuyển sang màu đỏ.", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "Phép kiểm tra: mỗi dòng được thử với dấu hiệu của từng kiểu tấn công.", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
