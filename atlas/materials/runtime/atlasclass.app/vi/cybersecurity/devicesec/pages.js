// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["đoán trực tuyến (vét cạn)", "password spraying", "credential stuffing", "đăng nhập bất thường"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Bảo vệ thiết bị", sub: "mã độc, hàm băm, xác thực và nhật ký",
    body: `
      <p class="lede">Một thiết bị không bao giờ cần biết mật khẩu của bạn. Nó chỉ cần biết mật khẩu của bạn <b>băm</b> ra cái gì.</p>
      <p>Trong hình (người dùng giả định), ${T0a.u} gõ mật khẩu của cô. Thiết bị cho nó qua một hàm băm và so kết quả với giá trị băm đã lưu cho cô: ${c(M.short(T0a.h))}. Hai giá trị khớp, và thiết bị mở khóa.</p>
      <p>Rồi có người thử “${esc(T0b.p)}”, khác một chữ cái. Giá trị băm của nó, ${c(M.short(T0b.h))}, chẳng giống của cô chút nào, nên đăng nhập thất bại.</p>
      <p>Chương này là Đơn vị 4 của AP An ninh mạng, <b>Bảo vệ thiết bị</b> (khoảng 23 tiết học): các loại thiết bị và mã độc tấn công chúng (4.1), cách thiết bị xác thực người dùng và cách kẻ tấn công tấn công mật khẩu (4.2), cách bảo vệ thiết bị (4.3), và cách phát hiện các cuộc tấn công vào chúng trong nhật ký (4.4).</p>
      <p>Kỳ thi tính trọng số theo kĩ năng chứ không theo đơn vị: Phân tích rủi ro, Giảm thiểu rủi ro và Phát hiện tấn công, mỗi phần 25–40%. Câu hỏi tự luận của đề, Phân tích an ninh thiết bị, dựa vào các chính sách, nhật ký và quy tắc tường lửa của đơn vị này.</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "Một lần đăng nhập được kiểm tra bằng giá trị băm",
  },
  {
    kicker: '4.1', title: "Thiết bị tính toán", sub: "máy chủ, cá nhân, cầm tay, nhúng",
    body: `
      <p class="lede">Thiết bị lưu trữ, xử lý và truyền dữ liệu số của thế giới. CED chia chúng thành bốn loại.</p>
      <p><b>Máy chủ</b> cung cấp một hoặc nhiều dịch vụ cho các máy tính khác (DNS, DHCP, FTP). Máy tính nào cũng có thể là máy chủ; trong doanh nghiệp, máy chủ thường có sức xử lý và dung lượng lưu trữ lớn hơn máy tính cá nhân.</p>
      <p><b>Máy tính cá nhân</b> được thiết kế cho công việc hoặc giải trí của một người: soạn văn bản, thiết kế đồ họa, duyệt web, đa phương tiện. Chúng gồm máy tính để bàn, laptop và notebook.</p>
      <p><b>Máy tính cầm tay</b> (máy tính di động, thiết bị thông tin) nhỏ hơn và chạy bằng pin: máy tính bảng, điện thoại thông minh, và thiết bị đeo như đồng hồ thông minh.</p>
      <p><b>Máy tính nhúng</b> là một phần của máy, với các tập lệnh riêng cho các thành phần chuyên dụng của nó. Chúng thường chậm hơn và rẻ hơn, với bộ nhớ tối thiểu. Các thiết bị hằng ngày có máy tính nhúng thường được gọi là thiết bị <b>Internet vạn vật (IoT)</b>: trong ô tô, tàu hỏa và máy bay; trong hạ tầng trọng yếu (cầu dao ở trạm biến áp, máy bơm ở nhà máy xử lý nước); trong thiết bị y tế (bơm truyền dịch, máy chụp MRI, máy tạo nhịp tim, bơm insulin); và trong máy giặt, máy pha cà phê và bộ điều nhiệt.</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "Bốn loại thiết bị máy tính",
  },
  {
    kicker: '4.1', title: "Phần mềm độc hại", sub: "phần mềm độc hại, phân loại theo việc nó làm",
    body: `
      <p class="lede"><b>Mã độc</b> (malware) là phần mềm độc hại có thể làm hỏng hoặc phá hủy một thiết bị hay mạng, hoặc để kẻ tấn công truy cập một thiết bị và dữ liệu của nó. Nó thường chỉ là một công cụ trong kế hoạch lớn hơn.</p>
      <p>Hình cho thấy sự khác biệt giữa hai loại đầu. Một <b>virus</b> phải được người dùng kích hoạt bằng cách chạy hoặc mở một tệp: cùng một tệp đính kèm đến cả ${M.NPC} máy tính, nhưng chỉ ${M.infected(M.VIRUS_AT, M.RUN.malware)} máy có người dùng mở nó bị nhiễm. Một <b>sâu</b> (worm) lây từ máy này sang máy khác <b>mà không cần con người tác động</b>: nó tự đến cả ${M.NPC} máy.</p>
      <p>Một <b>trojan</b> được nhúng trong phần mềm trông vô hại; một <b>trojan truy cập từ xa (RAT)</b> cho kẻ tấn công quyền truy cập từ xa vào mục tiêu. <b>Ransomware</b> mã hóa các tệp của thiết bị và đòi tiền để đưa khóa giải mã trong một thời hạn cố định. <b>Spyware</b> theo dõi hành động của người dùng và báo cho kẻ tấn công; <b>keylogger</b> (phần mềm hoặc phần cứng) ghi lại các lần gõ phím, từ đó có thể lấy ra tên người dùng và mật khẩu.</p>
      <p>Một <b>bom logic</b> chỉ kích hoạt khi các điều kiện đặt trước được thỏa: một thời điểm, một loại hoặc phiên bản hệ điều hành, một bộ ký tự. Một <b>rootkit</b> chui vào hệ điều hành, kiểm soát gần như mọi khía cạnh của nó, và có thể tự làm mình vô hình trước việc phát hiện.</p>
      <p>Phần lớn mã độc là một tệp hoặc một tập hợp tệp. <b>Mã độc không tệp</b> sống trong RAM và dùng các chương trình hợp pháp đã cài sẵn trên thiết bị.</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "Sâu lây lan; virus chờ đợi",
  },
  {
    kicker: '4.1', title: "Lỗ hổng của thiết bị", sub: "một thiết bị bị đột nhập thế nào",
    body: `
      <p class="lede">Mỗi điểm yếu dưới đây cho phép kẻ tấn công gây mất mát, hư hại, gián đoạn hoặc phá hủy.</p>
      <p><b>Phần mềm chưa vá.</b> Kẻ tấn công phát triển mã khai thác cho các lỗ hổng đã biết. Trên thiết bị chưa vá, một mã khai thác có thể làm sập hệ thống, theo dõi người dùng, bật webcam hoặc micro, hoặc chiếm quyền điều khiển rồi đánh cắp hoặc phá hủy thông tin.</p>
      <p><b>Xác thực yếu.</b> Kẻ tấn công đoán mật khẩu của người dùng, hoặc dùng kỹ nghệ xã hội để người dùng tiết lộ nó.</p>
      <p><b>Không có mật khẩu BIOS hoặc UEFI.</b> Kẻ tấn công có thể khởi động vào một chế độ đặc biệt (như chế độ khôi phục) có đặc quyền cao hơn, hoặc nạp hệ điều hành của riêng mình từ một ổ ngoài rồi sửa hoặc tạo hồ sơ người dùng, kể cả đổi mật khẩu.</p>
      <p><b>Autorun.</b> Mã độc trên một ổ ngoài chạy ngay khi ổ được cắm vào, nếu autorun được bật: chiếc ổ ở cuối vòng lặp của hình.</p>
      <p><b>Cổng mở.</b> Kẻ tấn công có thể lợi dụng các cổng mở để kết nối với thiết bị. Trong hình (giả định), các lượt dò thử các cổng ${list(M.PORTS.map(p => p[0]))}; chỉ ${M.OPEN_PORTS.join(', ')} (${M.PORTS.find(p => p[2])[1]}) mở, và đó là đường vào.</p>
      <p><b>Không có tường lửa, hoặc cấu hình sai tường lửa</b>, thì không lọc được dữ liệu độc hại gửi đến để gây gián đoạn hoặc chiếm quyền thiết bị; <b>không có phần mềm chống mã độc</b> khiến thiết bị dễ bị cài mã độc hơn.</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "Dò các cổng; một ổ autorun",
  },
  {
    kicker: '4.1', title: "Rủi ro từ lỗ hổng của thiết bị", sub: "cao, trung bình, thấp",
    body: `
      <p class="lede">Rủi ro từ lỗ hổng của thiết bị đến từ truy cập trái phép hoặc mã độc cho phép kẻ tấn công mạo danh người dùng được phép, điều khiển thiết bị từ xa, mã hóa ổ đĩa để đòi tiền chuộc, hoặc xóa sạch nó.</p>
      <p>Mức rủi ro cao hay thấp phụ thuộc vào <b>mức quan trọng</b> của thiết bị, các dịch vụ nó cung cấp và dữ liệu nó lưu, kết hợp với khả năng lỗ hổng bị khai thác. Ba ví dụ của CED, từ cao đến thấp:</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "có thể làm lộ dữ liệu nhạy cảm hoặc các hoạt động trọng yếu"],
        [M.RISKS[1][0], M.RISKS[1][1], "yêu cầu xác thực yếu"],
        [M.RISKS[2][0], M.RISKS[2][1], "ít gây tác động nếu bị khai thác"],
      ])}
      <p>Rủi ro <b>cao</b> có thể làm lộ dữ liệu nhạy cảm hoặc các hoạt động trọng yếu. Rủi ro <b>trung bình</b> phát sinh từ yêu cầu xác thực yếu hoặc từ các lỗ hổng ít có khả năng bị khai thác. Rủi ro <b>thấp</b> là các lỗ hổng ít gây tác động nếu bị khai thác.</p>
      <p>Đánh giá một thiết bị nghĩa là ghi lại từng lỗ hổng cùng khả năng xảy ra và mức nghiêm trọng của nó, rồi giảm thiểu cái cao nhất trước.</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Ba lỗ hổng, xếp hạng",
  },
  {
    kicker: '4.2', title: "Hàm băm", sub: "đầu vào bất kỳ, bản băm có độ dài cố định",
    body: `
      <p class="lede">Một <b>hàm băm mật mã</b> (hàm tóm lược thông điệp) nhận dữ liệu nhị phân có độ dài bất kỳ, xử lý nó theo một tập lệnh cố định, và cho ra một chuỗi nhị phân có độ dài cố định: <b>giá trị băm</b> (còn gọi là checksum hay bản tóm lược thông điệp).</p>
      <p>Những hàm nổi tiếng: MD5; SHA-1, SHA-256 và SHA-512 (Secure Hash Algorithm); NTHash; RIPEMD-160. Hình dùng SHA-256, có bản băm luôn dài ${h5['SHA-256']} bit, viết thành ${M.hexLen(h5['SHA-256'])} chữ số thập lục phân.</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>Bốn tính chất: <b>lặp lại được</b>, cùng đầu vào luôn cho cùng giá trị băm (“${M.INPUTS5[0]}” cả hai lần); <b>độ dài cố định</b>, ${M.hexLen(h5['SHA-256'])} chữ số cho ${M.INPUTS5[0].length} ký tự hay ${M.INPUTS5[3].length}; <b>kháng tiền ảnh</b>, biết giá trị băm thì không thể tính ngược ra đầu vào; <b>kháng va chạm</b>, rất khó tìm hai đầu vào có cùng giá trị băm.</p>
      <p>Đổi một chữ cái, “${M.INPUTS5[0]}” thành “${M.INPUTS5[1]}”, làm đổi ${M.DIFF5[1].length} trên ${M.hexLen(h5['SHA-256'])} chữ số (màu đỏ trong hình). Vì vậy giá trị băm có thể cho thấy dữ liệu chưa bị sửa: mọi thay đổi dù nhỏ đều cho ra bản băm khác.</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "Một chữ cái đổi, cả bản băm đổi",
  },
  {
    kicker: '4.2', title: "Va chạm", sub: "nhiều đầu vào hơn đầu ra",
    body: `
      <p class="lede">Một hàm băm <i>n</i> bit có 2<sup><i>n</i></sup> đầu ra có thể có. Số đầu vào có thể có là vô hạn, nên hai đầu vào khác nhau chắc chắn sẽ cho cùng một giá trị băm: một <b>va chạm</b>.</p>
      <p>Hình thu nhỏ lại đủ để nhìn thấy: một hàm băm đồ chơi ${M.TOY_BITS} bit (chữ số thập lục phân đầu tiên của SHA-256) chỉ có 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} đầu ra. Thả vào ${M.WORDS6.length} từ thì chắc chắn có một đầu ra bị trúng hai lần. Ở đây nó xảy ra sớm: “${M.WORDS6[M.FIRST6]}”, từ thứ ${M.FIRST6 + 1}, rơi vào đầu ra ${M.BIN6[M.FIRST6]}, đã bị “${M.WORDS6[M.PARTNER6]}” chiếm.</p>
      <p>Một hàm băm thật có nhiều đầu ra đến mức (2<sup>${h5['SHA-256']}</sup> với SHA-256) việc tìm va chạm bằng cách thử đầu vào là ngoài tầm với. Đó là nghĩa của <b>kháng va chạm</b>: va chạm có tồn tại, nhưng rất khó tìm.</p>
      <p>Kẻ tấn công cố phá một hàm băm bằng cách <b>ép va chạm</b>. Nếu tồn tại một thuật toán hiệu quả để ép va chạm cho một hàm băm, nó bị <b>loại bỏ</b>: không còn được dùng trong môi trường an toàn. ${list(M.DEPRECATED)} đã bị loại bỏ.</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "Mười bảy từ, mười sáu đầu ra",
  },
  {
    kicker: '4.2', title: "Lưu mật khẩu", sub: "băm, và thêm salt",
    body: `
      <p class="lede">Một dịch vụ dùng mật khẩu không bao giờ nên lưu mật khẩu ở dạng bản rõ: kẻ tấn công vào được thư mục user:password sẽ biết ngay mật khẩu của mọi người dùng.</p>
      <p>Thay vào đó, mỗi mật khẩu được băm và <b>giá trị băm</b> được lưu. Khi đăng nhập, mật khẩu nhập vào được băm và so với giá trị băm đã lưu; nếu khớp, người dùng được xác thực (hình mở đầu).</p>
      <p>Giá trị băm lặp lại được, nên hai người dùng cùng mật khẩu sẽ có giá trị băm giống hệt nhau trong thư mục. Trong hình (giả định), ${M.USERS7[0][0]} và ${M.USERS7[1][0]} cùng chọn “${M.PW7}”: cả hai lưu ${c(M.short(M.PLAIN7[0]))}, và bẻ được một cái là bẻ được cả hai.</p>
      <p>Để ngăn điều này, vài bit ngẫu nhiên gọi là <b>salt</b> được băm cùng mật khẩu của mỗi người dùng. Salt của mỗi người dùng là duy nhất, nên cùng một mật khẩu cho ra các giá trị băm khác nhau:</p>
      ${tbl(['user', 'salt', "SHA-256(salt + password)"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>Salt được lưu cạnh giá trị băm; nó không phải bí mật. Nhiệm vụ của nó là làm cho giá trị băm của mỗi người dùng khác nhau.</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "Cùng mật khẩu, khác salt",
  },
  {
    kicker: '4.2', title: "Tấn công trực tuyến và ngoại tuyến", sub: "ở cổng đăng nhập, hoặc trên một tệp bị đánh cắp",
    body: `
      <p class="lede">Nếu kẻ tấn công chiếm được mật khẩu của một người dùng hợp pháp và tổ chức chưa bật MFA hay biện pháp bảo vệ khác, kẻ tấn công có thể hành động với toàn bộ quyền truy cập và quyền hạn của người dùng đó.</p>
      <p>Tấn công mật khẩu có hai loại: <b>trực tuyến</b> hoặc <b>ngoại tuyến</b>. Tấn công <b>trực tuyến</b> thử các tổ hợp user:password trong một cổng xác thực đang hoạt động. Tấn công <b>ngoại tuyến</b> đã lấy được cơ sở dữ liệu user:password và chạy cuộc tấn công trên máy tính riêng của kẻ tấn công, nhờ đó <b>vượt qua mọi cơ chế khóa tài khoản</b>.</p>
      <p>Hình thử cùng ${M.GUESS8.length} mật khẩu thông dụng (giả định) theo cả hai cách nhằm vào devon, người có mật khẩu là cái cuối cùng trong số đó. Ở cổng đăng nhập, tài khoản bị khóa sau ${M.LOCK} lần không hợp lệ, nên lần đoán ${M.HIT8 + 1} không bao giờ được thử. Ngoại tuyến, mỗi lần đoán được băm và so với giá trị băm bị đánh cắp, không gì ngăn cuộc chạy, và lần đoán ${M.HIT8 + 1}, “${M.GUESS8[M.HIT8]}”, khớp.</p>
      <p>Giá trị băm không thể đảo ngược; một công cụ ngoại tuyến chỉ băm các mật khẩu ứng viên cho đến khi một cái khớp với giá trị băm đã thu được, và mật khẩu đó sau đó đăng nhập vào tài khoản thật.</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "Một cổng bị khóa; một giá trị băm bị đánh cắp",
  },
  {
    kicker: '4.2', title: "Spraying và credential stuffing", sub: "các cuộc tấn công trực tuyến lợi dụng thói quen",
    body: `
      <p class="lede">Nhiều người dùng đặt mật khẩu dễ đoán, và nhiều người dùng lại cùng một mật khẩu (hoặc biến thể của nó) ở mọi nơi, bất chấp lời cảnh báo.</p>
      <p><b>Password spraying</b> thử một mật khẩu thông dụng trên nhiều tài khoản khác nhau. Trong hình (bên trái, giả định), “${M.SPRAY.pw}” được thử mỗi tài khoản một lần trên ${M.SPRAY.users.length} tài khoản, và nó thành công với ${M.SPRAY.weak} tài khoản. Mỗi tài khoản chỉ thử một lần nên vẫn dưới ngưỡng khóa của từng tài khoản.</p>
      <p>Một số dịch vụ và thiết bị (switch, bộ định tuyến, thiết bị IoT) được xuất xưởng với <b>người dùng và mật khẩu quản trị mặc định</b>. <b>Credential stuffing</b> thử truy cập bằng thông tin đăng nhập mặc định thông dụng hoặc thông tin đăng nhập tài khoản đã bị đánh cắp. Trong hình (bên phải), một danh sách các cặp mặc định được thử trên một ${M.STUFF.device}; ${c(M.STUFF.pairs[M.STUFF.works].join(':'))} chưa bao giờ được đổi.</p>
      <p>Thông tin đăng nhập bị đánh cắp đến từ các vụ rò rỉ: khi cơ sở dữ liệu người dùng của một tổ chức bị đánh cắp, tên người dùng, email và mật khẩu bị bán hoặc đăng lên mạng, và kẻ tấn công thường bắt đầu bằng cách thử thông tin đăng nhập bị lộ của mục tiêu trên các dịch vụ khác. Việc dùng lại biến một vụ rò rỉ thành nhiều vụ.</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "Một mật khẩu, nhiều tài khoản; nhiều cặp, một bộ định tuyến",
  },
  {
    kicker: '4.2', title: "Vét cạn, từ điển và bảng cầu vồng", sub: "các cuộc tấn công ngoại tuyến vào giá trị băm",
    body: `
      <p class="lede">Tấn công ngoại tuyến dùng các công cụ bẻ khóa băm tự động: băm các mật khẩu có thể có và so từng cái với một giá trị băm đã thu được.</p>
      <p>Tấn công <b>vét cạn</b> (brute force) thử <b>mọi</b> mật khẩu mà người dùng có thể có. Một mã PIN ${M.PIN.digits} chữ số có ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} khả năng: nhiều nhất ${n0(M.PIN_ALL)} lần đoán, và trung bình ${n0(M.PIN_AVG)}. Tấn công <b>từ điển</b> chỉ thử một <b>danh sách mật khẩu thông dụng</b>, ít hơn nhiều, và tìm ra mọi mật khẩu có trong danh sách.</p>
      <p>Tấn công <b>bảng cầu vồng</b> băm sẵn một danh sách mật khẩu thông dụng thành một bảng gồm từng mật khẩu và giá trị băm của nó, <b>sắp theo giá trị băm</b>. Một giá trị băm thu được chỉ cần được tìm trong bảng. Trong hình (giả định), bảng chứa ${M.DICT10.length} mật khẩu; trong ${M.BREACH10.length} giá trị băm thu được, ${M.FOUND10.length} được tìm thấy (${list(M.FOUND10.map(f => f.u))}). Mật khẩu dài ngẫu nhiên của ${M.BREACH10.find(b => !M.look10(b.h)).u} không có trong bảng.</p>
      <p>Salt vô hiệu hóa bảng. Với salt ${c(M.SALT10)}, giá trị băm của “monkey” trở thành ${c(M.short(M.SALTED10))}, không có trong bảng tính sẵn nào: kẻ tấn công sẽ phải dựng lại bảng cho từng salt.</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "Tra cứu bảng cầu vồng",
  },
  {
    kicker: '4.2', title: "Các yếu tố xác thực", sub: "biết, có, là, ở đâu",
    body: `
      <p class="lede"><b>Cơ chế xác thực</b> là các biện pháp kiểm soát kỹ thuật xác minh danh tính người dùng, để chỉ người dùng được phép mới truy cập được hệ thống. Bằng chứng người dùng đưa ra là một <b>yếu tố</b>.</p>
      ${tbl(['factor', "nó là gì", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p><b>Yếu tố tri thức</b> phải khó để kẻ tấn công đoán, và điều đó có thể làm người dùng khó nhớ hơn. <b>Yếu tố sở hữu</b> là một vật riêng của người dùng; càng khó lấy hoặc sao chép thì càng an toàn. <b>Yếu tố sinh trắc</b> đo cơ thể (vân tay, vân bàn tay, khuôn mặt, mống mắt hoặc võng mạc, giọng nói) và khó nhân bản vì riêng biệt cho mỗi người. <b>Yếu tố vị trí</b> dùng tín hiệu Wi-Fi, GPS, cài đặt múi giờ và địa chỉ IP, với các quy tắc cho phép hoặc từ chối truy cập theo vị trí.</p>
      <p><b>Xác thực đa yếu tố (MFA)</b> dùng nhiều hơn một yếu tố. Nó an toàn hơn xác thực một yếu tố vì người dùng phải đưa ra ít nhất hai yếu tố riêng biệt. Trong hình, cửa chỉ mở sau khi có mật khẩu (${M.FACTORS[M.MFA[0]][0]}) và mã từ điện thoại của người dùng (${M.FACTORS[M.MFA[1]][0]}): chỉ mật khẩu bị đánh cắp là chưa đủ.</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "Bốn loại yếu tố; cần hai để mở",
  },
  {
    kicker: '4.2', title: "Cài đặt đăng nhập", sub: "độ phức tạp, độ dài, tuổi, lịch sử, khóa tài khoản",
    body: `
      <p class="lede">Cài đặt đăng nhập được cấu hình trên thiết bị. Mỗi cài đặt làm một cuộc tấn công mật khẩu chậm hơn hoặc ngắn hơn.</p>
      <p><b>Độ phức tạp</b>: mật khẩu mới phải có ít nhất một ký tự từ mỗi tập: chữ hoa (A–Z), chữ thường (a–z), chữ số (0–9) và ${M.SPECIAL.length} ký tự đặc biệt. Nhiều tập hơn nghĩa là mỗi ký tự có nhiều khả năng hơn. Với ${M.LEN12} ký tự, và một công cụ ngoại tuyến ở mức giả định ${M.sci(M.RATE12)} lần đoán mỗi giây:</p>
      ${tbl(['sets', 'characters', `Mật khẩu ${M.LEN12} ký tự`, "để thử hết"], setRows)}
      <p><b>Độ dài tối thiểu</b>: mỗi ký tự thêm vào lại nhân số khả năng lên. Với tất cả ${M.SETS[3][1]} ký tự:</p>
      ${tbl(['length', 'passwords', "để thử hết"], lenRows)}
      <p><b>Tuổi mật khẩu tối đa</b> yêu cầu đổi sau mỗi số ngày nhất định, thường là ${M.LOCKOUT.age.join(' or ')}; điều đó có thể chặn kẻ tấn công đang giữ mật khẩu cũ, dù một số tiêu chuẩn quốc gia khuyến nghị không bắt buộc đổi, vì nó dạy người ta các mẫu như PasswordFall2028. <b>Lịch sử mật khẩu</b> lưu ${M.LOCKOUT.history.join('–')} giá trị băm trước đó để người dùng không dùng lại. <b>Khóa tài khoản</b> khóa tài khoản trong một khoảng thời gian sau ${M.LOCKOUT.after.join('–')} lần thử không hợp lệ, ngăn kẻ tấn công đoán mãi trực tuyến.</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "Số mật khẩu có thể có, theo tập ký tự và theo độ dài",
  },
  {
    kicker: '4.3', title: "Chính sách an ninh thiết bị", sub: "biện pháp kiểm soát quản lý",
    body: `
      <p class="lede">Chính sách là các <b>biện pháp kiểm soát quản lý</b>: những quy tắc bằng văn bản về cách dùng thiết bị của một tổ chức.</p>
      <p><b>Chính sách sử dụng chấp nhận được</b> mô tả những gì người dùng được phép, bị cấm hoặc bắt buộc làm trên thiết bị của tổ chức: chặn các trang hoặc loại trang cụ thể (mạng xã hội, trò chơi), yêu cầu luôn cập nhật phần mềm, cho phép thiết bị ngoại vi, cấm ổ đĩa hoặc phương tiện lưu trữ ngoài.</p>
      <p><b>Chính sách mật khẩu</b> đặt ra các yêu cầu đối với mật khẩu: độ dài tối thiểu hoặc tối đa; thời gian tối thiểu hoặc tối đa người dùng được giữ một mật khẩu; cấm dùng lại; quy tắc cấu tạo (không dùng từ trong từ điển, yêu cầu về bộ ký tự); và khuyến nghị dùng công cụ quản lý mật khẩu an toàn thay vì viết mật khẩu ra giấy.</p>
      <p><b>Chính sách cài đặt phần mềm</b> nêu rõ người dùng được cài phần mềm nào, nếu có, thường kèm quy trình yêu cầu phần mềm mà vai trò của họ cần: cấm cài đặt, một quy trình yêu cầu, một danh sách phần mềm được duyệt.</p>
      <p>Hình cho thấy mỗi loại một chính sách (giả định). Một chính sách nói điều gì phải xảy ra; các biện pháp kiểm soát kỹ thuật như cài đặt đăng nhập và tường lửa máy chủ là cách một thiết bị thực thi nó.</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "Ba chính sách",
  },
  {
    kicker: '4.3', title: "Chống mã độc và cập nhật", sub: "chữ ký, cách ly và bản vá",
    body: `
      <p class="lede"><b>Phần mềm chống mã độc</b> (đôi khi gọi là phần mềm diệt virus) cách ly và gỡ bỏ mã độc có thể làm hỏng, theo dõi hoặc phá hủy một hệ thống.</p>
      <p>Mã độc chứa các chỉ báo giúp phát hiện được nó, gọi là <b>chữ ký</b>. Phần mềm giữ một cơ sở dữ liệu chữ ký mã độc, định kỳ quét các tệp của thiết bị, và kiểm tra từng tệp với cơ sở dữ liệu; tệp khớp bị cách ly và gỡ bỏ. Trong hình (giả định), chữ ký là giá trị băm SHA-256 của tệp: trong ${M.FILES14.length} tệp, ${M.BAD14.filter(Boolean).length} khớp (${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}) và được chuyển vào khu cách ly.</p>
      <p>Khi phát hiện lỗ hổng trong hệ điều hành hoặc phần mềm, nhà cung cấp sửa chúng và gửi một <b>bản cập nhật</b>; một bản cập nhật nhỏ là một <b>bản vá</b>. Giữ hệ điều hành và ứng dụng ở phiên bản mới nhất ngăn kẻ tấn công lợi dụng một lỗ hổng <b>đã biết</b>.</p>
      <p>Ở bên phải hình, cùng một mã khai thác đến hai laptop: một máy vẫn ở phiên bản ${M.PATCH.old}, bị nó chiếm quyền, và một máy đã vá lên ${M.PATCH.fixed}, nơi lỗ hổng nó cần không còn.</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "Một lượt quét chữ ký; một laptop đã vá và một laptop chưa vá",
  },
  {
    kicker: '4.3', title: "Tường lửa trên máy chủ", sub: "quy tắc theo thứ tự, khớp đầu tiên thắng",
    body: `
      <p class="lede"><b>Tường lửa trên máy chủ</b> (host-based firewall) cho phép hoặc từ chối lưu lượng vào hoặc ra khỏi một thiết bị đơn lẻ, một lớp bảo vệ bổ sung phòng khi máy chủ nằm trên mạng bị xâm phạm.</p>
      <p>Đó là phần mềm trên thiết bị, tuân theo một tập quy tắc, một <b>ACL</b>, giống tường lửa mạng. Các quy tắc được áp dụng <b>theo thứ tự, và quy tắc đầu tiên khớp</b> sẽ quyết định. Quy tắc có thể cho phép hoặc từ chối theo cổng hay địa chỉ IP nguồn hoặc đích, dịch vụ, giao thức hoặc ứng dụng. Laptop trong hình (giả định, ${M.HOST15}):</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', "khớp đầu tiên", 'result'], fwRows)}
      <p>Gói SSH từ ${M.PKTS15[2][3]} không bị quy tắc 2 chặn, vì nó không khớp; nó rơi xuống quy tắc từ chối mặc định. Tường lửa trên máy chủ cũng có thể chặn lưu lượng <b>đi ra</b>: quy tắc 1 chặn FTP đi ra, nên kẻ tấn công có quyền truy cập từ xa không dùng được FTP để lấy trộm một tệp về máy chủ của chúng.</p>
      <p>Tường lửa trên máy chủ nên luôn chặn các cổng và dịch vụ mà thiết bị không cần.</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "Một ACL đọc từ trên xuống",
  },
  {
    kicker: '4.4', title: "Chỉ báo bị xâm phạm", sub: "điều nhật ký và tệp tiết lộ",
    body: `
      <p class="lede">Các hệ thống máy tính ghi nhật ký các tiến trình và cài đặt hệ thống, các lần thử đăng nhập, các lần thử tải tệp và hành động của người dùng. Nhật ký có thể dùng để dựng lại hoàn cảnh dẫn đến và trong suốt một sự cố.</p>
      <p>Một <b>chỉ báo bị xâm phạm (IoC)</b> là bằng chứng cho thấy kẻ tấn công đã xâm phạm một thiết bị hoặc mạng. <b>Nhật ký xác thực</b> ghi lại mọi lần thử đăng nhập, nên phân tích chúng có thể phát hiện các cuộc tấn công đã thử. Hình cho thấy một ví dụ cho mỗi loại (giả định):</p>
      <p><b>IoC dựa trên máy chủ</b>, tìm thấy trong nhật ký và cài đặt cấu hình: tệp lạ được tạo hoặc sửa, tiến trình hoặc dịch vụ bất ngờ, thay đổi trái phép trong cài đặt cấu hình, cài đặt hoặc cập nhật phần mềm trái phép.</p>
      <p><b>IoC dựa trên tệp</b>, tìm thấy trong các tệp, thường là tệp thực thi: một tệp có giá trị băm khớp với mã độc đã biết (ở đây là ${c(M.IOC_FILE.name)}, ${c(M.short(M.IOC_FILE.hash, 16))}), tên tệp mà một số mã độc nhất định được biết là tạo ra, đường dẫn tệp gắn với hoạt động độc hại.</p>
      <p><b>IoC dựa trên hành vi</b>, tìm thấy trong nhật ký xác thực và truy cập: nhiều lần đăng nhập thất bại, giờ hoặc vị trí đăng nhập bất thường, cố gắng truy cập trái phép dữ liệu nhạy cảm, cố nâng đặc quyền.</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "Chỉ báo của máy chủ, tệp và hành vi",
  },
  {
    kicker: '4.4', title: "Chọn phương pháp phát hiện", sub: "hiệu năng, chi phí, mức quan trọng",
    body: `
      <p class="lede">Công cụ phát hiện dùng bộ nhớ và sức xử lý của thiết bị, nên việc chọn một công cụ phải cân nhắc <b>hiệu năng</b>, <b>chi phí</b> và <b>độ nhạy cảm hoặc mức quan trọng</b> của thiết bị.</p>
      <p>Công cụ <b>dựa trên bất thường</b> dùng nhiều tài nguyên hơn công cụ <b>dựa trên chữ ký</b>. Trong hình (đơn vị giả định), công cụ chữ ký cần ${M.TOOLS17.signature} và công cụ bất thường cần ${M.TOOLS17.anomaly}: máy chủ và laptop chạy được cả hai, điện thoại chỉ chạy được công cụ chữ ký, và bộ điều nhiệt không chạy được cái nào, như nhiều thiết bị nhúng.</p>
      <p><b>Chi phí</b>: giấy phép phần mềm cho mọi thiết bị cần giám sát. Một số tổ chức mua <b>phát hiện và phản ứng tại điểm cuối (EDR)</b> từ bên thứ ba: đắt, nhưng là cách tiếp cận thống nhất cho các thiết bị của tổ chức, thường có nền tảng cảnh báo tập trung.</p>
      <p><b>Mức quan trọng</b>: thiết bị lưu dữ liệu nhạy cảm hoặc cung cấp dịch vụ trọng yếu dễ bị nhắm tới hơn và được lợi từ mô hình <b>kết hợp</b>, dùng cả hai phương pháp, khi có thể: máy chủ trong hình.</p>
      <p>Đánh giá tác động của một phương pháp: phát hiện theo chữ ký <b>nhanh hơn</b>, còn các công cụ tốn tài nguyên làm giảm hiệu năng thiết bị. Phát hiện theo chữ ký có <b>tỉ lệ dương tính giả thấp</b> nhưng <b>kẻ tấn công dễ vượt qua hơn</b>. Và xét theo <b>giai đoạn</b> của một cuộc tấn công, kẻ tấn công ở trên một thiết bị đã vượt qua các biện pháp kiểm soát vật lí và mạng; phát hiện và chặn chúng ở đó vẫn có thể bảo vệ dữ liệu nhạy cảm và dịch vụ trọng yếu.</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "Mỗi thiết bị chạy được gì",
  },
  {
    kicker: '4.4', title: "Đọc nhật ký xác thực", sub: "mỗi cuộc tấn công mật khẩu để lại một mẫu",
    body: `
      <p class="lede">Tấn công mật khẩu trực tuyến có thể được phát hiện trong nhật ký xác thực. Tấn công ngoại tuyến thì <b>không</b>: chúng diễn ra trên máy tính của kẻ tấn công.</p>
      <p>Nhật ký trong hình (máy chủ giả định plant-hmi, ${M.LOG18.length} dòng) chứa mỗi mẫu một lần:</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>Một người dùng, nhiều mật khẩu sai</b>: các dòng ${span(linesOf(BF))}, ${BF.fails} lần thất bại cho ${[...BF.users][0]} từ ${BF.ip} trong ${BF.span} giây, một cuộc tấn công trực tuyến vào một tài khoản.</p>
      <p><b>Password spraying</b>: nhiều người dùng cố đăng nhập trong vòng vài giây của nhau từ một địa chỉ IP (hoặc các IP bất thường). Các dòng ${span(linesOf(SP))}: ${SP.users.size} tài khoản từ ${SP.ip} trong ${SP.span} giây.</p>
      <p><b>Credential stuffing</b>: một loạt tổ hợp user:password mặc định liên tiếp nhanh, thường từ cùng một IP. Các dòng ${span(linesOf(CS))}: ${list([...CS.users])} từ ${CS.ip} trong ${CS.span} giây.</p>
      <p><b>Một mật khẩu bị xâm phạm</b>: người dùng được phép đăng nhập từ vị trí hoặc IP bất ngờ, hoặc vào giờ bất thường. Dòng ${linesOf(UN)[0]}: ${[...UN.users][0]}, được chấp nhận lúc ${M.LOG18.find(e => e.ip === UN.ip).time} từ ${UN.ip}. Nếu cơ sở dữ liệu băm user:password bị xâm phạm, mọi mật khẩu trong đó phải được coi là không an toàn và mọi người dùng bị buộc đặt lại.</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "Một nhật ký xác thực, từng cuộc tấn công một",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "Đăng nhập: một tên người dùng và mật khẩu được gõ cho nó.", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "Hàm băm (SHA-256): mật khẩu đi vào, một bản băm có độ dài cố định đi ra. Thiết bị không bao giờ lưu chính mật khẩu.", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `Các giá trị băm đã lưu, mỗi người dùng một giá trị (${PW} người dùng). Bản băm của điều vừa gõ được so với hàng của người dùng đó.`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "Thiết bị: chỉ mở khóa nếu hai giá trị băm khớp hoàn toàn.", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "khớp: mở khóa" : "không khớp: khóa") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "; thường có sức xử lý và dung lượng lưu trữ lớn hơn máy tính cá nhân.", facts: () => [['kind', 'server']] },
  kpersonal: { text: "Được thiết kế cho một người: công việc và giải trí.", facts: () => [['kind', "máy tính cá nhân"]] },
  khandheld: { text: "Nhỏ hơn máy tính cá nhân và chạy bằng pin.", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "Một máy tính là một phần của máy: chậm hơn, rẻ hơn, bộ nhớ tối thiểu, một tập lệnh riêng. Loại hằng ngày là thiết bị IoT.", facts: () => [['kind', "nhúng (IoT)"]] },
  worm: { text: "Một con sâu tự lây từ máy tính này sang máy tính khác, không cần con người tác động.", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["tệp đã mở", 0]] },
  virus: { text: "Một virus phải được người dùng kích hoạt bằng cách chạy hoặc mở một tệp. Cùng một tệp đính kèm đến mọi máy tính.", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["tệp đính kèm đã nhận", M.NPC]] },
  laptop3: { text: "Một laptop không có mật khẩu BIOS/UEFI và bật autorun (giả định).", facts: () => [['autorun', 'enabled']] },
  ports: { text: "Các cổng trên laptop. Cổng đóng từ chối lượt dò; cổng mở cho kẻ tấn công kết nối.", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "Các lượt dò của kẻ tấn công, mỗi lần một cổng.", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "Một ổ ngoài mang mã độc. Khi autorun được bật, nó chạy ngay lúc ổ được cắm vào.", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "chưa"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "dữ liệu nhạy cảm, hoạt động trọng yếu"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "xác thực yếu"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "ít gây tác động nếu bị khai thác"]] },
  inputs5: { text: "Dữ liệu vào có độ dài bất kỳ.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256: cùng một tập lệnh cho mọi đầu vào.", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "Bản băm: luôn là 64 chữ số thập lục phân. Chữ số đỏ khác với bản băm của “apple”.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["chữ số thay đổi", `${M.DIFF5[k].length} trên 64`]]; } },
  bins6: { text: `${M.TOY_OUT} đầu ra của một hàm băm đồ chơi ${M.TOY_BITS} bit.`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "Các từ được thả vào đầu ra mà giá trị băm của chúng chỉ định. Từ đầu tiên rơi vào một đầu ra đã bị chiếm là một va chạm (màu đỏ).", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["từ đã vào", n], ["va chạm đầu tiên", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "chưa có"]]; } },
  salt7: { text: "Một salt ngẫu nhiên duy nhất cho mỗi người dùng, được băm cùng mật khẩu.", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "Thư mục đã lưu. Không có salt, mật khẩu giống nhau cho giá trị băm giống nhau (màu đỏ).", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "có: giá trị băm khác nhau" : "không: giá trị băm bằng nhau"]]; } },
  portal8: { text: `Tấn công trực tuyến: đoán ở một cổng đăng nhập đang hoạt động. Tài khoản bị khóa sau ${M.LOCK} lần không hợp lệ.`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "Tấn công ngoại tuyến: giá trị băm bị đánh cắp trên máy tính của chính kẻ tấn công. Không gì khóa được; mỗi lần đoán được băm và so sánh.", facts: () => [["giá trị băm bị đánh cắp", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `Password spraying: một mật khẩu thông dụng (“${M.SPRAY.pw}”) trên nhiều tài khoản, mỗi tài khoản một lần.`, facts: () => [['accounts', M.SPRAY.users.length], ["thành công với", M.SPRAY.weak]] },
  stuff9: { text: "Credential stuffing: các cặp user:password mặc định (hoặc bị đánh cắp) được thử trên một thiết bị.", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "Bảng cầu vồng: các mật khẩu thông dụng được băm sẵn, sắp theo giá trị băm để tra cứu nhanh.", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "Các giá trị băm thu được từ cơ sở dữ liệu bị xâm phạm, tra từng cái một; cái cuối có salt.", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["nhìn lên", b ? b.u : "một giá trị băm có salt"], ['found', b ? (M.look10(b.h) ?? "không có trong bảng") : "không có trong bảng"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "Xác thực đa yếu tố: cánh cửa cần hai yếu tố riêng biệt, một mật khẩu và một mã từ điện thoại.", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["yếu tố đã đưa", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `Có bao nhiêu mật khẩu ${M.LEN12} ký tự khi thêm các tập ký tự (chiều cao: số chữ số của con số đó).`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "Có bao nhiêu mật khẩu khi độ dài tăng, với đủ 94 ký tự.", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "Sử dụng chấp nhận được: điều gì được phép, bị cấm hoặc bắt buộc trên thiết bị của tổ chức.", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "Mật khẩu: độ dài, tuổi, dùng lại, cấu tạo, và trình quản lý mật khẩu.", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "Cài đặt phần mềm: người dùng được cài gì, và cách yêu cầu thêm.", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "Lượt quét: chữ ký của từng tệp (giá trị băm của nó) được so với cơ sở dữ liệu.", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "Cơ sở dữ liệu chữ ký: các giá trị băm của mã độc đã biết.", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "Cách ly: các tệp khớp bị cô lập, rồi bị gỡ bỏ.", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `Cùng một mã khai thác nhằm vào phiên bản ${M.PATCH.old} (chưa vá) và ${M.PATCH.fixed} (đã vá).`, facts: () => [['unpatched', "bị chiếm quyền"], ['patched', 'unaffected']] },
  acl: { text: "ACL, đọc từ trên xuống. Quy tắc đầu tiên khớp với gói tin sẽ quyết định; quy tắc cuối cùng từ chối mọi thứ còn lại.", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["khớp đầu tiên", `quy tắc ${M.FW15[k] + 1}: ${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `Tường lửa máy chủ quanh một laptop, ${M.HOST15}: nó lọc lưu lượng vào và ra.`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "Gói tin vào và ra. Gói được phép đi qua (màu xanh); gói bị từ chối dừng lại ở tường lửa (màu đỏ).", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "Dựa trên máy chủ: tìm thấy trong nhật ký và cài đặt cấu hình.", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "Dựa trên tệp: tìm thấy trong các tệp, thường là tệp thực thi.", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["mã độc đã biết", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "Dựa trên hành vi: tìm thấy trong nhật ký xác thực và truy cập.", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "Bốn thiết bị và tài nguyên mỗi thiết bị có thể dành cho một công cụ phát hiện (đơn vị giả định).", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `Công cụ dựa trên chữ ký: ${M.TOOLS17.signature} đơn vị. Nhanh hơn, ít dương tính giả, dễ bị vượt qua hơn.`, facts: () => [["chạy trên", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `Công cụ dựa trên bất thường: ${M.TOOLS17.anomaly} đơn vị. Tốn tài nguyên hơn, bắt được cả thứ không có chữ ký.`, facts: () => [["chạy trên", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "Nhật ký xác thực, từng dòng. Các dòng đỏ thuộc về một mẫu tấn công.", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "Các lần thử gom theo IP nguồn: số lần thất bại, số tài khoản đã thử, số giây từ đầu đến cuối.", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}: ${r.fails} lần thất bại, ${r.users.size} tài khoản` : `${r.kind}: ${r.fails} lần thất bại, 1 tài khoản`)]) },
};
