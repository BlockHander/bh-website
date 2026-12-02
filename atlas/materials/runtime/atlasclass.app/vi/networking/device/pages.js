// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Quản lý các kết nối của tôi", sub: "một thiết bị: sửa lỗi, kết nối và bảo mật",
    body: `
      <p class="lede">Bạn mở máy tính xách tay để hoàn thành một dự án và xem một chương trình trực tuyến. Ứng dụng chạy chậm và video cứ bị đứng hình. Bạn bắt đầu từ đâu?</p>
      <p>Không phải bằng cách đoán mò. Hình này kiểm tra từng chỉ số của máy tính xách tay: CPU ${M.G0.cpu}%, RAM ${M.G0.ram}%, dung lượng trống ${M.G0.free}%, Wi-Fi ${M.G0.bars} trên 4 vạch (giả định). Chỉ có RAM vượt khỏi mức cho phép. Đóng các ứng dụng không cần thiết đưa nó xuống ${M.G0.ramFixed}%, và video phát được.</p>
      <p>Đó là hình dạng của chương này: tìm nguyên nhân gốc bằng các công cụ chẩn đoán, sửa bằng giải pháp đơn giản nhất mà hiệu quả, rồi xác nhận lại việc sửa.</p>
      <p>Đây là Đơn vị 1 của AP Networking, <b>Quản lý các kết nối của tôi</b>, đơn vị đầu tiên trong bốn đơn vị. Mỗi đơn vị mở rộng quy mô: ở đây là một thiết bị, rồi đến một mạng văn phòng nhỏ hoặc mạng gia đình mà nhiều người dùng chung (Đơn vị 2), một mạng có nhiều kết nối (Đơn vị 3), và các kết nối toàn cầu giữa các mạng (Đơn vị 4). Mỗi đơn vị đều khắc phục sự cố, cấu hình và bảo mật ở quy mô của nó.</p>
      <p>Đơn vị 1 có bốn chủ đề: khắc phục sự cố một thiết bị (1.1), kết nối nó vào mạng không dây và tận dụng tối đa (1.2), những gì có thể xảy ra với bảo mật của nó (1.3), và khóa chặt nó lại (1.4).</p>
    `,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: "Một máy tính xách tay chạy chậm, được kiểm tra",
  },
  {
    kicker: '1.1', title: "Quy trình khắc phục sự cố", sub: "thu thập, lập giả thuyết, xếp hạng, thực hiện, xác minh",
    body: `
      <p class="lede">Người dùng thường gặp các thiết bị và mạng chạy chậm hoặc không kết nối được. Nguyên nhân hiếm khi rõ ràng, vì máy tính và mạng của nó gồm nhiều lớp phần cứng và phần mềm phụ thuộc lẫn nhau.</p>
      <p><b>Sửa nhanh trước.</b> Nhiều sự cố biến mất nhờ những cách sửa đơn giản, quen thuộc như khởi động lại hoặc kiểm tra các kết nối vật lý. Hãy thử chúng trước khi bắt đầu quy trình đầy đủ: nó tiết kiệm thời gian, công sức và tài nguyên.</p>
      <p><b>1. Thu thập thông tin</b> để xác định vấn đề: người dùng báo gì, cái gì đã ngừng hoạt động, và nó xảy ra trong hoàn cảnh nào.</p>
      <p><b>2. Lập giả thuyết về nguyên nhân có khả năng nhất</b> bằng các công cụ và kỹ thuật chẩn đoán. Thu hẹp nguyên nhân cũng là thu hẹp các giải pháp. Nhiều thiết bị có sẵn công cụ khắc phục sự cố để kiểm tra các cài đặt.</p>
      <p><b>3. Xếp hạng các giải pháp khả thi</b> theo thời gian, độ khó và chi phí, và thử trước những giải pháp đơn giản, ít gây gián đoạn:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. Thực hiện</b> giải pháp đã chọn, rồi <b>5. xác minh</b> rằng thiết bị hoặc hệ thống đang hoạt động bình thường.</p>
      <p>Nếu chưa, có thể còn <b>nhiều hơn một vấn đề</b>, hoặc nguyên nhân gốc đã bị xác định sai. Cứ tiếp tục: thực hiện giải pháp tiếp theo, <b>ghi lại</b> từng bước, xác minh lần nữa. Trong hình, lại gần điểm truy cập hơn là chưa đủ; một bản cập nhật lớn của máy chơi game cũng đang chiếm hết băng thông.</p>
    `,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: "Khắc phục một trường hợp",
  },
  {
    kicker: '1.1', title: "AI như một công cụ khắc phục sự cố", sub: "hữu ích, và luôn được kiểm tra lại",
    body: `
      <p class="lede">Các công cụ AI có thể làm việc khắc phục sự cố nhanh hơn, nhưng chúng hoạt động <b>cùng với</b> các phương pháp chẩn đoán truyền thống và phán đoán của con người, chứ không thay thế chúng.</p>
      <p>Một công cụ AI có thể được dùng để:</p>
      <ul>
        <li><b>gợi ý các nguyên nhân có thể</b> từ thông báo lỗi và các quy luật trong những gì người dùng báo cáo;</li>
        <li><b>xác định các giải pháp phù hợp</b> bằng cách phân tích dữ liệu chẩn đoán, thông báo lỗi và hành vi của hệ thống;</li>
        <li><b>hỗ trợ thực hiện các giải pháp</b> cho những sự cố thường gặp, kèm gợi ý và cách xác minh dựa trên dữ liệu chẩn đoán.</li>
      </ul>
      <p>Trong hình (giả định), một trình chỉnh sửa ảnh bị treo, và các chỉ số cho thấy ổ đĩa còn trống ${r0(M.FREE_PCT)}% (${S.free} GB trên ${S.size} GB). Công cụ AI đọc thông báo lỗi và các chỉ số rồi gợi ý nguyên nhân là thiếu dung lượng lưu trữ, cùng cách sửa: xóa các tệp tạm và chuyển ảnh lên bộ nhớ đám mây.</p>
      <p>Một gợi ý chưa phải là cách sửa cho đến khi nó được <b>kiểm chứng thủ công</b>. Sau khi giải phóng ${S.temp} GB tệp tạm và chuyển ${S.moved} GB ảnh, ổ đĩa còn trống ${S.after} GB, tức ${r0(M.AFTER_PCT)}%, và người dùng xác nhận rằng trình chỉnh sửa mở tệp bình thường.</p>
    `,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: "Một gợi ý của AI, đã được kiểm chứng",
  },
  {
    kicker: '1.1', title: "CPU và RAM", sub: "đọc một trình quản lý tác vụ",
    body: `
      <p class="lede">Các sự cố thường gặp trên thiết bị đầu cuối: mạng chậm hoặc không có kết nối, tệp mở chậm, và ứng dụng phản hồi chậm, bị treo hoặc bị lỗi.</p>
      <p>Những cách sửa thông thường thường giải quyết được chúng: <b>khởi động lại thiết bị</b>, <b>đóng các ứng dụng không cần thiết</b>, hoặc <b>ngắt rồi kết nối lại mạng</b>. Nếu không được, hãy thu thập thông tin chẩn đoán.</p>
      <p>Mức sử dụng <b>CPU</b> (bộ xử lý trung tâm) hoặc <b>RAM</b> (bộ nhớ truy cập ngẫu nhiên, bộ nhớ ngắn hạn) cao có thể làm ứng dụng chậm hoặc không phản hồi. Một <b>trình quản lý tác vụ</b> cho thấy mỗi tiến trình dùng bao nhiêu:</p>
      <ul>
        <li>Mức dùng CPU duy trì trên ${H}: bộ xử lý bị quá tải.</li>
        <li>Mức dùng RAM duy trì trên ${H}: còn rất ít bộ nhớ ngắn hạn để giữ cho các ứng dụng chạy mượt.</li>
      </ul>
      <p>Trong hình (một máy tính xách tay giả định có ${M.RAM_GB} GB RAM), một trình chỉnh sửa video đã ngừng phản hồi:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>Tổng cộng: CPU ${M.CPU_ALL}%, RAM ${M.RAM_ALL} GB trên ${M.RAM_GB} GB, tức ${M.RAM_ALL_PCT}%. Cách sửa cho CPU cao là <b>kết thúc các tác vụ dùng nhiều tài nguyên hoặc không phản hồi</b>. Kết thúc trình chỉnh sửa thì CPU còn ${M.CPU_END}% và RAM còn ${M.RAM_END} GB, tức ${r0(M.RAM_END_PCT)}%.</p>
      <p>Các giải pháp cho mức dùng RAM cao gồm xóa các tệp tạm, và <b>lắp thêm RAM</b> nếu sự cố vẫn còn.</p>
    `,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: "Một trình quản lý tác vụ",
  },
  {
    kicker: '1.1', title: "Lưu trữ, tín hiệu và nhiệt", sub: "ba nguyên nhân nữa, và cách sửa",
    body: `
      <p class="lede">Không phải mọi sự chậm chạp đều do bộ xử lý. Còn ba chỉ số nữa cần kiểm tra, mỗi chỉ số có cách sửa riêng.</p>
      <p><b>Dung lượng lưu trữ.</b> Dung lượng trống quá ít làm chậm việc truy cập tệp và làm ứng dụng chạy kém đi. Dung lượng lưu trữ hệ thống còn trống dưới <b>${M.LOW_STORE}%</b> nghĩa là thiết bị có thể không đủ chỗ để hoạt động ổn định. Cách sửa: xóa các tệp và ứng dụng tạm thời hoặc không dùng; chuyển tệp sang bộ nhớ ngoài hoặc bộ nhớ đám mây; lắp thêm dung lượng lưu trữ nếu sự cố vẫn còn.</p>
      <p><b>Tín hiệu không dây.</b> Tín hiệu yếu, hoặc kết nối với điểm truy cập bị rớt, khiến ứng dụng không tải được nội dung hoặc không đồng bộ được dữ liệu. <b>Biểu tượng mạng</b> trên thanh thông báo cho biết cường độ tín hiệu và trạng thái kết nối. Cách sửa: kiểm tra tên mạng và mật khẩu; lại gần điểm truy cập không dây hơn. Trong hình, các vạch giảm dần khi máy tính xách tay đi ra xa (khoảng cách là giả định).</p>
      <p><b>Nhiệt.</b> Một thiết bị quá nóng có thể chạy chậm lại, tắt đột ngột hoặc mất kết nối để tự bảo vệ. Nguyên nhân: thông gió kém, bộ xử lý quá tải trong thời gian dài, đặt ở nơi nóng hoặc có nắng. Nhiều thiết bị cảnh báo về nhiệt độ hoặc giảm hiệu năng để hạ nhiệt. Cách sửa: kiểm tra thông gió đúng cách, kết thúc các tác vụ dùng nhiều tài nguyên, chuyển thiết bị đến nơi mát hơn hoặc tránh ánh nắng trực tiếp.</p>
      <p>Sau bất kì cách sửa nào, hãy <b>xác minh</b>: các ứng dụng phản hồi bình thường, và truy cập được Internet cùng các tài nguyên mạng.</p>
    `,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: "Lưu trữ, tín hiệu, nhiệt",
  },
  {
    kicker: '1.2', title: "Kết nối vào mạng không dây", sub: "bộ điều hợp, SSID, mật khẩu, kiểm tra",
    body: `
      <p class="lede">Bốn bước đưa một thiết bị vào mạng không dây, và bước cuối là một lần kiểm tra.</p>
      <p><b>1. Bật chế độ không dây.</b> Bật Wi-Fi, hoặc đảm bảo bộ điều hợp không dây đang hoạt động.</p>
      <p><b>2. Tìm mạng.</b> Bạn cần tên của nó, tức <b>mã định danh tập dịch vụ (SSID)</b>, và mật khẩu nếu có. Các mạng khả dụng được liệt kê trong phần cài đặt mạng của thiết bị, thường mở từ khu vực thông báo hoặc menu cài đặt. Chỉ kết nối vào các mạng <b>đáng tin cậy</b>: mạng lạ hoặc không được bảo vệ có thể cho phép người khác truy cập dữ liệu hoặc thiết bị của bạn.</p>
      <p><b>3. Kết nối.</b> Chọn SSID trong danh sách. Nếu mạng được bảo vệ, thiết bị sẽ hỏi mật khẩu. Mật khẩu <b>phân biệt chữ hoa chữ thường</b>: trong hình, “${M.WRONG}” bị từ chối còn “${M.PASS}” được chấp nhận.</p>
      <p><b>4. Xác minh.</b> Kiểm tra biểu tượng mạng xem có lỗi không, và xác nhận rằng bạn truy cập được Internet và các tài nguyên mạng.</p>
    `,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: "Kết nối vào HomeNet",
  },
  {
    kicker: '1.2', title: "Tốc độ cho tác vụ", sub: "băng thông, cường độ tín hiệu, hiệu năng thiết bị",
    body: `
      <p class="lede">Làm việc, xem trực tuyến và chơi game đòi hỏi những thứ khác nhau ở thiết bị và mạng. Người dùng có thể làm một số việc để cải thiện cả ba yếu tố giới hạn họ.</p>
      <p><b>Băng thông</b> là lượng dữ liệu có thể đi qua một mạng trong một khoảng thời gian; nó quyết định kết nối nhanh đến đâu. Người dùng có thể giải phóng băng thông bằng cách <b>ngắt kết nối các thiết bị khác</b> và <b>tạm dừng các bản cập nhật hoặc tải xuống lớn</b>. Trong hình (giả định, và đơn giản hóa thành chia đều), một kết nối ${M.LINK} Mbps được ${M.SHARE_DEV.length} thiết bị dùng chung thì mỗi thiết bị được ${M.SHARE_ALL} Mbps; khi bản cập nhật bị tạm dừng và điện thoại tắt, máy tính xách tay được ${M.SHARE_FEW} Mbps.</p>
      <p><b>Cường độ kết nối</b> quyết định độ tin cậy: tín hiệu thấp gây độ trễ. Hãy cải thiện bằng cách lại gần bộ định tuyến hoặc điểm truy cập không dây hơn, giảm nhiễu từ các vật cản đặc như tường, hoặc chuyển sang kết nối <b>Ethernet có dây</b> khi có sẵn.</p>
      <p><b>Khả năng xử lý và lưu trữ của thiết bị</b> quan trọng trong các tác vụ dùng nhiều tài nguyên. Hãy cải thiện bằng cách đóng các ứng dụng và thẻ trình duyệt không dùng, và xóa các tệp, ứng dụng không dùng hoặc tạm thời.</p>
    `,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: "Một kết nối, dùng chung",
  },
  {
    kicker: '1.3', title: "Một cuộc tấn công gây thiệt hại gì", sub: "dữ liệu, tiền bạc, danh tiếng, chính thiết bị",
    body: `
      <p class="lede">Các cuộc tấn công kĩ thuật số và vật lý nhắm đến một mục tiêu: <b>truy cập trái phép</b> vào tài khoản, dữ liệu hoặc thiết bị.</p>
      <p>Truy cập trái phép có thể làm lộ thông tin nhạy cảm hoặc thông tin cá nhân: hồ sơ tài chính, dữ liệu sức khỏe và <b>thông tin nhận dạng cá nhân (PII)</b>. Dữ liệu bị lộ có thể bị rò rỉ hoặc bị bán.</p>
      <p>Thông tin từ các tài khoản bị xâm phạm hoặc thông tin đăng nhập bị lộ có thể bị dùng để thực hiện <b>gian lận</b>, mua hàng hoặc xin vay tiền. Nạn nhân có thể bị tổn hại điểm tín dụng, gánh khoản nợ không phải của mình, hoặc bị lạm dụng danh tính trong thời gian dài.</p>
      <p>Đối với một <b>doanh nghiệp hoặc tổ chức nhỏ</b>, truy cập trái phép có thể làm tổn hại danh tiếng và làm gián đoạn hoạt động. Thông tin khách hàng bị rò rỉ, những tin nhắn thiếu chuyên nghiệp gửi từ tài khoản của họ, hoặc dịch vụ bị gián đoạn dẫn đến mất lòng tin, tiếng xấu và mất khách hàng.</p>
      <p><b>Phần mềm độc hại</b> có thể khiến thiết bị hoạt động bất thường, chạy chậm, bị lỗi hoặc không dùng được. Nó có thể cho kẻ tấn công truy cập các tệp, theo dõi hoạt động hoặc điều khiển thiết bị từ xa. Một thiết bị bị nhiễm cũng có thể lây phần mềm độc hại sang các hệ thống khác, như trong hình.</p>
    `,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: "Dữ liệu bị lấy ra, phần mềm độc hại đi vào",
  },
  {
    kicker: '1.3', title: "Các biện pháp kiểm soát bảo mật", sub: "một biện pháp cho mỗi lỗ hổng",
    body: `
      <p class="lede"><b>Các biện pháp kiểm soát bảo mật</b> được áp dụng để giảm thiểu các lỗ hổng. Chọn một biện pháp nghĩa là phải biết lỗ hổng cụ thể của thiết bị và nó có thể dẫn đến điều gì.</p>
      ${tbl(['vulnerability', 'controls'], [
        ["xác thực yếu", "mật khẩu mạnh, khó đoán hơn; <b>xác thực đa yếu tố (MFA)</b>, thêm các lớp bảo vệ ngoài mật khẩu; <b>sinh trắc học</b>, như quét vân tay và nhận diện khuôn mặt, dùng các đặc điểm cơ thể riêng biệt"],
        ['phishing', "lọc email để chặn các thư độc hại; huấn luyện người dùng phát hiện và báo cáo email lừa đảo"],
        ["nhìn trộm qua vai", "tấm chắn quyền riêng tư làm màn hình chỉ nhìn thấy được từ ngay phía trước; đặt màn hình tránh xa những nơi đông người qua lại"],
        ['malware', "phần mềm diệt virus và chống phần mềm độc hại, được cài đặt và cập nhật thường xuyên; hệ điều hành và ứng dụng luôn được cập nhật để vá các lỗ hổng đã biết"],
      ])}
      <p><b>Lừa đảo (phishing)</b> là việc đối thủ gửi những thông tin liên lạc đánh lừa, như email giả mạo, trang web giả hoặc tin nhắn khẩn cấp, để lừa người dùng tiết lộ thông tin đăng nhập hoặc tải phần mềm độc hại.</p>
      <p><b>Nhìn trộm qua vai</b> là việc ai đó không được phép quan sát hoặc ghi lại màn hình hay bàn phím của người dùng để thu thập thông tin.</p>
      <p>Trong hình, khi không có biện pháp kiểm soát thì mọi mối đe dọa đều tới được máy tính xách tay. Khi mỗi mối đe dọa có một biện pháp tương ứng, từng mối đe dọa đều bị chặn.</p>
    `,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: "Bốn mối đe dọa, bốn biện pháp kiểm soát",
  },
  {
    kicker: '1.4', title: "Mật khẩu mạnh", sub: "độ phức tạp và độ dài",
    body: `
      <p class="lede">Một mật khẩu <b>phức tạp</b> dùng ít nhất một ký tự từ mỗi trong bốn bộ ký tự thường được yêu cầu: chữ hoa (A–Z, ${M.SETS.upper.length}), chữ thường (a–z, ${M.SETS.lower.length}), chữ số (0–9, ${M.SETS.digit.length}) và ký tự đặc biệt (<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>, ${M.SETS.special.length}).</p>
      <p>Mật khẩu có ký tự từ mọi bộ khó đoán hơn nhiều so với mật khẩu chỉ từ một hoặc hai bộ. <b>Độ dài tối thiểu</b> nghĩa là mọi mật khẩu có ít nhất một số ký tự nhất định. Mật khẩu càng dài và càng phức tạp thì một công cụ tự động càng mất nhiều thời gian để tìm ra nó.</p>
      <p>Hình này đếm điều đó. Một mật khẩu có độ dài <i>n</i> lấy từ <i>s</i> ký tự có thể có <i>s</i><sup><i>n</i></sup> tổ hợp. Với một công cụ giả định thử ${sci(M.RATE)} lần đoán mỗi giây, trường hợp xấu nhất là:</p>
      ${tbl(['password', 'length', 'combinations', "trường hợp xấu nhất"], pwRows)}
      <p>Thêm một quy tắc nữa: mật khẩu mạnh không chứa <b>những từ phổ biến hoặc dễ đoán</b> hay thông tin cá nhân như ngày sinh, tên thú cưng hoặc tên người dùng. “sunshine” là một từ phổ biến, nên công cụ đoán theo danh sách từ tìm ra nó ngay lập tức, rất lâu trước mức ${span(M.worst('sunshine'))} mà các chữ cái của nó cho phép.</p>
    `,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: "Số tổ hợp, theo mật khẩu",
  },
  {
    kicker: '1.4', title: "Khóa tài khoản và cụm từ mật khẩu", sub: "làm chậm kẻ đoán mật khẩu",
    body: `
      <p class="lede"><b>Khoảng thời gian khóa</b> sau một số lần đăng nhập không hợp lệ ngăn đối thủ đoán mật khẩu liên tục.</p>
      <p>Nhiều tổ chức khóa tài khoản sau ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} lần thử không hợp lệ. Thời gian khóa thay đổi tùy nơi. Trong hình (giả định), tài khoản bị khóa sau ${L.after} lần sai trong ${L.minutes} phút, nên kẻ đoán mật khẩu nhiều nhất chỉ được ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} lần đoán mỗi ngày. Thử hết ${M.PIN.toLocaleString('en-US')} mã PIN bốn chữ số sẽ mất tới ${(M.PIN / M.PER_DAY).toFixed(1)} ngày, thay vì vài giây.</p>
      <p>Công cụ trong hình thử các mật khẩu phổ biến và chính tên của người dùng trước, đó là lý do mật khẩu không được chứa chúng.</p>
      <p><b>Cụm từ mật khẩu</b> là một dãy từ, hoặc một câu, dễ nhớ với người dùng nhưng khó đoán với đối thủ, chẳng hạn “${M.PWS[M.PWS.length - 1]}”. Cụm từ mật khẩu thường dài hơn mật khẩu, làm tăng tổng số tổ hợp có thể có và khiến chúng chống chịu tốt hơn trước các cuộc tấn công tự động (hàng cuối của bảng ở trang trước).</p>
    `,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: "Bị khóa sau năm lần sai",
  },
  {
    kicker: '1.4', title: "Thói quen an toàn trên mọi tài khoản", sub: "lừa đảo, mạng, cập nhật, dùng lại, mặc định, cài đặt",
    body: `
      <p class="lede">Những thói quen ở cấp thiết bị và tài khoản giúp ngăn lừa đảo, lộ thông tin đăng nhập và mất dữ liệu.</p>
      <p><b>Lừa đảo (phishing).</b> Xác minh nguồn của tin nhắn và cẩn thận với email hay tin nhắn, đặc biệt là những tin yêu cầu thông tin nhạy cảm: kiểm tra địa chỉ email của người gửi, <b>rê chuột lên liên kết</b> để xem nó dẫn đến đâu trước khi nhấp, và liên hệ trực tiếp với các tổ chức qua trang web hoặc số điện thoại chính thức của họ.</p>
      <p><b>Mạng không đáng tin cậy.</b> Dùng kết nối an toàn cho dữ liệu nhạy cảm: kết nối qua các mạng an toàn như <b>mạng riêng ảo (VPN)</b>, tránh các mạng công cộng lạ, và đảm bảo các trang web dùng <b>HTTPS</b>, giao thức mã hóa lưu lượng.</p>
      <p><b>Cập nhật.</b> Luôn cập nhật phần mềm (ứng dụng và hệ điều hành) và <b>firmware</b> (phần mềm nhúng điều khiển các thành phần phần cứng), và bật cập nhật tự động, để các lỗ hổng đã biết được vá.</p>
      <p><b>Dùng lại mật khẩu.</b> Dùng mật khẩu mạnh, <b>riêng cho từng tài khoản</b>, để một bộ thông tin đăng nhập bị lộ không mở được thứ gì khác. Trong hình, trang web game bị xâm phạm: nếu dùng cùng một mật khẩu ở mọi nơi, mật khẩu bị lộ của nó cũng mở được email và cả ngân hàng.</p>
      <p><b>Mặc định.</b> Đổi tên người dùng và mật khẩu mặc định trong lúc thiết lập, nhất là trên bộ định tuyến và camera. Các thiết bị Internet vạn vật (IoT), như loa thông minh và bộ điều nhiệt, thường được xuất xưởng với cài đặt mặc định không an toàn.</p>
      <p><b>Cài đặt.</b> Bật MFA; bật khóa màn hình với mã PIN, mật khẩu hoặc sinh trắc học mạnh; tắt tự động kết nối vào mạng không dây mở hoặc công cộng; tắt quyền của ứng dụng khi không dùng.</p>
    `,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: "Một vụ xâm phạm, ba tài khoản",
  },
  {
    kicker: '1.4', title: "Bảo mật một mạng không dây", sub: "mã hóa, WPS, SSID, mật khẩu",
    body: `
      <p class="lede">Mạng không dây rất tiện, nhưng bất kì ai trong tầm phủ sóng đều có thể thử tham gia hoặc bắt giữ những gì chúng truyền đi: truy cập trái phép và chặn bắt dữ liệu.</p>
      <p><b>Mã hóa</b> dữ liệu trước khi gửi khiến dữ liệu bị bắt giữ khó đọc hơn nhiều với đối thủ. Hãy cấu hình bộ định tuyến hoặc điểm truy cập không dây ở <b>mức mã hóa cao nhất hiện có</b>:</p>
      ${tbl(["chế độ bảo mật", "có nên dùng?"], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? "<b>khuyến nghị</b>" : "yêu cầu tối thiểu") : "không: không an toàn"]))}
      <p><b>Wi-Fi Protected Setup (WPS)</b> nên được tắt.</p>
      <p>Một <b>SSID riêng</b> và xác thực mạnh ngăn người dùng trái phép xâm nhập bằng cách chiếm mật khẩu, và một mạng có mật khẩu bảo vệ nên có mật khẩu <b>dài, phức tạp và riêng biệt</b>.</p>
      <p>Trong hình, một kẻ nghe lén bắt một bản sao của cùng lưu lượng ở lần lượt từng chế độ. Khi không mã hóa, hoặc với WEP hay WPA, thông tin đăng nhập bên trong đọc được; với WPA2 hoặc WPA3 thì bản sao chỉ là nhiễu.</p>
    `,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: "Được mã hóa, hoặc không",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: "Thiết bị gặp sự cố: ứng dụng phản hồi chậm và video cứ bị đứng hình.", facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : "đang phát mượt"]] },
  ap0: { text: "Điểm truy cập không dây mà máy tính xách tay kết nối qua. Ở đây tín hiệu của nó ổn: 3 trên 4 vạch.", facts: () => [['Wi-Fi', `${M.G0.bars} trên 4 vạch`]] },
  gauges0: { text: `Các chỉ số chẩn đoán, kiểm tra từng cái một. CPU và RAM là cao khi duy trì trên ${H}; dung lượng lưu trữ là thấp khi còn trống dưới ${M.LOW_STORE}%.`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ["dung lượng trống", `${M.G0.free}%`]]; } },
  steps: { text: "Sửa nhanh trước; sau đó thu thập thông tin, lập giả thuyết về nguyên nhân có khả năng nhất, xếp hạng các giải pháp, thực hiện một giải pháp, xác minh.", facts: () => [['steps', M.STEPS.length - 1], ["trước chúng", "sửa nhanh"]] },
  case: { text: "Một trường hợp được xử lý qua quy trình: một video cứ bị đứng hình. Nó có hai nguyên nhân.", facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ["ghi chú cuối", M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: "Ghi chép: mọi bước đã làm và kết quả của nó, để giải pháp tiếp theo bắt đầu từ những gì đã biết.", facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: "Nếu xác minh không đạt: có thể có nhiều hơn một vấn đề, hoặc nguyên nhân đã bị xác định sai. Hãy thực hiện giải pháp tiếp theo và xác minh lại.", facts: () => [["nguyên nhân thứ hai", "một bản cập nhật lớn trên thiết bị khác"]] },
  log: { text: "Dữ liệu chẩn đoán: thông báo lỗi và các chỉ số, đầu vào mà công cụ AI dùng để làm việc.", facts: () => [["dung lượng trống", `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: "Công cụ AI gợi ý một nguyên nhân có khả năng và một giải pháp từ dữ liệu chẩn đoán. Nó hỗ trợ; nó không quyết định.", facts: () => [["nguyên nhân được gợi ý", "thiếu dung lượng lưu trữ"]] },
  human: { text: "Phán đoán của con người: cách sửa được gợi ý được áp dụng và kiểm tra thủ công trước khi đóng trường hợp.", facts: () => [["dung lượng trống sau đó", `${r0(M.AFTER_PCT)}%`], ['verified', "bởi một người"]] },
  procs: { text: "Trình quản lý tác vụ liệt kê mọi tiến trình đang chạy cùng mức CPU và RAM nó dùng. Chọn một tiến trình và kết thúc tác vụ.", facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? "không phản hồi" : 'ended']]; } },
  cpu: { text: `Mức dùng CPU: duy trì trên ${H} thì bộ xử lý bị quá tải. Cách sửa: kết thúc các tác vụ dùng nhiều tài nguyên hoặc không phản hồi.`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `Mức dùng RAM: duy trì trên ${H} thì còn rất ít bộ nhớ ngắn hạn. Cách sửa: xóa các tệp tạm; lắp thêm RAM nếu sự cố vẫn còn.`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}% trên ${M.RAM_GB} GB`]] },
  storage: { text: `Dung lượng trống dưới ${M.LOW_STORE}%: truy cập tệp chậm, ứng dụng chạy kém. Cách sửa: xóa các tệp tạm và không dùng, chuyển tệp sang bộ nhớ ngoài hoặc đám mây, thêm dung lượng lưu trữ.`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: "Cường độ tín hiệu giảm theo khoảng cách và khi có tường chắn. Cách sửa: lại gần điểm truy cập hơn, hoặc kiểm tra tên mạng và mật khẩu.", facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m (giả định)`], ['bars', `${m.bars} trên 4`]]; } },
  heat: { text: "Quá nóng: thiết bị chạy chậm lại hoặc tắt để tự bảo vệ. Cách sửa: thông gió, kết thúc các tác vụ dùng nhiều tài nguyên, đặt ở nơi mát hơn.", facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: "Điểm truy cập phát SSID, tên của mạng, để các thiết bị tìm thấy.", facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: "Các mạng khả dụng, trong phần cài đặt mạng. Chọn một mạng đáng tin cậy; tránh các mạng lạ hoặc mạng mở.", facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: "Máy tính xách tay: bộ điều hợp không dây bật, đã chọn SSID, nhập mật khẩu chính xác (phân biệt chữ hoa chữ thường), kết nối đã được xác minh.", facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? "đã kết nối, đã xác minh" : j.wrong > 0.5 ? "sai mật khẩu" : j.on > 0.5 ? "Wi-Fi bật" : "Wi-Fi tắt"]]; } },
  router1: { text: `Bộ định tuyến gia đình và kết nối ${M.LINK} Mbps của nó (giả định): băng thông mà mọi thiết bị dùng chung.`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: "Mỗi thiết bị đang hoạt động chiếm một phần băng thông. Ít thiết bị hơn và không có tải xuống lớn thì còn nhiều hơn cho tác vụ quan trọng.", facts: s => { const n = M.shareAt(at(s, 'share')).n; return [["thiết bị đang hoạt động", r0(n)], ["phần của máy tính xách tay", `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: "Các nhu cầu khác: một máy chơi game đang tải bản cập nhật lớn và một điện thoại hiện chưa cần mạng.", facts: () => [['fix', "tạm dừng bản cập nhật, ngắt kết nối điện thoại"]] },
  victim: { text: "Thiết bị và dữ liệu trên đó: tài khoản, tệp và thông tin cá nhân.", facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: "Các bản sao của dữ liệu bị lộ, bị rò rỉ hoặc bị bán, rồi bị dùng để gian lận, mua hàng hoặc vay tiền mang tên nạn nhân.", facts: () => [['harm', "tổn hại tín dụng, nợ, lạm dụng danh tính"]] },
  attacker: { text: "Một đối thủ có quyền truy cập trái phép, giành được bằng cách kĩ thuật số hoặc vật lý.", facts: () => [['goal', "tài khoản, dữ liệu, thiết bị"]] },
  malware: { text: "Phần mềm độc hại: hành vi bất thường, chạy chậm, bị lỗi; truy cập tệp, theo dõi, điều khiển từ xa; lây sang các hệ thống khác.", facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? "thêm hai thiết bị nữa" : "chưa"]] },
  threats: { text: "Bốn mối đe dọa phổ biến đối với một thiết bị.", facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: "Một biện pháp kiểm soát bảo mật cho mỗi lỗ hổng: được chọn nhờ biết lỗ hổng là gì và nó có thể dẫn đến điều gì.", facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: "Thiết bị mà các biện pháp kiểm soát bảo vệ.", facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? "tại chỗ" : 'none']] },
  charsets: { text: "Bốn bộ ký tự: một mật khẩu phức tạp có ít nhất một ký tự từ mỗi bộ.", facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: "Số tổ hợp: số ký tự có thể dùng, lũy thừa theo độ dài. Lũy thừa của mười: mỗi bước sang phải trên lưới gấp 10¹⁰ lần.", facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ["trường hợp xấu nhất", span(M.worst(p))]]; } },
  guesses: { text: "Một công cụ tự động đang đoán: mật khẩu phổ biến và thông tin cá nhân trước.", facts: s => [["số lần đoán trúng", M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `Hệ thống đăng nhập đếm số lần thử không hợp lệ và khóa sau ${L.after} lần.`, facts: s => [["số lần thử không hợp lệ", `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `Khóa tài khoản: không được đoán thêm trong ${L.minutes} phút (giả định), nên tối đa ${M.PER_DAY} lần mỗi ngày.`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : "mở cho các lần thử"]] },
  accounts: { text: "Ba tài khoản. Nếu dùng một mật khẩu cho tất cả, một tài khoản bị xâm phạm là cả ba bị xâm phạm; nếu dùng mật khẩu riêng thì nó dừng lại ở một tài khoản.", facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : "giống nhau ở cả ba"]] },
  leak: { text: "Mật khẩu bị lộ từ trang web bị xâm phạm, được đối thủ thử trên các tài khoản khác của người dùng.", facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? "chỉ trang web game" : "cả ba tài khoản"]] },
  air: { text: "Lưu lượng không dây truyền qua không khí: bất kì ai trong tầm phủ sóng đều có thể bắt một bản sao.", facts: () => [['between', "điểm truy cập và máy tính xách tay"]] },
  snoop: { text: "Bản sao của kẻ nghe lén: đọc được khi mạng mở hoặc dùng WEP hay WPA, chỉ là nhiễu khi dùng WPA2 hoặc WPA3.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: "Cài đặt bảo mật không dây của bộ định tuyến: mã hóa cao nhất hiện có (WPA3; tối thiểu WPA2), tắt WPS, SSID riêng, mật khẩu dài và phức tạp.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};
