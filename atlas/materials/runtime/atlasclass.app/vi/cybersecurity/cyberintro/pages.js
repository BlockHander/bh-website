// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Nhập môn an ninh", sub: "kỹ nghệ xã hội, mật khẩu, Wi-Fi công cộng và AI",
    body: `
      <p class="lede">Kẻ tấn công hiếm khi phá hệ thống trực diện. Nó tìm đường vào dễ nhất: một người có thể bị thuyết phục hành động, một mật khẩu có thể bị đoán, một mạng có thể bị làm giả.</p>
      <p>Hình chạy ba hướng như vậy nhằm vào một mục tiêu, lần lượt từng hướng. Một <b>thông điệp</b> được tạo ra để mục tiêu nhấp vào (kỹ nghệ xã hội); một chuỗi <b>lần đoán</b> mật khẩu yếu (xác thực yếu); và một <b>mạng Wi-Fi giả</b> có tên gần giống quán cà phê, chuyển lưu lượng của mục tiêu cho kẻ tấn công (Wi-Fi công cộng).</p>
      <p>Chương này là Đơn vị 1 của AP An ninh mạng, khoảng ${M.PERIODS} tiết học trong khung chương trình của môn. Nó bao gồm kỹ nghệ xã hội (1.1), dấu hiệu của tấn công mật khẩu và xác thực mạnh hơn (1.2), kẻ tấn công và các cuộc tấn công vào mạng công cộng (1.3), cách kẻ tấn công dùng AI (1.4), và cách bên phòng thủ dùng nó (1.5).</p>
      <p>Đơn vị này mở đầu ba kĩ năng của môn: giải thích một lỗ hổng tạo ra <b>rủi ro</b> thế nào, tìm cách <b>giảm thiểu</b> nó, và <b>phát hiện</b> tấn công từ các dấu hiệu hoạt động đáng ngờ trong nhật ký, gọi là <b>chỉ báo bị xâm phạm</b> (IoC). Kỳ thi tính trọng số theo kĩ năng chứ không theo đơn vị: ${lst(M.SKILLS)} mỗi phần chiếm ${M.SKILL_W} phần trắc nghiệm.</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "Ba hướng tấn công",
  },
  {
    kicker: '1.1', title: "Kỹ nghệ xã hội", sub: "thao túng con người, không phải máy móc",
    body: `
      <p class="lede">Các cuộc tấn công <b>kỹ nghệ xã hội</b> dùng chiến thuật tâm lí để thao túng người dùng khiến họ tiết lộ thông tin nhạy cảm, tải về tệp độc hại hoặc nhấp vào liên kết độc hại.</p>
      <p>Khiến mục tiêu tiết lộ thông tin gọi là <b>khai thác thông tin</b> (elicitation). Hai hành động còn lại trao cho kẻ tấn công đường vào thiết bị của mục tiêu hoặc tới một trang nơi mục tiêu gõ mật khẩu.</p>
      <p>Kỹ nghệ xã hội có thể thực hiện trực tiếp, nhưng thường được thực hiện qua <b>email</b>, <b>tin nhắn</b> hoặc <b>tin nhắn mạng xã hội</b>. Hình gửi một thông điệp xuống mỗi kênh và cho thấy hành động nó nhắm tới: qua ${M.CHANNELS[0][1]}, ${M.ACTIONS[0]}; qua ${M.CHANNELS[1][1]}, ${M.ACTIONS[1]}; qua ${M.CHANNELS[2][1]}, ${M.ACTIONS[2]}.</p>
      <p>Không cần lỗ hổng kỹ thuật nào: cuộc tấn công thành công nếu mục tiêu làm theo điều thông điệp yêu cầu. Vì vậy phòng thủ bắt đầu từ việc nhận ra thông điệp.</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "Ba kênh, ba hành động",
  },
  {
    kicker: '1.1', title: "Đe dọa và thúc ép", sub: "vì sao người ta hành động trước khi nghĩ",
    body: `
      <p class="lede">Kẻ tấn công thường dùng hai chiến thuật tâm lí. <b>Đe dọa</b> là dọa mục tiêu bằng hậu quả xấu nếu không làm theo. <b>Thúc ép</b> là tạo ra lý do để mục tiêu phải hành động nhanh.</p>
      <p>Cả hai dựa trên những nguyên lí tâm lí phổ biến. Đe dọa tận dụng sự né tránh hậu quả xấu một cách tự nhiên của con người: bằng cách hướng sự chú ý vào chúng, kẻ tấn công dùng <b>nỗi sợ</b> để thúc mục tiêu hành động. Thúc ép tận dụng phản ứng tự nhiên là hành động nhanh trước nhu cầu gấp: mục tiêu cảm thấy bị ép phải trả lời sẽ <b>không dành thời gian</b> cân nhắc hành động đó có hợp lí hay an toàn không.</p>
      <p>Hình lần lượt làm sáng các dấu hiệu của một email lừa đảo giả định:</p>
      ${pre(M.EMAIL)}
      <p>Thúc ép: “trong vòng ${M.DEADLINE_H} giờ”, ở tiêu đề và lặp lại trong nội dung. Đe dọa: tài khoản bị “xóa vĩnh viễn”, các tệp “mất”. Và hai chỉ báo nữa: tên miền người gửi <code>papertrai1-support.example</code> bắt chước <code>papertrail.example</code> thật bằng số một thay cho chữ l, và liên kết dẫn tới tên miền giả mạo đó.</p>
      <p>Cách phản ứng an toàn là chậm lại: đừng dùng liên kết trong thông điệp; hãy tự vào trang hoặc ứng dụng thật để kiểm tra.</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "Các dấu hiệu của một email lừa đảo",
  },
  {
    kicker: '1.1', title: "Nạn nhân mất gì", sub: "thông tin, mã và quyền kiểm soát thiết bị",
    body: `
      <p class="lede">Thiệt hại của một cuộc tấn công kỹ nghệ xã hội phụ thuộc vào điều nạn nhân trao đi.</p>
      <p><b>Thông tin cá nhân</b> có thể dẫn đến mạo danh: họ tên, số điện thoại, địa chỉ, nơi làm việc, tên thú cưng, ngày sinh. Đây cũng chính là những dữ kiện mà nhiều trang web dùng làm <b>câu hỏi bảo mật</b> để xác minh danh tính. Trong hình, ${M.INFO.map(([k]) => k).join(', ')} của nạn nhân đến tay kẻ tấn công, kẻ này trả lời “${M.CHALLENGE.q}” bằng “${M.CHALLENGE.a}”.</p>
      <p><b>Thông tin bảo mật</b> như <b>mật khẩu dùng một lần</b> (OTP) hoặc mã đăng nhập. Có mã ${M.OTP}, kẻ tấn công có thể đăng nhập vào một dịch vụ <b>với tư cách nạn nhân</b>.</p>
      <p><b>Mã độc.</b> Một lượt tải về hoặc một cú nhấp có thể cài mã độc lên thiết bị, đánh cắp thông tin từ trình duyệt web (ở đây là ${lst(M.STOLEN)}), hoặc dẫn nạn nhân tới một trang web nơi thông tin đăng nhập bị thu lại.</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "Thông tin, một mã, mã độc",
  },
  {
    kicker: '1.2', title: "Dấu hiệu của tấn công mật khẩu", sub: "đọc nhật ký đăng nhập của một tài khoản",
    body: `
      <p class="lede">Trong một <b>cuộc tấn công mật khẩu trực tuyến</b>, kẻ tấn công thử đăng nhập vào một thiết bị hoặc dịch vụ bằng mật khẩu thông dụng, mẫu mật khẩu thông dụng hoặc mật khẩu bị đánh cắp.</p>
      <p>Dấu hiệu của nó, trong nhật ký đăng nhập: <b>nhiều lần thất bại trong thời gian ngắn</b>, đăng nhập vào <b>giờ bất thường</b>, và các lần thử từ <b>thiết bị lạ</b>.</p>
      <p>Hoạt động của một tài khoản giả định:</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>Chủ tài khoản đăng nhập từ một laptop quen thuộc lúc ${M.HOME.ip}, vào cuối tuần và buổi tối (màu xanh trên đồ thị). Rồi, sáng sớm thứ Ba, ${M.failsFrom(M.ATTACK.ip)} lần thử thất bại đến từ một thiết bị lạ ở ${M.ATTACK.ip}, cách nhau ${M.ATTACK.every} giây, ${M.BURST_S} giây từ lần đầu đến lần cuối: mọi dấu hiệu cùng lúc (màu đỏ). Lần thành công sau đó là dòng tệ nhất trong nhật ký: cuộc tấn công đã thành công, và tài khoản không còn chỉ của chủ nữa.</p>
      <p>Một loạt đều đặn như vậy là của một đoạn script, không phải người gõ. Đếm số lần thất bại theo địa chỉ IP và theo phút là cách bên phòng thủ phát hiện ra nó.</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "Hàng loạt lần đăng nhập thất bại",
  },
  {
    kicker: '1.2', title: "Xác thực yếu", sub: "các mẫu mật khẩu, và từ điển dựng từ đời sống",
    body: `
      <p class="lede">Nhiều người đặt mật khẩu theo những mẫu quen thuộc, và kẻ tấn công biết điều đó.</p>
      <p>Các mẫu: bắt đầu bằng một hoặc hai từ, thêm một số có hai chữ số (thường là một năm), và đặt một ký tự đặc biệt ở cuối; có tên người thân hoặc thú cưng; có những ngày có ý nghĩa cá nhân.</p>
      <p>Vì vậy kẻ tấn công dựng một <b>từ điển</b> các mật khẩu có thể có từ thông tin cá nhân thu thập về mục tiêu (sinh nhật, ngày kỷ niệm, tên thú cưng và người thân), và một <b>công cụ tự động</b> lần lượt gửi chúng đi.</p>
      <p>Trong hình, kẻ tấn công biết thú cưng (${M.TARGET.pet}), chị gái (${M.TARGET.sister}) và tháng năm sinh (${M.TARGET.month}/${M.TARGET.born}) của một mục tiêu giả định. ${D()} cho ra ${M.DICT.length} ứng viên. Mật khẩu của mục tiêu, ${M.SECRET}, đi đúng theo mẫu: đó là lần đoán thứ ${M.HIT + 1}.</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "Một từ điển dựng từ thông tin cá nhân",
  },
  {
    kicker: '1.2', title: "Dài, ngẫu nhiên và duy nhất", sub: "mật khẩu mà từ điển không tìm ra",
    body: `
      <p class="lede">Người dùng nên tạo mật khẩu <b>dài</b>, <b>ngẫu nhiên</b> và <b>duy nhất</b>, và tránh tên, ngày tháng hay những từ hoặc số có ý nghĩa cá nhân khác.</p>
      <p>Dài và ngẫu nhiên làm việc đoán trở nên vô vọng. Hình đếm số mật khẩu kẻ tấn công phải thử (thang logarit), ở mức giả định ${M.RATE.toLocaleString('en-US')} lần đoán mỗi giây; trung bình mật khẩu đúng xuất hiện ở nửa đường:</p>
      ${tbl(['password', 'possible', "thời gian trung bình"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>Mẫu mật khẩu bị phá trong ${time(M.avgSeconds(KP))}, và một từ điển các từ của chính mục tiêu còn nhỏ hơn nhiều. Năm từ ngẫu nhiên mất khoảng ${time(M.avgSeconds(KF))}.</p>
      <p><b>Duy nhất</b> quan trọng vì mật khẩu bị đánh cắp sẽ được thử trên các trang khác: mật khẩu dùng lại từ một trang bị lộ thì không còn là đoán nữa.</p>
      <p><b>Trình quản lý mật khẩu</b> có thể tạo và lưu mật khẩu mạnh (như 16 ký tự ngẫu nhiên), hoặc người dùng có thể tạo <b>cụm mật khẩu</b> dài, duy nhất cho các tài khoản của mình.</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "Phải thử bao nhiêu mật khẩu",
  },
  {
    kicker: '1.2', title: "Xác thực đa yếu tố", sub: "chỉ mật khẩu thôi là chưa đủ",
    body: `
      <p class="lede">Khi có thể, người dùng nên bật <b>xác thực đa yếu tố</b> (MFA), yêu cầu thêm bằng chứng danh tính, chẳng hạn một mã dùng một lần, ngoài mật khẩu.</p>
      <p>MFA là một lớp bảo vệ bổ sung: một mật khẩu bị đoán, bị lừa lấy hoặc bị đánh cắp một mình không còn mở được tài khoản.</p>
      <p>Hình chạy một biểu mẫu đăng nhập hai lần. Kẻ tấn công có mật khẩu bị đánh cắp qua được bước đầu, rồi bị hỏi mã gửi tới điện thoại của chủ tài khoản, thứ nó không có: bị từ chối. Chủ tài khoản gõ cùng mật khẩu, rồi mã (${M.MFA_CODE}, giả định) từ điện thoại: đăng nhập được.</p>
      <p>MFA là một lý do các cuộc tấn công ở bài 1.1 đòi mã dùng một lần. Nạn nhân đọc mã cho kẻ tấn công cũng là trao luôn yếu tố thứ hai: một dịch vụ thật không bao giờ hỏi mã đó.</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "Một mật khẩu bị đánh cắp, rồi một mã",
  },
  {
    kicker: '1.3', title: "Kẻ tấn công", sub: "kĩ năng và động cơ",
    body: `
      <p class="lede">Kẻ tấn công có thể được phân loại theo <b>mức kĩ năng</b>.</p>
      <p><b>Kẻ tấn công kĩ năng thấp</b> dựa vào các công cụ mạng độc hại do người khác tạo ra mà có thể mua trực tuyến. Các công cụ chúng dùng khai thác <b>lỗ hổng đã biết</b>.</p>
      <p><b>Kẻ tấn công kĩ năng cao</b> có thể tạo công cụ mạng độc hại mới hoặc sửa công cụ sẵn có để thích ứng với các kỹ thuật và công cụ phòng thủ mới. Chúng cũng có thể phát hiện những lỗ hổng chưa được ghi nhận, gọi là <b>zero day</b>.</p>
      <p>Trong hình, kẻ tấn công kĩ năng thấp mua một công cụ và dùng nó vào một trong ${M.KNOWN_VULNS} lỗ hổng đã biết của hệ thống; kẻ tấn công kĩ năng cao tự chế tạo một công cụ và tìm ra một lỗ hổng chưa ai liệt kê.</p>
      <p>Kẻ tấn công cũng có nhiều <b>động cơ</b> khác nhau: ${lst(M.MOTIVES)}. Biết kẻ tấn công là ai, và vì sao, giúp bên phòng thủ biết chúng có thể nhắm vào đâu và mạnh tay đến mức nào.</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "Kĩ năng thấp và kĩ năng cao",
  },
  {
    kicker: '1.3', title: "Evil twin", sub: "một mạng không dây giả dạng",
    body: `
      <p class="lede">Trong một cuộc tấn công <b>evil twin</b>, kẻ tấn công dựng điểm truy cập không dây (WAP) của riêng mình với một định danh bộ dịch vụ (SSID), tức tên mạng, giống hoặc trùng với mạng mục tiêu.</p>
      <p>Nạn nhân có thể vô tình chọn và kết nối vào evil twin, cho phép kẻ tấn công thu lưu lượng mạng của họ. Trong hình, mạng của một quán cà phê (giả định) là “${M.SSID.real}”; mạng của kẻ tấn công, đặt bên cạnh, là “${M.SSID.twin}”. Laptop vào mạng giả, và mọi gói tin đi qua tay kẻ tấn công.</p>
      <p>Kẻ tấn công đọc được gì phụ thuộc vào giao thức. Nó <b>không đọc được lưu lượng dùng giao thức mã hóa như HTTPS</b>: các gói tin đó vẫn kín. Còn một <b>truy vấn DNS</b> không mã hóa (laptop hỏi ${M.DNSQ} ở đâu) thì đọc được, và cho biết nạn nhân vào những trang nào.</p>
      <p>Cách phòng thủ: kiểm tra xem tên của bất kỳ mạng không dây nào bạn kết nối có <b>khớp chính xác</b> với tên mạng bạn định vào không. Một mạng giả cũng có thể hiện trang đăng nhập giả (captive portal) hỏi mật khẩu tài khoản; đừng đưa cho nó.</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "Một evil twin",
  },
  {
    kicker: '1.3', title: "Gây nhiễu và war driving", sub: "thêm hai kiểu tấn công không dây",
    body: `
      <p class="lede">Trong một cuộc tấn công <b>gây nhiễu</b> (jamming), kẻ tấn công làm ngập một khu vực bằng tín hiệu điện từ (EM) mạnh cùng dải tần với mạng không dây.</p>
      <p>Tín hiệu gây nhiễu ngăn lưu lượng hợp lệ giữa điểm truy cập (AP) và người dùng của nó. Một cuộc tấn công ngăn người dùng truy cập tài nguyên là tấn công <b>từ chối dịch vụ</b> (DoS). Ở bên trái hình, khi thiết bị gây nhiễu bật, lưu lượng của người dùng dừng lại.</p>
      <p>Trong một cuộc tấn công <b>war driving</b>, kẻ tấn công cố phát hiện các <b>beacon</b> của mạng không dây, tức thông báo mà một điểm truy cập phát ra, trong khi lái xe hoặc đi bộ quanh mục tiêu.</p>
      <p>Một tín hiệu bị phát hiện cho kẻ tấn công biết loại mạng không dây đang dùng (ở đây là “${M.BEACON.ssid}” giả định, ${M.BEACON.security}) và cho thấy tín hiệu lan <b>ra ngoài tòa nhà</b> tới đâu. Ở bên phải, chiếc xe nghe thấy mạng nhân viên trong khoảng ${Math.round(M.HEARD_FRAC * 100)}% vòng chạy của nó, toàn bộ nằm ngoài các bức tường: những nơi kẻ tấn công có thể làm việc mà không cần vào trong.</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "Một thiết bị gây nhiễu; một chiếc xe nghe beacon",
  },
  {
    kicker: '1.3', title: "Bảo vệ dữ liệu trên Wi-Fi công cộng", sub: "mã hóa, và VPN",
    body: `
      <p class="lede">Hầu hết giao thức internet được mã hóa để bảo vệ lưu lượng mạng. Nhưng không phải thứ gì cũng vậy, nên mỗi người có thể cân nhắc <b>độ nhạy cảm của dữ liệu</b> khi chọn có tham gia một mạng Wi-Fi không mã hóa hay không.</p>
      <p>Một số dữ liệu, như <b>truy vấn DNS</b>, có thể bị lộ trên mạng không mã hóa: bất kỳ ai ở gần, hoặc chủ của mạng, đều có thể biết những trang nào đang được truy cập.</p>
      <p>Mỗi người có thể cân nhắc dùng <b>mạng riêng ảo</b> (VPN), mã hóa toàn bộ lưu lượng của họ tới hệ thống của nhà vận hành VPN. Trong hình, lưu lượng chạy bên trong đường hầm qua điểm truy cập của quán cà phê và nhà cung cấp dịch vụ, những bên chỉ thấy dữ liệu đã mã hóa.</p>
      <p>VPN không làm lưu lượng vô hình với mọi người. Nó được giải mã tại máy chủ VPN: <b>nhà cung cấp VPN có thể xem lưu lượng</b>. VPN chuyển niềm tin từ quán cà phê và nhà cung cấp dịch vụ sang nhà vận hành VPN.</p>
      <p>Tóm lại, các thói quen là: chỉ vào mạng có tên khớp chính xác với mạng bạn muốn, ưu tiên kết nối mã hóa như HTTPS, và dùng VPN khi dữ liệu quan trọng.</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Một đường hầm VPN",
  },
  {
    kicker: '1.4', title: "Giọng nói bị AI nhân bản", sub: "mạo danh, và một bí mật chung",
    body: `
      <p class="lede">Kẻ tấn công có thể dùng các công cụ chạy bằng AI tận dụng các <b>mẫu giọng nói và hình ảnh</b> có sẵn của một người để tạo ra hình đại diện số của người đó.</p>
      <p>Với công cụ này, kẻ tấn công có thể mạo danh ai đó qua điện thoại hoặc thậm chí trong cuộc gọi video, dẫn đến thiệt hại tài chính hoặc lộ thông tin nhạy cảm hay riêng tư. Khi ngày càng nhiều tổ chức áp dụng <b>xác thực bằng giọng nói</b>, việc mạo danh giọng nói có tác động tiềm tàng lớn hơn.</p>
      <p>Trong hình (giả định), ${M.VOICE_S} giây giọng nói của một thiếu niên, từ ${M.POSTS} video công khai, là đủ để một công cụ nhân bản nó. Giọng nói nhân bản gọi một người thân, hoảng hốt, xin tiền bảo lãnh.</p>
      <p>Cách bảo vệ: thiết lập <b>bí mật chung</b> với bạn bè thân và người thân, một từ hoặc cụm từ bí mật chỉ hai người biết, để xác thực lẫn nhau trong những tình huống hệ trọng. Người thân hỏi từ đó, và bản nhân bản không có câu trả lời.</p>
      <p>Và hãy bật <b>MFA</b>: nếu kẻ tấn công nhân bản giọng nói để vào một hệ thống dùng xác thực bằng giọng nói, việc yêu cầu thêm yếu tố thứ hai vẫn có thể chặn chúng.</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "Một giọng nói nhân bản gọi điện",
  },
  {
    kicker: '1.4', title: "AI tạo sinh trong một cuộc tấn công", sub: "lừa đảo, rò rỉ, đầu độc và do thám",
    body: `
      <p class="lede">Các công cụ AI tạo sinh, như <b>mô hình ngôn ngữ lớn</b> (LLM), giúp kẻ tấn công theo nhiều cách.</p>
      <p><b>Lừa đảo bằng bất kỳ ngôn ngữ nào.</b> Ngôn ngữ thiếu tự nhiên từng là cách nhận ra thư lừa đảo do người không bản ngữ viết. Với một LLM, thông điệp bằng bất kỳ ngôn ngữ đích nào cũng đọc như người bản ngữ viết, nên dấu hiệu đó không còn.</p>
      <p><b>Trích xuất thông tin.</b> Kẻ tấn công có thể tạo các lời nhắc để lấy thông tin bảo mật hoặc nhạy cảm từ một LLM; thông tin có thể đến từ <b>dữ liệu người dùng nhập</b> và từ các tập dữ liệu lớn dùng để huấn luyện mô hình. <b>Đầu độc.</b> Kẻ tấn công có thể đăng hoặc sửa các trang web với thông tin sai để nó lọt vào tập huấn luyện của LLM và mô hình lặp lại điều đó (trong hình là một số đường dây hỗ trợ giả).</p>
      <p><b>Do thám và mã.</b> Công cụ AI có thể quét internet để thu thập những gì mục tiêu đã đăng trên mạng xã hội và các trang web công khai, và công cụ lập trình AI có thể giúp viết mã độc mới, sửa mã ứng dụng để hoạt động độc hại, hoặc tìm lỗ hổng trong các cơ sở mã lớn.</p>
      <p>Cách bảo vệ: đừng nhập dữ liệu cá nhân hay nhạy cảm vào các công cụ AI như chatbot hoặc trợ lý ảo (một số công cụ đưa dữ liệu người dùng nhập ngược lại vào huấn luyện), và đánh giá kết quả của AI cẩn thận, kiểm chứng bằng các nguồn uy tín, ổn định, không dựa trên AI.</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "Một LLM bị dùng chống lại người dùng của nó",
  },
  {
    kicker: '1.5', title: "AI trong phòng thủ, có người rà soát", sub: "cấu hình, mã và quy tắc phát hiện",
    body: `
      <p class="lede">Bên phòng thủ cũng dùng các công cụ chạy bằng AI, và quy tắc luôn như nhau: một người có hiểu biết rà soát đề xuất trước khi dùng.</p>
      <p>Công cụ AI có thể rà soát <b>cấu hình an ninh</b>, như quy tắc tường lửa và kiểm soát truy cập, và đề xuất các lựa chọn an toàn hơn: do một <b>kỹ thuật viên an ninh</b> có hiểu biết kiểm tra. Chúng có thể phân tích <b>mã ứng dụng</b> để nhận ra lỗ hổng và đề xuất cách giảm thiểu: do một <b>lập trình viên</b> có hiểu biết rà soát. Chúng có thể gợi ý <b>quy tắc cho các hệ thống phát hiện tự động</b>: do một <b>kỹ sư phát hiện</b> có hiểu biết rà soát trước khi thêm vào.</p>
      <p>Trong hình (giả định), một công cụ đưa ra ${M.RECS.length} đề xuất:</p>
      ${tbl(['recommendation', "do ai rà soát", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>${M.APPLIED} đề xuất là hợp lí và được đưa vào hệ thống thật. Đề xuất cuối sẽ cắt mọi người dùng khỏi máy chủ tệp, nên kỹ thuật viên bác bỏ nó. Công cụ thì nhanh; người rà soát biết hệ thống dùng để làm gì.</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "Mọi đề xuất đều được rà soát",
  },
  {
    kicker: '1.5', title: "Phát hiện nhanh hơn, chính xác hơn", sub: "hàng triệu sự kiện, vài cảnh báo",
    body: `
      <p class="lede">Trong hàng triệu sự kiện số xảy ra trên một mạng mỗi ngày, một số có thể là kẻ tấn công đang hành động. Con người không thể xem xét kĩ tất cả.</p>
      <p>Một mạng giả định ghi nhật ký ${n0(M.EVENTS)} sự kiện mỗi ngày. Một nhà phân tích xem kĩ mỗi phút một sự kiện thì xử lý được ${M.PER_SHIFT} trong ca ${M.SHIFT_H} giờ: cần ${n0(M.DAYS_ALL)} ca cho các sự kiện của một ngày.</p>
      <p>Công cụ chạy bằng AI có thể được <b>huấn luyện</b> để phân tích nhanh các sự kiện số và tách những sự kiện có khả năng độc hại khỏi những sự kiện vô hại. Nếu công cụ đánh dấu ${(M.FLAG_RATE * 100).toFixed(2)}% trong số đó, tức ${n0(M.FLAGGED)} mỗi ngày: một ca của một nhà phân tích.</p>
      <p>Các công cụ có thể được lập trình để <b>cảnh báo</b> nhân viên an ninh mạng khi phát hiện hoạt động có khả năng độc hại, hoặc thực hiện <b>hành động khắc phục cụ thể</b> tùy loại hoạt động: trong hình là chặn địa chỉ ${M.BLOCKED_IP}.</p>
      <p>Nhờ đó các nhóm phát hiện và ứng phó mối đe dọa bắt được hoạt động độc hại và can thiệp nhanh, ngăn tổn thất, thiệt hại và phá hủy đối với hạ tầng số và dữ liệu.</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "Các sự kiện được lọc thành cảnh báo",
  },
];
function D() { return `${M.D_WORDS.length} từ × ${M.D_NUMS.length} số (${M.D_NUMS.join(', ')}) × ${M.D_SYMS.length} ký hiệu (${M.D_SYMS.join(' ')})`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "Mục tiêu: một người và một laptop. Mỗi hướng đều đi qua con người, một mật khẩu hoặc mạng.", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "Kẻ tấn công: thử con đường vào dễ nhất.", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "Kỹ nghệ xã hội: một thông điệp được thiết kế để mục tiêu nhấp, tải về hoặc tiết lộ.", facts: () => [["chủ đề của đơn vị", '1.1']] },
  login: { text: "Xác thực yếu: một công cụ tự động đoán cho đến khi mật khẩu đúng.", facts: () => [["chủ đề của đơn vị", '1.2']] },
  wifi: { text: "Wi-Fi công cộng: một mạng đặt tên giống quán cà phê, do kẻ tấn công điều hành.", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "Kẻ tấn công tác động lên hành vi của mục tiêu bằng các chiến thuật tâm lí.", facts: () => [['tactics', "đe dọa, thúc ép"]] },
  victim: { text: "Mục tiêu được yêu cầu thực hiện một hành động.", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "Kỹ nghệ xã hội thường diễn ra qua email, tin nhắn hoặc tin nhắn mạng xã hội; cũng có thể trực tiếp.", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "Điều kẻ tấn công muốn: thông tin (khai thác thông tin), một tệp tải về độc hại, hoặc một cú nhấp vào liên kết độc hại.", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "Một email lừa đảo giả định. Dịch vụ và cả hai tên miền đều bịa ra (.example được dành riêng cho ví dụ).", facts: () => [['sender', 'papertrai1-support.example'], ["tên miền thật", 'papertrail.example']] },
  cuetags: { text: "Các chỉ báo: thúc ép và đe dọa (các chiến thuật), một người gửi giả mạo và một liên kết giả mạo.", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "Thúc ép: một lý do để hành động ngay, trước khi dừng lại kiểm tra.", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "Nạn nhân trao đi một thứ: thông tin, một mã, hoặc một cú nhấp chạy mã độc.", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "Kẻ tấn công sau đó hành động như nạn nhân.", facts: () => [["câu trả lời bảo mật", M.CHALLENGE.a], ["mã dùng một lần", M.OTP]] },
  account: { text: "Tài khoản của nạn nhân: câu hỏi bảo mật và mã dùng một lần đứng giữa nó và kẻ tấn công, cho đến khi nạn nhân trao chúng đi.", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "Thứ được trao đi quyết định tác động: mạo danh, đăng nhập với tư cách nạn nhân, hoặc một thiết bị chạy mã độc.", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "Nhật ký đăng nhập của một tài khoản giả định: ngày và giờ, địa chỉ IP, thiết bị, kết quả.", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "Các dấu hiệu của tấn công mật khẩu trực tuyến, cùng lúc: nhiều lần thất bại trong thời gian ngắn, vào giờ bất thường, từ thiết bị lạ.", facts: () => [["Địa chỉ IP", M.ATTACK.ip], ["lần thử thất bại", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "một lần thành công"]] },
  known: { text: "Các lần đăng nhập của chính chủ tài khoản: một laptop quen thuộc, vào buổi tối và cuối tuần.", facts: () => [["Địa chỉ IP", M.HOME.ip], ['device', "một laptop quen thuộc"]] },
  personal: { text: "Thông tin cá nhân thu thập về mục tiêu (giả định).", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "Một mẫu thường gặp: một hoặc hai từ, một số có hai chữ số (thường là một năm), một ký tự đặc biệt ở cuối.", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "Mọi tổ hợp của các từ, số và ký hiệu thông dụng liên quan đến mục tiêu.", facts: () => [['candidates', M.DICT.length], ["mật khẩu đúng", `number ${M.HIT + 1}`]] },
  tool: { text: "Công cụ tự động gửi hết ứng viên này đến ứng viên khác.", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["số lần đoán đến nay", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "Ô đăng nhập của mục tiêu. Nó mở ra với lần đoán khớp.", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `được mở bởi ${M.SECRET}` : 'locked']] },
  kpattern: { text: `Mẫu thông dụng: ${KP.how}.`, facts: () => [['possible', sci(KP.count)], ["thời gian trung bình", time(M.avgSeconds(KP))]] },
  kphrase: { text: `Một cụm mật khẩu gồm năm từ ngẫu nhiên: ${KF.how.replace(/<[^>]+>/g, '')}.`, facts: () => [['possible', sci(KF.count)], ["thời gian trung bình", time(M.avgSeconds(KF))]] },
  krandom: { text: "Mười sáu ký tự ngẫu nhiên, như một trình quản lý mật khẩu sẽ tạo.", facts: () => [['possible', sci(KR.count)], ["thời gian trung bình", time(M.avgSeconds(KR))]] },
  form: { text: "Đăng nhập có MFA: mật khẩu, rồi một mã dùng một lần.", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "đã đăng nhập" : 'denied') : '…']]; } },
  mfaadv: { text: "Kẻ tấn công có mật khẩu bị đánh cắp. Thiếu yếu tố thứ hai, vậy là chưa đủ.", facts: () => [['has', 'password'], ['lacks', "mã"]] },
  owner: { text: "Chủ tài khoản có cả hai yếu tố: mật khẩu và chiếc điện thoại nhận mã.", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "Yếu tố thứ hai: một mã dùng một lần gửi tới điện thoại của chủ tài khoản, bằng chứng danh tính bổ sung.", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "Một hệ thống có các lỗ hổng đã biết, và một lỗ hổng chưa được ghi nhận.", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "Một zero day: lỗ hổng chưa được ghi nhận, do kẻ tấn công kĩ năng cao tìm ra.", facts: () => [['documented', 'no']] },
  lowskill: { text: "Kĩ năng thấp: dựa vào công cụ do người khác tạo, mua trực tuyến, khai thác các lỗ hổng đã biết.", facts: () => [['tool', 'bought'], ['target', "lỗ hổng đã biết"]] },
  highskill: { text: "Kĩ năng cao: tạo hoặc sửa công cụ để thích ứng với các biện pháp phòng thủ mới, và có thể phát hiện zero day.", facts: () => [['tool', "tự chế tạo hoặc sửa"], ['target', "cả zero day"]] },
  twinlaptop: { text: "Laptop của một khách hàng: nó vào mạng được chỉ định, theo tên.", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "Điểm truy cập thật của quán cà phê (giả định).", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "Evil twin: điểm truy cập riêng của kẻ tấn công với SSID tương tự. Mọi thứ gửi qua nó đều có thể bị thu lại.", facts: () => [['SSID', M.SSID.twin], ["khác ở", "một dấu gạch nối"]] },
  internet: { text: "Phần còn lại của Internet: bản sao chuyển tiếp lưu lượng, nên nạn nhân không nhận thấy gì.", facts: () => [] },
  traffic: { text: "Các gói HTTPS vẫn kín: kẻ tấn công không đọc được. Một truy vấn DNS không mã hóa thì đọc được.", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS: không đọc được" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "Một mạng không dây: một điểm truy cập và các thiết bị của người dùng nó.", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "Thiết bị gây nhiễu làm ngập khu vực bằng tín hiệu EM mạnh trong dải tần của mạng: một cuộc tấn công từ chối dịch vụ.", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "Tòa nhà của mục tiêu. Tín hiệu mạng nhân viên của nó lan ra ngoài tường (phần tô bóng).", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "Một người war driving lái xe quanh mục tiêu, lắng nghe beacon.", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "không nghe thấy"], ["phần vòng chạy nghe được", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "Đường đi của lưu lượng bạn tới một trang web: điểm truy cập của quán cà phê, nhà cung cấp dịch vụ, máy chủ VPN.", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "VPN mã hóa toàn bộ lưu lượng cho đến hệ thống của nhà vận hành VPN.", facts: () => [["được mã hóa qua", "quán cà phê, nhà cung cấp dịch vụ"], ["đọc được tại", "máy chủ VPN"]] },
  vpnpk: { text: "Lưu lượng của bạn: kín bên trong đường hầm, đọc được sau máy chủ VPN, kể cả bởi nhà cung cấp VPN.", facts: () => [] },
  posts: { text: "Các bài đăng video công khai: mẫu giọng nói ai cũng thu thập được (giả định).", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "Một công cụ chạy bằng AI tạo bản sao số của một giọng nói từ các mẫu.", facts: () => [] },
  fakecall: { text: "Giọng nói nhân bản gọi một người thân và xin tiền.", facts: () => [["nghe giống", "y hệt mục tiêu"]] },
  relative: { text: "Người thân nghe một giọng quen thuộc, nên giọng nói không chứng minh được gì.", facts: () => [] },
  secret: { text: "Một bí mật chung: một từ hoặc cụm từ chỉ hai người biết, được hỏi trong một cuộc gọi hệ trọng.", facts: () => [["bản nhân bản biết nó", 'no']] },
  llm: { text: "Một mô hình ngôn ngữ lớn: được huấn luyện trên các tập dữ liệu lớn, và ở một số công cụ còn trên lời nhắc của người dùng.", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "Các trang web có thể trở thành dữ liệu huấn luyện. Một trang bị cài thông tin sai.", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "Lời nhắc của người dùng có dữ liệu cá nhân, mà một số công cụ giữ lại để huấn luyện.", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "Kẻ tấn công tạo các lời nhắc để kéo thông tin nhạy cảm ra ngoài.", facts: () => [] },
  phish: { text: "Thư lừa đảo do LLM viết: trôi chảy bằng bất kỳ ngôn ngữ nào, nên cách diễn đạt thiếu tự nhiên không còn làm lộ nó.", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "Một công cụ chạy bằng AI rà soát quy tắc tường lửa, kiểm soát truy cập, mã và quy tắc phát hiện.", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "Một người có hiểu biết kiểm tra mọi đề xuất trước khi dùng.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "Hệ thống thật: chỉ những thay đổi đã được rà soát và duyệt mới tới được đây.", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "Một đề xuất đang trên đường.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "Các sự kiện mạng ghi lại: đăng nhập, kết nối, đọc tệp (số liệu giả định).", facts: () => [["một ngày", n0(M.EVENTS)], ["ca của nhà phân tích để đọc hết", n0(M.DAYS_ALL)]] },
  sorter: { text: "Một công cụ chạy bằng AI được huấn luyện để nhanh chóng tách các sự kiện có khả năng độc hại khỏi những sự kiện vô hại.", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["cảnh báo mỗi ngày", n0(M.FLAGGED)]] },
  alerts: { text: "Các sự kiện được xếp là có khả năng độc hại, chuyển đi dưới dạng cảnh báo.", facts: () => [["một ngày", n0(M.FLAGGED)]] },
  analyst: { text: "Một nhà phân tích an ninh: xem xét được vài trăm sự kiện mỗi ca, không phải hàng triệu.", facts: () => [["mỗi ca", M.PER_SHIFT]] },
  response: { text: "Một hành động khắc phục mà công cụ tự thực hiện cho một loại hoạt động: chặn nguồn gửi.", facts: () => [['blocked', M.BLOCKED_IP]] },
};
